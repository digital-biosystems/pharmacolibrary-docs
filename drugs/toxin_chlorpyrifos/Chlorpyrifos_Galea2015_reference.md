<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Chlorpyrifos&quot;,&quot;href&quot;:&quot;drugs/toxin_chlorpyrifos/&quot;},{&quot;label&quot;:&quot;Galea_2015 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Chlorpyrifos_Smith2010_reference&quot;,&quot;label&quot;:&quot;Smith_2010_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_chlorpyrifos/Chlorpyrifos_Smith2010_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Chlorpyrifos — `Chlorpyrifos_Galea2015_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The record was rejected because it contains no kinetic parameters like clearance or half-life, and the volume of distribution unit was unconvertible.

<div class="pk-model-meta" hidden drug="Chlorpyrifos" model-id="Chlorpyrifos_Galea2015_reference" status="rejected" stale="false" population="residents living within 100 m of fields where pesticides were sprayed" measured-compound="Chlorpyrifos metabolite" parameterization="mechanistic" topology="1C"></div>

## Citation
Galea KS, MacCalman L, Jones K, Cocker J, Teedon P, Cherrie JW et al. Comparison of residents' pesticide exposure with predictions obtained using the UK regulatory exposure assessment approach. Regulatory toxicology and pharmacology : RTP 73(2):634–643 (2015).
  ·  DOI: [10.1016/j.yrtph.2015.09.012](https://doi.org/10.1016/j.yrtph.2015.09.012)

## Population and dosing

**Population:** residents living within 100 m of fields where pesticides were sprayed · condition bystander exposure · age group mixed · n = 149.

**Dosed compound ≠ measured compound:** dosed Chlorpyrifos, measured Chlorpyrifos metabolite.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 2 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="mw_chlorpyrifos vnorm_chlorpyrifos"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Molecular weight of | MW | 284.18 | TK |
| Volume Distribution L/kg | Vnorm | 3e8 | L/kg |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_chlorpyrifos/Chlorpyrifos_Galea2015_reference/Chlorpyrifos_Galea2015_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.429). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The record was rejected because it contains no kinetic parameters like clearance or half-life, and the volume of distribution unit was unconvertible.**

The paper is an exposure study lacking fitted pharmacokinetic values for rate constants, volumes, or clearances. The recorded volume of distribution of 3e8 L/kg for chlorpyrifos uses a unit that could not be converted to SI, leaving the parameter undefined for modeling. Additionally, the second reader identified discrepancies in the molecular weight and volume values compared to this record. Extracted — chlorpyrifos: MW 284 TK, Vnorm 3e+08 L/kg.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which molecule was measured: this record has Chlorpyrifos metabolite, the second reading TCPy (3; it also differs on 3 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Molecular weight of | `Q374` · MW | 284.18 | TK |  |  | tk | llm_confirmed (0.6) | tab_2:row5:col3, tab_2:row5:col4, tab_2:row5:col5, tab_2:row5:col6, tab_2:row5:col7 |
| Volume Distribution L/kg | `Q352` · Vnorm | 3e8 | L/kg | 2.1e+07 | m3 | l/kg | llm_corrected (0.6) | tab_2:row12:col3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'penconazole' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- table representations disagree for 'Molecular weight of'; source reconciliation required
- column 'captan' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'chlorpyrifos' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'cypermethrin' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'chlormequat' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- table representations disagree for 'M M Molecular weight of'; source reconciliation required
- table representations disagree for 'Stochiometric Ratio'; source reconciliation required
- table representations disagree for 'Volume Distribution L/kg'; source reconciliation required
- table representations disagree for 'Limit of detection'; source reconciliation required
- unit_dimension_unknown: 'TK' (MW)
- dropped duplicate Q374 ('M M Molecular weight of', value '314.2') — already have one for this compound
- dropped unlinked row (NIL): 'Stochiometric Ratio' — extend the ontology if this is a real PK parameter (source ['tab_2:row11:col3', 'tab_2:row11:col4', 'tab_2:row11:col5', 'tab_2:row11:col6', 'tab_2:row11:col7'])
- dropped unlinked row (NIL): 'Limit of detection' — extend the ontology if this is a real PK parameter (source ['tab_2:row15:col3', 'tab_2:row15:col4', 'tab_2:row15:col5', 'tab_2:row15:col6', 'tab_2:row15:col7'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Chlorpyrifos metabolite
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- molar mass: no plausible PubChem entry for 'Chlorpyrifos metabolite' ('no full name in the paper') — left in mass units
- molar mass: none found for 'Chlorpyrifos metabolite' — its concentrations stay mass-only
- review gap-fill skipped: this record measures 'Chlorpyrifos metabolite', not chlorpyrifos — the review values are the parent's

**Extraction notes:**
- table tab_2: ragged_grid
- table tab_2: unparsed_numeric_cell
- table tab_2: representations disagree; selected evidence retained, not merged
- LLM selected parameter table(s) 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.429 (3/7 fields) | 4 |

<details><summary>4 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[molecular weight of].value` | 284.18 | 350.6 | mismatch |
| `gpt-oss-120b` | `parameters[volume distribution].parameter_id` | Q352 | Q61 | mismatch |
| `gpt-oss-120b` | `parameters[volume distribution].value` | 3e8 | 300000.0 | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | Chlorpyrifos metabolite | TCPy (3 | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 2 |  |
| C0b_disposition_core | fail |  |  |  |
| C5_dimension_Q352 | pass | [length] ** 3 |  | ['tab_2:row12:col3'] |
| C5_unit_missing_Q374 | fail | [mass] / [substance] | TK | ['tab_2:row5:col3', 'tab_2:row5:col4', 'tab_2:row5:col5', 'tab_2:row5:col6', 'tab_2:row5:col7'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bchlorpyrifos%5D%20Chlorpyrifos_Galea2015_reference&amp;body=Drug%3A%20chlorpyrifos%0ARecord%3A%20Chlorpyrifos_Galea2015_reference%0APaper%3A%20Galea_2015%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_chlorpyrifos%2FChlorpyrifos_Galea2015_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 04:20 UTC</sub>
