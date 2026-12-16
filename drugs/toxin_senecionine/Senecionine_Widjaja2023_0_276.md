<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Senecionine&quot;,&quot;href&quot;:&quot;drugs/toxin_senecionine/&quot;},{&quot;label&quot;:&quot;Widjaja_2023 \u00b7 0_276&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Senecionine — `Senecionine_Widjaja2023_0_276`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.70).">human + animal</span>

> '0.276' is a column of the estimates table, not a study population; c5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q1 unit μM ([substance] / [length] ** 3) vs [mass] / [length] ** 3.

<div class="pk-model-meta" hidden drug="Senecionine" model-id="Senecionine_Widjaja2023_0_276" status="rejected" stale="false" population="Wistar rats and adult humans (PBK model predictions)" measured-compound="senecionine" parameterization="mechanistic" topology="1C"></div>

## Citation
Widjaja F, Alhejji Y, Yangchen J, Wesseling S, Rietjens IMCM. Physiologically-Based Kinetic Modeling Predicts Similar In Vivo Relative Potency of Senecionine N-Oxide for Rat and Human at Realistic Low Exposure Levels. Molecular nutrition & food research 67(4):e2200293 (2023).
  ·  DOI: [10.1002/mnfr.202200293](https://doi.org/10.1002/mnfr.202200293)

## Population and dosing

**Population:** Wistar rats and adult humans (PBK model predictions) · condition healthy · age group adult.

**Dosed compound ≠ measured compound:** dosed senecionine and senecionine N-oxide, measured senecionine.

> **Species: human + animal.** The paper reports both human and animal data; check which group this record describes before reading it as human pharmacology (read from the LLM relevance screen, p(non-human) 0.70).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 5 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kabs_senecionine vmax_senecionine km_senecionine clint_senecionine equation_variable_senecionine fab_senecionine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Absorption rate of SEN (kS1 and kS2) | kabs | 0.330 | kS1 and kS2 |
| V max , in vitro [nmol min -1 mg -1 protein] | Vmax | 0.100 |  |
| K m [μM] | Km | 31.370 | μM |
| k cat , in vitro [mL min -1 mg -1 protein] b) | CLint | 0.001 |  |
| k cat , in vivo [L h -1 kg -1 bw] c) | equation variable | 0.029 |  |
| bioavailability (Seno, Yang et al. in vivo study) | Fab | 8.2 | Seno, Yang et al. in vivo study |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_senecionine/Senecionine_Widjaja2023_0_276/Senecionine_Widjaja2023_0_276_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.636). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.70).">human + animal</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**'0.276' is a column of the estimates table, not a study population; c5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q1 unit μM ([substance] / [length] ** 3) vs [mass] / [length] ** 3.**

The table was split into one record per column, and '0.276' holds a statistic rather than a second set of estimates. A reported unit could not be converted (kabs, Km and Fab), so that value has no SI equivalent. Extracted — senecionine: kabs 0.33 kS1 and kS2, Vmax 0.1, Km 31.4 μM, CLint 0.001, Fab 8.2 Seno, Yang et al. in vivo study.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has senecionine and senecionine N-oxide, the second reading senecionine (SEN) and senecionine N-oxide (SENO); it also differs on 3 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|
| Absorption rate of SEN (kS1 and kS2) | `Q49` · kabs | 0.330 | kS1 and kS2 |  | and·ks1·ks2 | llm_confirmed (0.6) | Widjaja_2023_table_1:row1:col1 |
| V max , in vitro [nmol min -1 mg -1 protein] | `Q66` · Vmax | 0.100 |  |  |  | llm (0.6) | tab_1:row4:col5 |
| K m [μM] | `Q1` · Km | 31.370 | μM |  | (µM·ol)/l | llm (0.6) | tab_1:row6:col5 |
| k cat , in vitro [mL min -1 mg -1 protein] b) | `Q3` · CLint | 0.001 |  |  |  | llm (0.6) | tab_1:row7:col2, tab_1:row7:col5 |
| k cat , in vivo [L h -1 kg -1 bw] c) | `Q900` · equation variable | 0.029 |  | 0.029 |  | llm (0.6) | tab_1:row8:col2, tab_1:row8:col5 |
| bioavailability (Seno, Yang et al. in vivo study) | `Q40` · Fab | 8.2 | Seno, Yang et al. in vivo study |  |  | exact (1) | fig_3:caption |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- transposed table Widjaja_2023_table_1: rows are variants (0.288, 0.276, 0.170, 0.245), the parameters are the column headers (Absorption rate of SEN (kS1 and kS2)) — read one record per variant
- unit_dimension_unknown: 'kS1 and kS2' (kabs)
- dropped duplicate Q66 ('V max , in vivo [μmol h -1 kg -1 bw] a)', value '18.830') — already have one for this compound
- unit_dimension_mismatch: 'K m [μM]' → Q1 (unit '[substance] / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- dropped duplicate Q66 ('Vmax in vitro [μmol h^−1 g^−1 feces]', value '0.320') — already have one for this compound
- dropped duplicate Q66 ('Vmax in vivo [μmol h^−1 kg^−1 bw^−1]', value '5.250') — already have one for this compound
- unit_dimension_mismatch: 'Km [μM]' → Q1 (unit '[substance] / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- dropped duplicate Q1 ('Km [μM]', value '35.090') — already have one for this compound
- dropped duplicate Q900 ('kcat in vitro [h^−1 g^−1 feces]^a', value '0.009') — already have one for this compound
- dropped duplicate Q900 ('kcat in vivo [h^−1 kg^−1 bw^−1]^a', value '0.150') — already have one for this compound
- implicit units: LLM call failed (JSONDecodeError: Extra data: line 1 column 262 (char 261)) — units left missing
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=senecionine
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- toxin: 2 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- status held at "Needs review" — not promoted
- estimate-method split: '0.276' is one of 4 estimates of Widjaja_2023's substance matrix (0.288, 0.276, 0.170, 0.245); same population, different estimation method
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- table tab_1: unknown_column_role
- table Widjaja_2023_table_1: units_need_context
- companion parameter table 1 transcribed (4 record(s))
- companion parameter table 2 transcribed (10 record(s))
- LLM selected parameter table(s) 1, 2, 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.636 (7/11 fields) | 4 |

<details><summary>4 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[k cat , in vitro [ml min -1 mg -1 protein] b)]` | 0.001 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[k cat , in vivo [l h -1 kg -1 bw] c)]` | 0.029 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | senecionine and senecionine N-oxide | senecionine (SEN) and senecionine N-oxide (SENO) | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | senecionine | senecionine (SEN) | mismatch |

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
| C5_dimension_Q1 | fail | [mass] / [length] ** 3 | μM ([substance] / [length] ** 3) | ['tab_1:row6:col5'] |
| C5_unit_missing_Q3 | fail | [length] ** 3 / [time] / [mass] |  | ['tab_1:row7:col2', 'tab_1:row7:col5'] |
| C5_unit_missing_Q49 | fail | 1 / [time] | kS1 and kS2 | ['Widjaja_2023_table_1:row1:col1'] |
| C5_unit_missing_Q66 | fail | [mass] / [time] |  | ['tab_1:row4:col5'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsenecionine%5D%20Senecionine_Widjaja2023_0_276&amp;body=Drug%3A%20senecionine%0ARecord%3A%20Senecionine_Widjaja2023_0_276%0APaper%3A%20Widjaja_2023%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_senecionine%2FSenecionine_Widjaja2023_0_276%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 12:09 UTC</sub>
