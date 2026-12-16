<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;G04B&quot;,&quot;href&quot;:&quot;atc/G04B.md&quot;},{&quot;label&quot;:&quot;sildenafil&quot;,&quot;href&quot;:&quot;drugs/drug_sildenafil/&quot;},{&quot;label&quot;:&quot;Rhee_2022 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Sildenafil_Miura2026_nlmixr2lib&quot;,&quot;label&quot;:&quot;Miura_2026_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_sildenafil/Sildenafil_Miura2026_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Sildenafil_Cochiusden2020_reference&quot;,&quot;label&quot;:&quot;Cochius-den_2020_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_sildenafil/Sildenafil_Cochiusden2020_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Sildenafil_Yata2026_nlmixr2lib_dog&quot;,&quot;label&quot;:&quot;Yata_2026_nlmixr2lib_dog&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_sildenafil/Sildenafil_Yata2026_nlmixr2lib_dog.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# sildenafil — `Sildenafil_Rhee2022_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> Only volume was extracted — no clearance; c2_reference failed (ratio None).

<div class="pk-model-meta" hidden drug="sildenafil" model-id="Sildenafil_Rhee2022_reference" status="needs_review" stale="false" population="term and preterm neonates with pulmonary arterial hypertension" measured-compound="sildenafil" parameterization="apparent" topology="parent_metabolite"></div>

## Citation
Rhee SJ, Shin SH, Oh J, Jung YH, Choi CW, Kim HS et al. Population pharmacokinetic analysis of sildenafil in term and preterm infants with pulmonary arterial hypertension. Scientific reports 12(1):7393 (2022).
  ·  DOI: [10.1038/s41598-022-11038-6](https://doi.org/10.1038/s41598-022-11038-6)

## Population and dosing

**Population:** term and preterm neonates with pulmonary arterial hypertension · condition pulmonary arterial hypertension · age group neonate · n = 19.

**Dosing:** 35, 52.5 mg, oral, multiple, every 6 h.

## Model

**Structure:** parent + metabolite; no model was built for this record.  
**Parameterization:** CL/F, V/F, V1/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 3 extracted, plus 3 covariate effects.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kabs_sildenafil v_f_sildenafil female_sex_effect_sildenafil maturation_postnatal_age_effect_sildenafil v1_f_n_desmethyl_sildenafil theta_q319_body_weight_power_sildenafil"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| KA (h−1) | kabs | 0.258 | h−1 | 20.1 |
| VSil/F (L) | V/F | 11.4 | L | 38.6 |
| female_sex_effect | female_sex_effect | 1.78 |  | 16.1 |
| maturation_postnatal_age_effect | maturation_postnatal_age_effect | 4.28 |  | 38.6 |
| VDMS /F’ (L) | V1/F | 2.51 | L | 26.4 |
| theta_q319_body_weight_power | theta_q319_body_weight_power | 1.06 |  | 19.8 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_sildenafil/Sildenafil_Rhee2022_reference/Sildenafil_Rhee2022_reference_provenance.json" list="off"></dbs-provenance></details>

## Compared with the nlmixr2lib model

nlmixr2lib has a published model of the same paper, [`Rhee_2022_sildenafil`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Rhee_2022_sildenafil.R) (commit `2a61de6bd8`), imported as [`Sildenafil_Rhee2022_nlmixr2lib`](drugs/drug_sildenafil/Sildenafil_Rhee2022_nlmixr2lib.md). This record's Modelica model is compared with that model solved in rxode2 (same dose and pulse), and the parameters both carry are compared value by value.

**Verdict: Not comparable** — the import kept no rxode2 curve for this nlmixr2lib model.  
_No comparison of the curves: the pipeline's record has no simulated model, the import kept no rxode2 curve, the routes or the typical subjects' body weights differ, or the paper's DOI does not match._

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| V1 | 11.4 L | — | — | pipeline only |
| ka | 0.258 h−1 | — | — | pipeline only |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.667). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Only volume was extracted — no clearance; c2_reference failed (ratio None).**

A model needs both clearance and volume; without the clearance it could only be built on a library default, so it was not. Extracted — sildenafil: kabs 0.258 h−1, V/F 11.4 L; N-desmethyl sildenafil: V1/F 2.51 L.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the links between molecules: this record has sildenafil → n-desmethyl sildenafil (metabolism), the second reading none; it also differs on 5 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| KA (h−1) | `Q49` · kabs | 0.258 | h−1 | 7.167e-05 | 1/s | 1/h | 20.1 | exact (1) | Tab2:row4:col1, Tab2:row4:col2, Tab2:row4:col3 |
| VSil/F (L) | `Q76` · V/F | 11.4 | L | 0.0114 | m3 | l | 38.6 | llm (0.6) | Tab2:row5:col1, Tab2:row5:col2, Tab2:row5:col3 |
| female_sex_effect | `Q900` · female_sex_effect | 1.78 |  |  |  |  | 16.1 |  | Tab2:row9:col2 |
| maturation_postnatal_age_effect | `Q900` · maturation_postnatal_age_effect | 4.28 |  |  |  |  | 38.6 |  | Tab2:row10:col2 |
| VDMS /F’ (L) | `Q290` · V1/F | 2.51 | L | 0.00251 | m3 | l | 26.4 | exact (1) | Tab2:row11:col1, Tab2:row11:col2, Tab2:row11:col3 |
| theta_q319_body_weight_power | `Q900` · theta_q319_body_weight_power | 1.06 |  |  |  |  | 19.8 |  | Tab2:row8:col2, Tab2:row8:col3, Tab2:row14:col2, Tab2:row14:col3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

### Unresolved rows _(no Q-code or no value — not parameters)_

| label (paper) | Q-code | link |
|---|---|---|
| CLSil/F (L/h) = θCL(Sil) × (body weight/3.14)θweight × θfemale × (1−e−θmaturation × postnatal age) | Q27 | exact |
| CLDMS/F’ (L/h) = θCL(DMS) × (body weight/3.14)θweight | Q27 | exact |

## Departures & gaps

**Interpretation flags:**
- table section iiv: 'VSil/F' routed out of structural estimates ('Interindividual variability (%CV)')
- table section iiv: 'CLSil/F' routed out of structural estimates ('Interindividual variability (%CV)')
- table section iiv: 'CLDMS/F’' routed out of structural estimates ('Interindividual variability (%CV)')
- table section covariance: 'VSil/F and CLSil/F' routed out of structural estimates ('Correlation between etas')
- table section covariance: 'CLSil/F and CLDMS/F’' routed out of structural estimates ('Correlation between etas')
- table section covariance: 'VSil/F and CLDMS/F’' routed out of structural estimates ('Correlation between etas')
- table section residual_error: 'Sildenafil' routed out of structural estimates ('Residual variability (SD)')
- table section residual_error: 'N-desmethyl sildenafil' routed out of structural estimates ('Residual variability (SD)')
- column 'estimates (rse%)' classified 'rse' by the LLM but kept as the estimate: the header names the point value
- dropped unlinked row (NIL): 'Objective function value' — extend the ontology if this is a real PK parameter (source ['Tab2:row2:col1', 'Tab2:row2:col2', 'Tab2:row2:col3'])
- dropped duplicate Q27 ('θCL(Sil); typical value of CLSil/F', value '9.27') — already have one for this compound
- covariate level 'θfemale; sex effect' → Q900:female_sex_effect = 1.78 (linear_fractional on Q27)
- covariate level 'θmaturation; postnatal age effect' → Q900:maturation_postnatal_age_effect = 4.28 (linear_fractional on Q27)
- dropped duplicate Q27 ('θCL(DMS); typical value of CLDMS/F’', value '12.4') — already have one for this compound
- covariate effect for Q319 has no base parameter row (kept as unattached equation-variable)
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=sildenafil
- template fit: PK_3M_9C — formed from central; parent 1, metabolites [1]
- row roles (LLM): model_class=compartmental; 19/19 row label(s) assigned, 23 linked by role; re-tagged parent→N-desmethyl sildenafil ×16
- skipped review gap-fill of V2: primary is PARENT_METABOLITE (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is PARENT_METABOLITE (peripheral family needs ≥2C)
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- unparsed cell Tab2:row4:col4 = '0.394 (0.216–0.810)'
- unparsed cell Tab2:row5:col4 = '17.2 (7.57–41.2)'
- unparsed cell Tab2:row7:col4 = '10.1 (7.61–13.7)'
- unparsed cell Tab2:row8:col4 = '0.848 (0.219–2.23)'
- unparsed cell Tab2:row11:col4 = '2.11 (1.43–7.81)'
- unparsed cell Tab2:row13:col4 = '14.2 (10.9–17.3)'
- unparsed cell Tab2:row14:col4 = '1.32 (0.833–2.50)'
- unparsed cell Tab2:row16:col4 = '150.0 (61.6–315.2)'
- unparsed cell Tab2:row17:col4 = '58.6 (29.4–86.3)'
- unparsed cell Tab2:row18:col4 = '47.6 (29.5–64.5)'
- unparsed cell Tab2:row20:col4 = '0.245 (−0.068–0.629)'
- unparsed cell Tab2:row21:col4 = '0.166 (0.015–0.300)'
- unparsed cell Tab2:row22:col4 = '0.061 (−0.274–0.341)'
- unparsed cell Tab2:row24:col4 = '0.543 (0.443–0.626)'
- unparsed cell Tab2:row25:col4 = '0.451 (0.303–0.576)'
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8-27b`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.667 (12/18 fields) | 6 |

<details><summary>6 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['sildenafil', 'n-desmethyl sildenafil', 'metabolism']] | [] | mismatch |
| `gpt-oss-120b` | `parameters[cldms/f’ (l/h) = θcl(dms) × (body weight/3.14)θweight]` |  |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[ka].value` | 0.258 | 0.414 | mismatch |
| `gpt-oss-120b` | `parameters[theta_q319_body_weight_power].value` | 1.06 | 1.34 | mismatch |
| `gpt-oss-120b` | `parameters[vdms /f’]` | 2.51 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vsil/f].value` | 11.4 | 19.8 | mismatch |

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
| C2_reference | fail |  |  |  |
| C5_dimension_Q290 | pass | [length] ** 3 |  | ['Tab2:row11:col1', 'Tab2:row11:col2', 'Tab2:row11:col3'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Tab2:row4:col1', 'Tab2:row4:col2', 'Tab2:row4:col3'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['Tab2:row5:col1', 'Tab2:row5:col2', 'Tab2:row5:col3'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q290 | pass | volume within physiological range | 2.51 L | ['Tab2:row11:col1', 'Tab2:row11:col2', 'Tab2:row11:col3'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 11.4 L | ['Tab2:row5:col1', 'Tab2:row5:col2', 'Tab2:row5:col3'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsildenafil%5D%20Sildenafil_Rhee2022_reference&amp;body=Drug%3A%20sildenafil%0ARecord%3A%20Sildenafil_Rhee2022_reference%0APaper%3A%20Rhee_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_sildenafil%2FSildenafil_Rhee2022_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 09:04 UTC</sub>
