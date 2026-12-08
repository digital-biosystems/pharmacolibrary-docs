<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Dimethoate&quot;,&quot;href&quot;:&quot;drugs/toxin_dimethoate/&quot;},{&quot;label&quot;:&quot;Baas_2024 \u00b7 m_rotundata&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Dimethoate_Hesketh2016_arsenic&quot;,&quot;label&quot;:&quot;Hesketh_2016_arsenic&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_dimethoate/Dimethoate_Hesketh2016_arsenic.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Dimethoate_Hesketh2016_cadmium&quot;,&quot;label&quot;:&quot;Hesketh_2016_cadmium&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_dimethoate/Dimethoate_Hesketh2016_cadmium.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Dimethoate_Hesketh2016_clothianidin&quot;,&quot;label&quot;:&quot;Hesketh_2016_clothianidin&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_dimethoate/Dimethoate_Hesketh2016_clothianidin.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Dimethoate_Hesketh2016_dimethoate&quot;,&quot;label&quot;:&quot;Hesketh_2016_dimethoate&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_dimethoate/Dimethoate_Hesketh2016_dimethoate.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Dimethoate_Hesketh2016_propiconazole&quot;,&quot;label&quot;:&quot;Hesketh_2016_propiconazole&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_dimethoate/Dimethoate_Hesketh2016_propiconazole.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Dimethoate_Hesketh2025_reference&quot;,&quot;label&quot;:&quot;Hesketh_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_dimethoate/Dimethoate_Hesketh2025_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Dimethoate — `Dimethoate_Baas2024_m_rotundata`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (bird), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">bird</span>

> The KD parameter for Dimethoate is labeled as a dissociation constant but assigned a rate unit (d−1), causing a dimensional mismatch.

<div class="pk-model-meta" hidden drug="Dimethoate" model-id="Dimethoate_Baas2024_m_rotundata" status="rejected" stale="false" population="Alfalfa leafcutter bee, red mason bee, honeybee, bumblebee" measured-compound="Dimethoate" parameterization="mechanistic" topology="1C"></div>

## Citation
Baas J, Knautz T, Barme A, Sekine T, Jaklofsky M, Belgers D et al. Bee sensitivity derived from acute contact tests biased by standardised protocols?. Ecotoxicology and environmental safety 285:117062 (2024).
  ·  DOI: [10.1016/j.ecoenv.2024.117062](https://doi.org/10.1016/j.ecoenv.2024.117062)

## Population and dosing

**Population:** Alfalfa leafcutter bee, red mason bee, honeybee, bumblebee · condition Acute contact test.

> **Species: bird.** This record comes from an animal study (bird), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 2 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="v_dimethoate kd_dimethoate equation_variable_dimethoate"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Volume (µL) | V | 1 | µL |
| kd (d−1) | KD | 7.6 | d−1 |
| bv (1/(µg/bee.d−1)) | equation variable | 23 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_dimethoate/Dimethoate_Baas2024_m_rotundata/Dimethoate_Baas2024_m_rotundata_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.714). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (bird), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">bird</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The KD parameter for Dimethoate is labeled as a dissociation constant but assigned a rate unit (d−1), causing a dimensional mismatch.**

The parameter labeled KD with a value of 7.6 d−1 is described as an equilibrium dissociation constant, which typically requires mass-volume units, yet its dimension conflicts with the structural requirements. The volume parameter was also flagged as having an implausible magnitude. Additionally, the unit for the binding variable (1/(µg/bee.d−1)) could not be converted to standard SI units, leaving its value unstandardized in the record. Extracted — dimethoate: V 1 µL, KD 7.6 d−1.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which molecule was measured: this record has Dimethoate, the second reading unknown; it also differs on 1 more field. That field shapes the model, so the record is marked disputed.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Volume (µL) | `Q61` · V | 1 | µL | 1e-09 | m3 | µl | exact (1) | Baas_2024_table_5:row9:col1, Baas_2024_table_5:row10:col1 |
| kd (d−1) | `Q331` · KD | 7.6 | d−1 |  |  | 1/d | exact (1) | Baas_2024_table_5:row9:col2, Baas_2024_table_5:row10:col2 |
| bv (1/(µg/bee.d−1)) | `Q900` · equation variable | 23 |  | 23 |  |  | llm (0.6) | Baas_2024_table_5:row9:col4, Baas_2024_table_5:row10:col4 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table representations disagree for 'Volume (µL)'; source reconciliation required
- table representations disagree for 'kd (d−1)'; source reconciliation required
- table representations disagree for 'm∞ (µg/bee)'; source reconciliation required
- table representations disagree for 'bv (1/(µg/bee.d−1))'; source reconciliation required
- table representations disagree for 'NRMSE (%)'; source reconciliation required
- unit_dimension_mismatch: 'kd (d−1)' → Q331 (unit '1 / [time]' vs ontology '[mass] / [length] ** 3') — route to review
- dropped unlinked row (NIL): 'm∞ (µg/bee)' — extend the ontology if this is a real PK parameter (source ['Baas_2024_table_5:row9:col3', 'Baas_2024_table_5:row10:col3'])
- dropped unlinked row (NIL): 'NRMSE (%)' — extend the ontology if this is a real PK parameter (source ['Baas_2024_table_5:row9:col5', 'Baas_2024_table_5:row10:col5'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Dimethoate
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- population split: 'm. rotundata' subgroup of Baas_2024 (paper reports 5 populations: a. mellifera, b. terrestris, test 1, b. terrestris, test 2, m. rotundata, o. bicornis)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- transposed table Baas_2024_table_5: logical view retains original source coordinates
- table tab_3: representations disagree; selected evidence retained, not merged
- LLM selected parameter table(s) 5

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.714 (5/7 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[bv (1/(ug/bee.d-1))]` | 23 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.primary_analyte` | Dimethoate | unknown | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 2 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q331 | fail | [mass] / [length] ** 3 | d−1 (1 / [time]) | ['Baas_2024_table_5:row9:col2', 'Baas_2024_table_5:row10:col2'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Baas_2024_table_5:row9:col1', 'Baas_2024_table_5:row10:col1'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q61 | fail | volume within physiological range | 1e-06 L | ['Baas_2024_table_5:row9:col1', 'Baas_2024_table_5:row10:col1'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdimethoate%5D%20Dimethoate_Baas2024_m_rotundata&amp;body=Drug%3A%20dimethoate%0ARecord%3A%20Dimethoate_Baas2024_m_rotundata%0APaper%3A%20Baas_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_dimethoate%2FDimethoate_Baas2024_m_rotundata%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 07:06 UTC</sub>
