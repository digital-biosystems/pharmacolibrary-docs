<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Atomoxetine&quot;,&quot;href&quot;:&quot;drugs/toxin_atomoxetine/&quot;},{&quot;label&quot;:&quot;Dinh_2016 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Atomoxetine_Sauer2005_reference&quot;,&quot;label&quot;:&quot;Sauer_2005_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_atomoxetine/Atomoxetine_Sauer2005_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Atomoxetine_Farid1985_reference&quot;,&quot;label&quot;:&quot;Farid_1985_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_atomoxetine/Atomoxetine_Farid1985_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Atomoxetine_Kim2018_cyp2d6_10_10&quot;,&quot;label&quot;:&quot;Kim_2018_cyp2d6_10_10&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_atomoxetine/Atomoxetine_Kim2018_cyp2d6_10_10.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Atomoxetine_Kim2018_cyp2d6_wt_wt&quot;,&quot;label&quot;:&quot;Kim_2018_cyp2d6_wt_wt&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_atomoxetine/Atomoxetine_Kim2018_cyp2d6_wt_wt.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Atomoxetine_Morais2025_reference&quot;,&quot;label&quot;:&quot;Morais_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_atomoxetine/Atomoxetine_Morais2025_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Atomoxetine — `Atomoxetine_Dinh2016_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 0.00).">in vitro</span>

> C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q1 unit µM ([length]) vs [mass] / [length] ** 3.

<div class="pk-model-meta" hidden drug="Atomoxetine" model-id="Atomoxetine_Dinh2016_reference" status="rejected" stale="false" population="pooled and single-donor human liver microsomes (adult and pediatric, n=116)" measured-compound="4-hydroxyatomoxetine" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
Dinh JC, Pearce RE, Van Haandel L, Gaedigk A, Leeder JS. Characterization of Atomoxetine Biotransformation and Implications for Development of PBPK Models for Dose Individualization in Children. Drug metabolism and disposition: the biological fate of chemicals 44(7):1070–1079 (2016).
  ·  DOI: [10.1124/dmd.116.069518](https://doi.org/10.1124/dmd.116.069518)

## Population and dosing

**Population:** pooled and single-donor human liver microsomes (adult and pediatric, n=116) · condition in vitro biotransformation characterization (healthy liver tissue) · age group mixed · n = 116.

**Dosed compound ≠ measured compound:** dosed Atomoxetine, measured 4-hydroxyatomoxetine.

> **Species: in vitro.** This record comes from an in-vitro study (cells, tissue or microsomes), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 0.00).

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="km_4_hydroxyatomoxetine vmax_4_hydroxyatomoxetine clint_4_hydroxyatomoxetine cl_4_hydroxyatomoxetine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Km | Km | 2.4 | µM |
| Vmax | Vmax | 479 | pmol/min/mg protein |
| Clint | CLint | 202 | µl/min/mg protein |
| clearance | CL | 8.96 | mL/min/kg |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_atomoxetine/Atomoxetine_Dinh2016_reference/Atomoxetine_Dinh2016_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss:120b (not confirmed, agreement 0.2). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 0.00).">in vitro</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q1 unit µM ([length]) vs [mass] / [length] ** 3.**

Only the abstract was available, so reported summary statistics stand in for a fitted model. None of the extracted parameters is atomoxetine's own; they describe 4-hydroxyatomoxetine. Extracted — 4-hydroxyatomoxetine: Km 2.4 µM, Vmax 479 pmol/min/mg protein, CLint 202 µl/min/mg protein, CL 8.96 mL/min/kg.

A second, independent reading of the paper (`gpt-oss:120b`) disagrees on which molecule was measured: this record has 4-hydroxyatomoxetine, the second reading Atomoxetine; it also differs on 7 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Km | `Q1` · Km | 2.4 | µM |  |  | µM | exact (1) | Dinh_2016:abstract |
| Vmax | `Q66` · Vmax | 479 | pmol/min/mg protein |  |  | pM/(min·mg·protein) | special_case (0.95) | Dinh_2016:abstract |
| Clint | `Q3` · CLint | 202 | µl/min/mg protein |  |  | µl/(min·mg·protein) | exact (1) | Dinh_2016:abstract |
| clearance | `Q22` · CL | 8.96 | mL/min/kg | 1.045e-05 | m3/s | L/h | review_gapfill (0.7) | Morais_2025:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'Km' → Q1 (unit '[length]' vs ontology '[mass] / [length] ** 3') — route to review
- unit_dimension_unknown: 'pmol/min/mg protein' (Vmax)
- unit_dimension_unknown: 'µl/min/mg protein' (CLint)
- unit_dimension_mismatch: 'Km values from single-donor HLMs ranged' → Q1 (unit '[length]' vs ontology '[mass] / [length] ** 3') — route to review
- dropped duplicate Q1 ('Km values from single-donor HLMs ranged', value 0.93) — already have one for this compound
- unit_dimension_mismatch: 'Km values from single-donor HLMs ranged (upper)' → Q1 (unit '[length]' vs ontology '[mass] / [length] ** 3') — route to review
- dropped duplicate Q1 ('Km values from single-donor HLMs ranged (upper)', value 79.2) — already have one for this compound
- dropped duplicate Q66 ('Vmax values from single-donor HLMs ranged', value 20.0) — already have one for this compound
- dropped duplicate Q66 ('Vmax values from single-donor HLMs ranged (upper)', value 1600) — already have one for this compound
- dropped duplicate Q3 ('Clint values from single-donor HLMs ranged', value 0.3) — already have one for this compound
- dropped duplicate Q3 ('Clint values from single-donor HLMs ranged (upper)', value 936) — already have one for this compound
- implicit units: LLM call failed (JSONDecodeError: Extra data: line 6 column 4 (char 365)) — units left missing
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=4-hydroxyatomoxetine
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: prose indicates saturable/MM/TMDD/time-varying kinetics — manual_model_class
- template fit: none — nonlinear / manual model class
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=other; 0/9 row label(s) assigned, 0 linked by role
- molar mass: LLM call failed (JSONDecodeError) — metabolites left in mass units
- molar mass: none found for '4-hydroxyatomoxetine' — its concentrations stay mass-only
- molar mass: none found for 'N-desmethylatomoxetine' — its concentrations stay mass-only
- molar mass: none found for '2-hydroxymethylatomoxetine' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- gap-filled Q22 (CL) from Morais_2025's review values (primary lacked it)
- skipped review gap-fill of V2: primary is MANUAL_MODEL_CLASS (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is MANUAL_MODEL_CLASS (peripheral family needs ≥2C)

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Dinh_2016_metadata.yaml (9 record(s)); values are summary statistics, not a fitted model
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
| `gpt-oss:120b` | not confirmed | 0.2 (2/10 fields) | 8 |

<details><summary>8 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss:120b` | `model.links` | [['atomoxetine', '4-hydroxyatomoxetine', 'metabolism'], ['atomoxetine', 'n-desmethylatomoxetine', 'metabolism'], ['atomoxetine', '2-hydroxymethylatomoxetine', 'metabolism']] | [] | mismatch |
| `gpt-oss:120b` | `parameters[clint]` | 202 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[clint]` |  | 202 | only_one_extracted |
| `gpt-oss:120b` | `parameters[km]` | 2.4 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[km]` |  | 2.4 | only_one_extracted |
| `gpt-oss:120b` | `parameters[vmax]` | 479 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[vmax]` |  | 479 | only_one_extracted |
| `gpt-oss:120b` | `screen.primary_analyte` | 4-hydroxyatomoxetine | Atomoxetine | mismatch |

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
| C5_dimension_Q1 | fail | [mass] / [length] ** 3 | µM ([length]) | ['Dinh_2016:abstract'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Morais_2025:review'] |
| C5_unit_missing_Q3 | fail | [length] ** 3 / [mass] / [time] | µl/min/mg protein | ['Dinh_2016:abstract'] |
| C5_unit_missing_Q66 | fail | [mass] / [time] | pmol/min/mg protein | ['Dinh_2016:abstract'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 8.96 | ['Morais_2025:review'] |
| C8_topology | fail |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 37.6 L/h | ['Morais_2025:review'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Batomoxetine%5D%20Atomoxetine_Dinh2016_reference&amp;body=Drug%3A%20atomoxetine%0ARecord%3A%20Atomoxetine_Dinh2016_reference%0APaper%3A%20Dinh_2016%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_atomoxetine%2FAtomoxetine_Dinh2016_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-12 23:23 UTC</sub>
