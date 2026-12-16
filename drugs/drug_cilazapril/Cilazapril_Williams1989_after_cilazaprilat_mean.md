<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C09A&quot;,&quot;href&quot;:&quot;atc/C09A.md&quot;},{&quot;label&quot;:&quot;cilazapril&quot;,&quot;href&quot;:&quot;drugs/drug_cilazapril/&quot;},{&quot;label&quot;:&quot;Williams_1989 \u00b7 after_cilazaprilat_mean&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Cilazapril_Meredith1989_reference&quot;,&quot;label&quot;:&quot;Meredith_1989_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_cilazapril/Cilazapril_Meredith1989_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Cilazapril_Song2002_reference&quot;,&quot;label&quot;:&quot;Song_2002_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_cilazapril/Cilazapril_Song2002_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Cilazapril_Williams1989v2_reference&quot;,&quot;label&quot;:&quot;Williams_1989_2_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_cilazapril/Cilazapril_Williams1989v2_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# cilazapril — `Cilazapril_Williams1989_after_cilazaprilat_mean`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> This paper's disposition core is incomplete; ae  and CL have no unit.

<div class="pk-model-meta" hidden drug="cilazapril" model-id="Cilazapril_Williams1989_after_cilazaprilat_mean" status="needs_review" stale="false" population="healthy males" measured-compound="cilazapril" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Williams PE, Brown AN, Rajaguru S, Francis RJ, Walters GE, McEwen J et al. The pharmacokinetics and bioavailability of cilazapril in normal man. British journal of clinical pharmacology 27 Suppl 2(Suppl 2):181S–188S (1989).
  ·  DOI: [10.1111/j.1365-2125.1989.tb03480.x](https://doi.org/10.1111/j.1365-2125.1989.tb03480.x)

## Population and dosing

**Population:** healthy males · condition healthy · age group adult · n = 11.

**Dosing:** 2.5 mg, oral, single.

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 10 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_cilazapril tmax_cilazapril t1_2z_cilazaprilat auc_cilazaprilat fe_cilazaprilat ae_cilazaprilat fab_cilazaprilat cl_cilazapril v_cilazapril tlag_cilazapril"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Peak concentration | Cmax | 10.9 | ng/mL |
| Time to peak | tmax | 2.33 | h |
| t1/2 (3-8 h) | t1/2z | 2.87 | h |
| AUC (0-24 h) | AUC | 62.2 | ng·h/mL |
| Urinary recovery (0-4 h) | fe | 8.76 | 0-4 h |
| Urinary recovery (0-24 h) | Ae | 16.4 | 0-24 h |
| Bioavailability by urinary recoveries | Fab | 18.6 |  |
| Plasma clearance (24 h) (1 h-1) | CL | 12.3 | 1 h-1 |
| Vd | V | 8.7 | L |
| Ego-onset ( h) | tlag | -1.6 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_cilazapril/Cilazapril_Williams1989_after_cilazaprilat_mean/Cilazapril_Williams1989_after_cilazaprilat_mean_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.273). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**This paper's disposition core is incomplete; ae  and CL have no unit.**

A volume and a clearance/elimination estimate from this paper are needed to build its model. Review values from other papers (Massarella_1989, Song_2002) cannot stand in for this paper's evidence. Without a unit the value cannot be converted, so the model cannot use it. A reported unit could not be converted (Cmax, AUC, fe and Ae ), so that value has no SI equivalent. Extracted — cilazapril: Cmax 10.9 ng/mL, tmax 2.33 h, CL 12.3 1 h-1, V 8.7 L, tlag -1.6 h; cilazaprilat: t1/2z 2.87 h, AUC 62.2 ng·h/mL, fe 8.76 0-4 h, Ae 16.4 0-24 h, Fab 18.6.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of auc: this record has none, the second reading 62.2; it also differs on 15 more fields. That field does not shape the model.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Peak concentration | `Q32` · Cmax | 10.9 | ng/mL |  |  | ng/mL | exact (1) | Williams_1989_table_3:row1:col4 |
| Time to peak | `Q56` · tmax | 2.33 | h | 8388 | s | h | llm_corrected (0.6) | Williams_1989_table_3:row2:col4, Williams_1989_table_3:row13:col4 |
| t1/2 (3-8 h) | `Q57` · t1/2z | 2.87 | h | 1.033e+04 | s | h | exact (1) | Williams_1989_table_3:row3:col4 |
| AUC (0-24 h) | `Q88` · AUC | 62.2 | ng·h/mL |  |  | ng·h/mL | exact (1) | Williams_1989_table_3:row5:col4 |
| Urinary recovery (0-4 h) | `Q44` · fe | 8.76 | 0-4 h |  |  | h·0-4 | llm (0.6) | Williams_1989_table_3:row6:col4 |
| Urinary recovery (0-24 h) | `Q91` · Ae | 16.4 | 0-24 h |  |  | h·0-24 | llm (0.6) | Williams_1989_table_3:row7:col4 |
| Bioavailability by urinary recoveries | `Q40` · Fab | 18.6 |  |  |  |  | llm_confirmed (0.6) | Williams_1989_table_3:row10:col4 |
| Plasma clearance (24 h) (1 h-1) | `Q22` · CL | 12.3 | 1 h-1 |  |  | 1 h-1 | boundary (0.8) | Williams_1989:other_prose |
| Vd | `Q61` · V | 8.7 | L | 0.0087 | m3 | L | review_gapfill (0.7) | Song_2002:review |
| Ego-onset ( h) | `Q83` · tlag | -1.6 | h | -5760 | s | h | review_gapfill (0.7) | Massarella_1989:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped duplicate Q57 ('t1/2 (24-168 h)', value '59.6') — already have one for this compound
- unit_dimension_unknown: '0-24 h' (AUC)
- unit_dimension_unknown: '0-4 h' (fe)
- unit_dimension_unknown: '0-24 h' (Ae )
- unit_dimension_unknown: '0-72 h' (Ae )
- dropped duplicate Q91 ('Urinary recovery (0-72 h)', value '19.1') — already have one for this compound
- dropped unlinked row (NIL): 'Peak ACE inhibition' — extend the ontology if this is a real PK parameter (source ['Williams_1989_table_3:row12:col4'])
- dropped unlinked row (NIL): 'Inhibition at 24 h' — extend the ontology if this is a real PK parameter (source ['Williams_1989_table_3:row14:col4'])
- salvaged Q22 ('Plasma clearance (24 h) (1 h-1)'=12.3) from results prose — parameter table was unreadable
- implicit units: 'Peak concentration' → ng/mL (from the paper text: "The abstract states: 'mean maximum plasma concentration of 82 ng ml-1' for cilazapril, and Figure 3 caption refers to 'n")
- implicit units: 'Time to peak' → h (from the paper text: "The abstract states: 'mean maximum plasma concentration of 82 ng ml-1 at 0.83 h', explicitly uniting the time-to-peak pa")
- implicit units: 't1/2 (3-8 h)' → h (from the paper text: "The abstract states: 'mean half-lives for the periods 1-4 h and 24-168 h of 0.90 h and 46 h', and the text regarding ora")
- implicit units: 'AUC (0-24 h)' → ng·h/mL (from the popPK convention: "The paper states concentrations are in 'ng ml-' (ng/mL) and time is in 'h'. The AUC is the integral of concentration ove")
- implicit units: 'Urinary recovery (0-24 h)' — the LLM proposed '%', whose dimension does not fit Q91; left unset
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=cilazapril
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: 1 first-order transfer(s) across 2 compounds → general_linear
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- population split: 'after cilazaprilat mean' subgroup of Williams_1989 (paper reports 2 populations: after cilazapril mean, after cilazaprilat mean)
- row roles (LLM): model_class=noncompartmental; 15/15 row label(s) assigned, 4 linked by role; re-tagged cilazapril→parent ×22, cilazapril→cilazaprilat ×40
- gap-filled Q61 (V) from Song_2002's review values (primary lacked it)
- skipped review gap-fill of V2: primary is GENERAL_LINEAR (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is GENERAL_LINEAR (peripheral family needs ≥2C)
- gap-filled Q83 (tlag) from Massarella_1989's review values (primary lacked it)

**Extraction notes:**
- table Williams_1989_table_2: units_need_context
- companion parameter table 3 transcribed (52 record(s))
- LLM selected parameter table(s) 2, 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.273 (6/22 fields) | 16 |

<details><summary>16 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[apparent distribution volume]` |  | 251 | only_one_extracted |
| `gpt-oss-120b` | `parameters[auc]` |  | 62.2 | only_one_extracted |
| `gpt-oss-120b` | `parameters[auc]` | 62.2 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[bioavailability by area]` |  | 29.0 | only_one_extracted |
| `gpt-oss-120b` | `parameters[bioavailability by urinary recoveries]` | 18.6 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[ego-onset]` | -1.6 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[inhibition at 24 h]` |  | 61.5 | only_one_extracted |
| `gpt-oss-120b` | `parameters[peak concentration]` | 10.9 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[peak concentration]` |  | 10.9 | only_one_extracted |
| `gpt-oss-120b` | `parameters[plasma clearance (24 h)]` | 12.3 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[plasma clearance]` |  | 12.3 | only_one_extracted |
| `gpt-oss-120b` | `parameters[time to peak]` | 2.33 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[time to peak]` |  | 2.33 | only_one_extracted |
| `gpt-oss-120b` | `parameters[urinary recovery]` |  | 8.76 | only_one_extracted |
| `gpt-oss-120b` | `parameters[urinary recovery]` | 8.76 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vd]` | 8.7 |  | only_one_extracted |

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
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Williams_1989_table_3:row1:col4'] |
| C5_dimension_Q56 | pass | [time] |  | ['Williams_1989_table_3:row2:col4', 'Williams_1989_table_3:row13:col4'] |
| C5_dimension_Q57 | pass | [time] |  | ['Williams_1989_table_3:row3:col4'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Song_2002:review'] |
| C5_dimension_Q83 | pass | [time] |  | ['Massarella_1989:review'] |
| C5_dimension_Q88 | pass | [mass] * [time] / [length] ** 3 |  | ['Williams_1989_table_3:row5:col4'] |
| C5_unit_missing_Q22 | fail | [length] ** 3 / [time] | 1 h-1 | ['Williams_1989:other_prose'] |
| C5_unit_missing_Q91 | fail | [mass] | 0-24 h | ['Williams_1989_table_3:row7:col4'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 12.3 | ['Williams_1989:other_prose'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q61 | pass | volume within physiological range | 8.7 L | ['Song_2002:review'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcilazapril%5D%20Cilazapril_Williams1989_after_cilazaprilat_mean&amp;body=Drug%3A%20cilazapril%0ARecord%3A%20Cilazapril_Williams1989_after_cilazaprilat_mean%0APaper%3A%20Williams_1989%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_cilazapril%2FCilazapril_Williams1989_after_cilazaprilat_mean%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-20 11:17 UTC</sub>
