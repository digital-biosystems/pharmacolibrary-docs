<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Uremic toxins&quot;,&quot;href&quot;:&quot;toxins/UREM.md&quot;},{&quot;label&quot;:&quot;Trimethylamine N-oxide&quot;,&quot;href&quot;:&quot;drugs/toxin_trimethylamine_n_oxide/&quot;},{&quot;label&quot;:&quot;Shimizu_2018 \u00b7 humanized_liver_mice&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;TrimethylamineNOxide_Nnane2001_reference&quot;,&quot;label&quot;:&quot;Nnane_2001_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_trimethylamine_n_oxide/TrimethylamineNOxide_Nnane2001_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Trimethylamine N-oxide — `TrimethylamineNOxide_Shimizu2018_humanized_liver_mice`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

> This paper's disposition core is incomplete.

<div class="pk-model-meta" hidden drug="Trimethylamine N-oxide" model-id="TrimethylamineNOxide_Shimizu2018_humanized_liver_mice" status="needs_review" stale="false" population="Male humanized-liver TK-NOG mice and humans" measured-compound="Trimethylamine N-oxide" parameterization="mechanistic" topology="parent_metabolite"></div>

## Citation
Shimizu M, Suemizu H, Mizuno S, Kusama T, Miura T, Uehara S et al. Human plasma concentrations of trimethylamine N-oxide extrapolated using pharmacokinetic modeling based on metabolic profiles of deuterium-labeled trimethylamine in humanized-liver mice. The Journal of toxicological sciences 43(6):387–393 (2018).
  ·  DOI: [10.2131/jts.43.387](https://doi.org/10.2131/jts.43.387)

## Population and dosing

**Population:** Male humanized-liver TK-NOG mice and humans · condition healthy.

**Dosing:** 8.6, 15.2, 600 mg/kg, mg, oral, single.

**Dosed compound ≠ measured compound:** dosed Trimethylamine-d9 hydrochloride, measured Trimethylamine N-oxide.

> **Species: mouse.** This record comes from an animal study (mouse), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** mechanistic.  
**Parameters:** 3 extracted, plus 8 covariate effects.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="fab_trimethylamine_n_oxide kabs_trimethylamine_n_oxide theta_q61_category_trimethylamine_n_oxide theta_q3_hepatic_trimethylamine_n_oxide theta_q25_hepatic_trimethylamine_n_oxide theta_q26_renal_trimethylamine_n_oxide theta_q63_category_trimethylamine_n_oxide theta_q22_hepatic_trimethylamine_n_oxide theta_q25_hepatic_trimethylamine_n_oxide_2 theta_q26_renal_trimethylamine_n_oxide_2 cl_trimethylamine_n_oxide"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Fraction absorption × intestinal availability | Fab | 0.223 |  |
| Absorption rate constant | kabs | 1.00 | 1/h |
| theta_q61_category | theta_q61_category | 0.140 |  |
| theta_q3_hepatic | theta_q3_hepatic | 0.568 |  |
| theta_q25_hepatic | theta_q25_hepatic | 0.122 |  |
| theta_q26_renal | theta_q26_renal | 0.0300 |  |
| theta_q63_category | theta_q63_category | 0.0239 |  |
| theta_q22_hepatic | theta_q22_hepatic | 0.00191 |  |
| theta_q25_hepatic | theta_q25_hepatic | 0.000473 |  |
| theta_q26_renal | theta_q26_renal | 0.0300 |  |
| non-renal, non-dialytic clearance of β2 microglobulin | CL | 3.0 | mL/min |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_trimethylamine_n_oxide/TrimethylamineNOxide_Shimizu2018_humanized_liver_mice/TrimethylamineNOxide_Shimizu2018_humanized_liver_mice_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.571). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**This paper's disposition core is incomplete.**

A volume and a clearance/elimination estimate from this paper are needed to build its model. Review values from other papers (Mair_2018) cannot stand in for this paper's evidence. Extracted — trimethylamine n oxide: Fab 0.223, kabs 1 1/h, CL 3 mL/min.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has Trimethylamine-d9 hydrochloride, the second reading none; it also differs on 5 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Fraction absorption × intestinal availability | `Q40` · Fab | 0.223 |  | 0.223 |  |  | llm_confirmed (0.6) | tab_0:row1:col2 |
| Absorption rate constant | `Q49` · kabs | 1.00 | 1/h | 0.0002778 | 1/s | 1/h | exact (1) | tab_0:row2:col2 |
| theta_q61_category | `Q900` · theta_q61_category | 0.140 |  |  |  |  |  | tab_0:row3:col2 |
| theta_q3_hepatic | `Q900` · theta_q3_hepatic | 0.568 |  |  |  |  |  | tab_0:row4:col2 |
| theta_q25_hepatic | `Q900` · theta_q25_hepatic | 0.122 |  |  |  |  |  | tab_0:row5:col2 |
| theta_q26_renal | `Q900` · theta_q26_renal | 0.0300 |  |  |  |  |  | tab_0:row6:col2 |
| theta_q63_category | `Q900` · theta_q63_category | 0.0239 |  |  |  |  |  | tab_0:row7:col2 |
| theta_q22_hepatic | `Q900` · theta_q22_hepatic | 0.00191 |  |  |  |  |  | tab_0:row8:col2 |
| theta_q25_hepatic | `Q900` · theta_q25_hepatic | 0.000473 |  |  |  |  |  | tab_0:row9:col2 |
| theta_q26_renal | `Q900` · theta_q26_renal | 0.0300 |  |  |  |  |  | tab_0:row10:col2 |
| non-renal, non-dialytic clearance of β2 microglobulin | `Q22` · CL | 3.0 | mL/min | 5e-08 | m3/s | L/h | review_gapfill (0.7) | Mair_2018:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table representations disagree for 'Fraction absorption × intestinal availability'; source reconciliation required
- table representations disagree for 'Absorption rate constant'; source reconciliation required
- table representations disagree for 'Volume of systemic circulation for trimethylamine'; source reconciliation required
- table representations disagree for 'Hepatic intrinsic clearance for trimethylamine'; source reconciliation required
- table representations disagree for 'Hepatic clearance for trimethylamine'; source reconciliation required
- table representations disagree for 'Renal clearance for trimethylamine'; source reconciliation required
- table representations disagree for 'Volume of systemic circulation for trimethylamine N-oxide V 1_N-oxide (L)'; source reconciliation required
- table representations disagree for 'Hepatic intrinsic clearance for trimethylamine N-oxide'; source reconciliation required
- table representations disagree for 'Hepatic clearance for trimethylamine N-oxide'; source reconciliation required
- table representations disagree for 'Renal clearance for trimethylamine N-oxide'; source reconciliation required
- 'Hepatic clearance for trimethylamine N-oxide' kept its own link Q25 (CLH) over the row role 'CL': the label names a specific parameter
- 'Renal clearance for trimethylamine N-oxide' kept its own link Q26 (CLR) over the row role 'CL': the label names a specific parameter
- covariate effect for Q61 has no base parameter row (kept as unattached equation-variable)
- covariate effect for Q3 has no base parameter row (kept as unattached equation-variable)
- covariate effect for Q25 has no base parameter row (kept as unattached equation-variable)
- covariate effect for Q26 has no base parameter row (kept as unattached equation-variable)
- covariate effect for Q63 has no base parameter row (kept as unattached equation-variable)
- covariate effect for Q22 has no base parameter row (kept as unattached equation-variable)
- implicit units: 'Absorption rate constant' → 1/h (from the popPK convention: "The parameter is identified as the absorption rate constant (ka). The paper text mentions 'absorption rate constant (ka)")
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Trimethylamine N-oxide
- template fit: none — pbpk model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- population split: 'humanized-liver mice' subgroup of Shimizu_2018 (paper reports 2 populations: human, humanized-liver mice)
- row roles (LLM): model_class=pbpk; 10/10 row label(s) assigned, 19 linked by role; re-tagged parent→Trimethylamine N-oxide ×8
- gap-filled Q22 (CL) from Mair_2018's review values (primary lacked it)
- skipped review gap-fill of V2: primary is PARENT_METABOLITE (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is PARENT_METABOLITE (peripheral family needs ≥2C)
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- table tab_0: representations disagree; selected evidence retained, not merged
- LLM selected parameter table(s) 1

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.571 (8/14 fields) | 6 |

<details><summary>6 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['trimethylamine', 'trimethylamine n-oxide', 'metabolism']] | [] | mismatch |
| `gpt-oss-120b` | `parameters[theta_q22_hepatic]` | 0.00191 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q25_hepatic]` | 0.000473 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q26_renal]` | 0.0300 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | Trimethylamine-d9 hydrochloride |  | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | Trimethylamine N-oxide |  | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 2 |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Mair_2018:review'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['tab_0:row2:col2'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 3 | ['Mair_2018:review'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.18 L/h | ['Mair_2018:review'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btrimethylamine_n_oxide%5D%20TrimethylamineNOxide_Shimizu2018_humanized_liver_mice&amp;body=Drug%3A%20trimethylamine_n_oxide%0ARecord%3A%20TrimethylamineNOxide_Shimizu2018_humanized_liver_mice%0APaper%3A%20Shimizu_2018%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_trimethylamine_n_oxide%2FTrimethylamineNOxide_Shimizu2018_humanized_liver_mice%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-08 21:53 UTC</sub>
