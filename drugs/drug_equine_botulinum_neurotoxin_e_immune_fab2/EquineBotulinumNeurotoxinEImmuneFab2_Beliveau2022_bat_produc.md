<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Equine Botulinum Neurotoxin E Immune FAB2&quot;,&quot;href&quot;:&quot;drugs/drug_equine_botulinum_neurotoxin_e_immune_fab2/&quot;},{&quot;label&quot;:&quot;Beliveau_2022 \u00b7 bat_product_neurotoxin&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Equine Botulinum Neurotoxin E Immune FAB2 — `EquineBotulinumNeurotoxinEImmuneFab2_Beliveau2022_bat_produc`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Equine Botulinum Neurotoxin E Immune FAB2" model-id="EquineBotulinumNeurotoxinEImmuneFab2_Beliveau2022_bat_produc" status="rejected" stale="false" population="guinea pigs, nonhuman primates, and humans" measured-compound="botulism antitoxin heptavalent (BAT) serotype E antitoxin" parameterization="mechanistic" topology="1C"></div>

## Citation
Beliveau M, Anderson D, Barker D, Kodihalli S, Simard E, Hall C et al. Exposure-Response Modeling and Simulation to Support Human Dosing of Botulism Antitoxin Heptavalent Product. Clinical pharmacology and therapeutics 112(1):171–180 (2022).
  ·  DOI: [10.1002/cpt.2620](https://doi.org/10.1002/cpt.2620)

## Population and dosing

**Population:** guinea pigs, nonhuman primates, and humans · condition botulism · age group mixed.

**Dosed compound ≠ measured compound:** dosed botulism antitoxin heptavalent (BAT), measured botulism antitoxin heptavalent (BAT) serotype E antitoxin.

> **Species: human + animal.** The paper reports both human and animal data; check which group this record describes before reading it as human pharmacology (read from the LLM relevance screen, p(non-human) 0.50).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2_botulism_antitoxin_heptavalent_bat t1_2_botulism_antitoxin_heptavalent_bat_2 t1_2_botulism_antitoxin_heptavalent_bat_3 auc_ext_botulism_antitoxin_heptavalent_bat cl_botulism_antitoxin_heptavalent_bat_serotype_e_antitoxin v_botulism_antitoxin_heptavalent_bat_serotype_e_antitoxin"></div>

| label | parameter | value | unit |
|---|---|---|---|
| t 1/2α (h) | t1/2α | 0.907 | h |
| t 1/2β (h) | t1/2β | 4.5 | h |
| t 1/2γ (h) | t1/2γ | 20.0 | h |
| %AUCγ | AUC%ext | 8.73 |  |
| Mean systemic clearance | CL | 4.44 | mL/h/kg |
| volume of distribution at steady‐state (Vss, the sum of Vc, Vp, and Vdt) of BAT product | V | 4.44 | mL/kg |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_equine_botulinum_neurotoxin_e_immune_fab2/EquineBotulinumNeurotoxinEImmuneFab2_Beliveau2022_bat_produc/EquineBotulinumNeurotoxinEImmuneFab2_Beliveau2022_bat_produc_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.2). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has botulism antitoxin heptavalent (BAT), the second reading unknown; it also differs on 11 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| t 1/2α (h) | `Q59` · t1/2α | 0.907 | h | 3265 | s | h | half_life_rule (0.95) | cpt2620-tbl-0001:row2:col1 |
| t 1/2β (h) | `Q60` · t1/2β | 4.5 | h | 1.62e+04 | s | h | half_life_rule (0.95) | cpt2620-tbl-0001:row2:col2 |
| t 1/2γ (h) | `Q89` · t1/2γ | 20.0 | h | 7.2e+04 | s | h | half_life_rule (0.95) | cpt2620-tbl-0001:row2:col3 |
| %AUCγ | `Q84` · AUC%ext | 8.73 |  | 8.73 |  |  | llm_corrected (0.6) | cpt2620-tbl-0001:row2:col4 |
| Mean systemic clearance | `Q22` · CL | 4.44 | mL/h/kg | 8.633e-08 | m3/s | L/h | boundary (0.8) | Beliveau_2022:results_prose |
| volume of distribution at steady‐state (Vss, the sum of Vc, Vp, and Vdt) of BAT product | `Q61` · V | 4.44 | mL/kg | 0.0003108 | m3 | L | boundary (0.8) | Beliveau_2022:results_prose |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- salvaged Q22 ('Mean systemic clearance'=4.44) from results prose — parameter table was unreadable
- salvaged Q61 ('volume of distribution at steady‐state (Vss, the sum of Vc, Vp, and Vdt) of BAT product'=4.44) from results prose — parameter table was unreadable
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=botulism antitoxin heptavalent (BAT) serotype E antitoxin
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- structure disagreement: deterministic 1C vs LLM 3C — review compartment count
- status held at "Needs review" — not promoted
- population split: 'bat product + neurotoxin' subgroup of Beliveau_2022 (paper reports 2 populations: bat product, bat product + neurotoxin)
- molar mass: no plausible PubChem entry for 'botulism antitoxin heptavalent (BAT) serotype E antitoxin' ('botulism antitoxin heptavalent (BAT) serotype E antitoxin') — left in mass units
- molar mass: none found for 'equine_botulinum_neurotoxin_e_immune_fab2' — its concentrations stay mass-only
- molar mass: none found for 'botulism antitoxin heptavalent (BAT) serotype E antitoxin' — its concentrations stay mass-only

**Extraction notes:**
- transposed table cpt2620-tbl-0001: logical view retains original source coordinates
- LLM selected parameter table(s) 1

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.2 (3/15 fields) | 12 |

<details><summary>12 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.bioavailability.theta` |  | 18.54 | only_one_extracted |
| `gpt-oss-120b` | `model.links` | [] | [['bat serotype a', 'botulinum neurotoxin serotype a', 'interconversion'], ['bat serotype b', 'botulinum neurotoxin serotype b', 'interconversion'], ['bat serotype c', 'botulinum neurotoxin serotype c', 'interconversion'], ['bat serotype d', 'botulinum neurotoxin serotype d', 'interconversion'], ['bat serotype e', 'botulinum neurotoxin serotype e', 'interconversion'], ['bat serotype f', 'botulinum neurotoxin serotype f', 'interconversion'], ['bat serotype g', 'botulinum neurotoxin serotype g', 'interconversion']] | mismatch |
| `gpt-oss-120b` | `parameters[%aucγ]` | 8.73 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[a]` |  | 0.137 | only_one_extracted |
| `gpt-oss-120b` | `parameters[bat product auc (u*hour/ml) / predicted]` |  | 0.064 | only_one_extracted |
| `gpt-oss-120b` | `parameters[e]` |  | 5.25 | only_one_extracted |
| `gpt-oss-120b` | `parameters[f]` |  | 18.54 | only_one_extracted |
| `gpt-oss-120b` | `parameters[t 1/2α].value` | 0.907 | 0.227 | mismatch |
| `gpt-oss-120b` | `parameters[t 1/2β].value` | 4.5 | 1.6 | mismatch |
| `gpt-oss-120b` | `parameters[t 1/2γ].value` | 20.0 | 6.00 | mismatch |
| `gpt-oss-120b` | `screen.dose_compound` | botulism antitoxin heptavalent (BAT) | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | botulism antitoxin heptavalent (BAT) serotype E antitoxin | unknown | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q59 | pass | [time] |  | ['cpt2620-tbl-0001:row2:col1'] |
| C5_dimension_Q60 | pass | [time] |  | ['cpt2620-tbl-0001:row2:col2'] |
| C5_dimension_Q89 | pass | [time] |  | ['cpt2620-tbl-0001:row2:col3'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 4.44 | ['Beliveau_2022:results_prose'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.311 L/h | ['Beliveau_2022:results_prose'] |
| C9_phys_window_Q61 | fail | volume within physiological range | 0.311 L | ['Beliveau_2022:results_prose'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bequine_botulinum_neurotoxin_e_immune_fab2%5D%20EquineBotulinumNeurotoxinEImmuneFab2_Beliveau2022_bat_produc&amp;body=Drug%3A%20equine_botulinum_neurotoxin_e_immune_fab2%0ARecord%3A%20EquineBotulinumNeurotoxinEImmuneFab2_Beliveau2022_bat_produc%0APaper%3A%20Beliveau_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_equine_botulinum_neurotoxin_e_immune_fab2%2FEquineBotulinumNeurotoxinEImmuneFab2_Beliveau2022_bat_produc%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-14 21:38 UTC</sub>
