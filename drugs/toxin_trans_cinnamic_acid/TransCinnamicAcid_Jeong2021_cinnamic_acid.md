<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;trans-Cinnamic acid&quot;,&quot;href&quot;:&quot;drugs/toxin_trans_cinnamic_acid/&quot;},{&quot;label&quot;:&quot;Jeong_2021 \u00b7 cinnamic_acid&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;TransCinnamicAcid_Jeong2021_reference&quot;,&quot;label&quot;:&quot;Jeong_2021_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_trans_cinnamic_acid/TransCinnamicAcid_Jeong2021_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;TransCinnamicAcid_Ji2015_reference&quot;,&quot;label&quot;:&quot;Ji_2015_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_trans_cinnamic_acid/TransCinnamicAcid_Ji2015_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;TransCinnamicAcid_Luo2020_reference&quot;,&quot;label&quot;:&quot;Luo_2020_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_trans_cinnamic_acid/TransCinnamicAcid_Luo2020_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;TransCinnamicAcid_Zhang2010_reference&quot;,&quot;label&quot;:&quot;Zhang_2010_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_trans_cinnamic_acid/TransCinnamicAcid_Zhang2010_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# trans-Cinnamic acid — `TransCinnamicAcid_Jeong2021_cinnamic_acid`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> AUCt, AUC∞, t1/2z, Cmax, tmax, CL/F, V/F and MRT have no unit.

<div class="pk-model-meta" hidden drug="trans-Cinnamic acid" model-id="TransCinnamicAcid_Jeong2021_cinnamic_acid" status="needs_review" stale="false" population="rats" measured-compound="cinnamic acid" parameterization="apparent" topology="1C"></div>

## Citation
Jeong SH, Jang JH, Jung DH, Lee GY, Lee YB. Pharmacokinetic Changes According to Single or Multiple Oral Administrations of Socheongryong-Tang to Rats: Presented as a Typical Example of Changes in the Pharmacokinetics Following Multiple Exposures to Herbal Medicines. Pharmaceutics 13(4) (2021).
  ·  DOI: [10.3390/pharmaceutics13040478](https://doi.org/10.3390/pharmaceutics13040478)

## Population and dosing

**Population:** rats · condition healthy · age group adult.

**Dosed compound ≠ measured compound:** dosed Socheongryong-tang (herbal extract containing trans-cinnamic acid), measured cinnamic acid.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** CL/F, V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 8 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="auct_cinnamic_acid auc_cinnamic_acid t1_2z_cinnamic_acid cmax_cinnamic_acid tmax_cinnamic_acid cl_f_cinnamic_acid v_f_cinnamic_acid equation_variable_cinnamic_acid mrt_cinnamic_acid"></div>

| label | parameter | value | unit |
|---|---|---|---|
| AUC120–132 | AUCt | 734.64 |  |
| AUC120-∞ | AUC∞ | 1615.84 |  |
| t1/2 | t1/2z | 11.47 |  |
| Cmax | Cmax | 274.66 |  |
| Tmax | tmax | 0.25 |  |
| CL/F | CL/F | 0.02 |  |
| Vd/F | V/F | 0.20 |  |
| AUC120-∞ / AUC0-∞ † | equation variable | 5.01 |  |
| R † | MRT | 2.23 | 8 h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_trans_cinnamic_acid/TransCinnamicAcid_Jeong2021_cinnamic_acid/TransCinnamicAcid_Jeong2021_cinnamic_acid_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.714). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**AUCt, AUC∞, t1/2z, Cmax, tmax, CL/F, V/F and MRT have no unit.**

Without a unit the value cannot be converted, so the model cannot use it. A reported unit could not be converted (MRT), so that value has no SI equivalent. None of the extracted parameters is trans cinnamic acid's own; they describe cinnamic acid. Extracted — cinnamic acid: AUCt 735, AUC∞ 1.62e+03, t1/2z 11.5, Cmax 275, tmax 0.25, CL/F 0.02, V/F 0.2, MRT 2.23 8 h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has Socheongryong-tang (herbal extract containing trans-cinnamic acid), the second reading trans-Cinnamic acid; it also differs on 3 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|
| AUC120–132 | `Q19` · AUCt | 734.64 |  |  |  | llm (0.6) | pharmaceutics-13-00478-t003:row2:col4 |
| AUC120-∞ | `Q17` · AUC∞ | 1615.84 |  |  |  | llm (0.6) | pharmaceutics-13-00478-t003:row3:col4 |
| t1/2 | `Q57` · t1/2z | 11.47 |  |  |  | half_life_rule (0.95) | pharmaceutics-13-00478-t003:row4:col4, Jeong_2021_table_2:row3:col4 |
| Cmax | `Q32` · Cmax | 274.66 |  |  |  | exact (1) | pharmaceutics-13-00478-t003:row5:col4, Jeong_2021_table_2:row4:col4 |
| Tmax | `Q56` · tmax | 0.25 |  |  |  | exact (1) | pharmaceutics-13-00478-t003:row6:col4, Jeong_2021_table_2:row5:col4 |
| CL/F | `Q27` · CL/F | 0.02 |  |  |  | exact (1) | pharmaceutics-13-00478-t003:row7:col4, Jeong_2021_table_2:row6:col4 |
| Vd/F | `Q76` · V/F | 0.20 |  |  |  | exact (1) | pharmaceutics-13-00478-t003:row8:col4, Jeong_2021_table_2:row7:col4 |
| AUC120-∞ / AUC0-∞ † | `Q900` · equation variable | 5.01 |  | 5.01 |  | llm_corrected (0.6) | pharmaceutics-13-00478-t003:row9:col4 |
| R † | `Q53` · MRT | 2.23 | 8 h |  | 8h | llm (0.6) | Jeong_2021_table_2:row8:col4 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_unknown: '8 h' (AUCt)
- dropped duplicate Q19 ('AUC0-12', value '192.00') — already have one for this compound
- unit_dimension_unknown: '8 h' (AUC∞)
- dropped duplicate Q17 ('AUC0-∞', value '322.27') — already have one for this compound
- unit_dimension_unknown: '8 h' (MRT)
- NIL: refused to back-fill base 'NIL' from footnote/prose loose number 0.49 (source ['pharmaceutics-13-00478-t003:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'NIL' from footnote/prose loose number 2.475 (source ['pharmaceutics-13-00478-t003:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'NIL' from footnote/prose loose number 0.0125 (source ['pharmaceutics-13-00478-t003:footnote']); the table cell was unparseable — needs review
- implicit units: LLM call failed (JSONDecodeError: Extra data: line 1 column 240 (char 239)) — units left missing
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=cinnamic acid
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- toxin: 1 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- status held at "Needs review" — not promoted
- population split: 'cinnamic acid' subgroup of Jeong_2021 (paper reports 1 populations: cinnamic acid)
- molar mass: none found for 'cinnamic acid' — its concentrations stay mass-only
- review gap-fill skipped: this record measures 'cinnamic acid', not trans_cinnamic_acid — the review values are the parent's

**Extraction notes:**
- table pharmaceutics-13-00478-t003: units_need_context
- table pharmaceutics-13-00478-t003: ragged_grid
- table Jeong_2021_table_2: ragged_grid
- companion parameter table 2 transcribed (26 record(s))
- LLM selected parameter table(s) 2, 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.714 (10/14 fields) | 4 |

<details><summary>4 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[auc120-inf / auc0-inf].parameter_id` | Q900 | Q21 | mismatch |
| `gpt-oss-120b` | `parameters[r]` | 2.23 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | Socheongryong-tang (herbal extract containing trans-cinnamic acid) | trans-Cinnamic acid | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | cinnamic acid | trans-Cinnamic acid | mismatch |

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
| C5_unit_missing_Q17 | fail | [mass] * [time] / [length] ** 3 |  | ['pharmaceutics-13-00478-t003:row3:col4'] |
| C5_unit_missing_Q19 | fail | [mass] * [time] / [length] ** 3 |  | ['pharmaceutics-13-00478-t003:row2:col4'] |
| C5_unit_missing_Q27 | fail | [length] ** 3 / [time] |  | ['pharmaceutics-13-00478-t003:row7:col4', 'Jeong_2021_table_2:row6:col4'] |
| C5_unit_missing_Q32 | fail | [mass] / [length] ** 3 |  | ['pharmaceutics-13-00478-t003:row5:col4', 'Jeong_2021_table_2:row4:col4'] |
| C5_unit_missing_Q53 | fail | [time] | 8 h | ['Jeong_2021_table_2:row8:col4'] |
| C5_unit_missing_Q56 | fail | [time] |  | ['pharmaceutics-13-00478-t003:row6:col4', 'Jeong_2021_table_2:row5:col4'] |
| C5_unit_missing_Q57 | fail | [time] |  | ['pharmaceutics-13-00478-t003:row4:col4', 'Jeong_2021_table_2:row3:col4'] |
| C5_unit_missing_Q76 | fail | [length] ** 3 |  | ['pharmaceutics-13-00478-t003:row8:col4', 'Jeong_2021_table_2:row7:col4'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btrans_cinnamic_acid%5D%20TransCinnamicAcid_Jeong2021_cinnamic_acid&amp;body=Drug%3A%20trans_cinnamic_acid%0ARecord%3A%20TransCinnamicAcid_Jeong2021_cinnamic_acid%0APaper%3A%20Jeong_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_trans_cinnamic_acid%2FTransCinnamicAcid_Jeong2021_cinnamic_acid%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 20:41 UTC</sub>
