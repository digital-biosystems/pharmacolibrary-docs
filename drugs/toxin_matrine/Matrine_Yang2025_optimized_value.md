<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Matrine&quot;,&quot;href&quot;:&quot;drugs/toxin_matrine/&quot;},{&quot;label&quot;:&quot;Yang_2025 \u00b7 optimized_value&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Matrine_Chen2023_omt_cpt_11_ka&quot;,&quot;label&quot;:&quot;Chen_2023_omt_cpt_11_ka&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_matrine/Matrine_Chen2023_omt_cpt_11_ka.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Matrine_Wang2026_route_of_administration_i_v&quot;,&quot;label&quot;:&quot;Wang_2026_route_of_administration_i_v&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_matrine/Matrine_Wang2026_route_of_administration_i_v.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Matrine_Wen2026_reference&quot;,&quot;label&quot;:&quot;Wen_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_matrine/Matrine_Wen2026_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Matrine_Chen2023_mt_cpt_11_ka&quot;,&quot;label&quot;:&quot;Chen_2023_mt_cpt_11_ka&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_matrine/Matrine_Chen2023_mt_cpt_11_ka.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Matrine_Chen2023_mt_ka&quot;,&quot;label&quot;:&quot;Chen_2023_mt_ka&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_matrine/Matrine_Chen2023_mt_ka.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Matrine — `Matrine_Yang2025_optimized_value`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (pig), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">pig</span>

> Q, V and Vnorm have no unit; parameter(s) whose unit cannot belong to their code left out: 'Cardiac output' 4.944 h*kg ≠ Q54; 'Renal clearance' 0.2805897 h*kg ≠ Q26.

<div class="pk-model-meta" hidden drug="Matrine" model-id="Matrine_Yang2025_optimized_value" status="needs_review" stale="false" population="pig intestinal lumen" measured-compound="Matrine" parameterization="mechanistic" topology="1C"></div>

## Citation
Yang B, Jia Y, Wang F, Lv X, Ma S, Tan Y et al. The kinetic behavior of matrine in pig intestinal lumen after oral administration and its physiologically based pharmacokinetic modeling. Frontiers in veterinary science 12:1620161 (2025).
  ·  DOI: [10.3389/fvets.2025.1620161](https://doi.org/10.3389/fvets.2025.1620161)

## Population and dosing

**Population:** pig intestinal lumen · condition experimental oral administration · age group adult · n = 37.

**Dosing:** 2800, 3500, 4900 mg, oral, multiple, every 24 h.

> **Species: pig.** This record comes from an animal study (pig), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** mechanistic.  
**Parameters:** 8 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="equation_variable_matrine q_matrine v_matrine vnorm_matrine kel_matrine kabs_matrine fab_matrine kp_matrine kexcr_matrine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Hematocrit | equation variable | 0.333 | – |
| Blood flow of liver (% of Qcar) | Q | 0.3 | – |
| Volume of intestinal content (% of BW) | V | 0.0136733 | – |
| Volume of liver (% of BW) | Vnorm | 0.0294 | – |
| Rate of gastric emptying | kel | 0.8544925 | 1/h |
| Absorption rate constant | kabs | 0.8555538 | 1/h |
| Bioavailability | Fab | 0.7925891 | - |
| Liver-to-blood partition coefficient | Kp | 2.936615 | – |
| Fecal excretion rate constant | kexcr | 0.007358172 | 1/h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_matrine/Matrine_Yang2025_optimized_value/Matrine_Yang2025_optimized_value_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.647). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (pig), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">pig</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Q, V and Vnorm have no unit; parameter(s) whose unit cannot belong to their code left out: 'Cardiac output' 4.944 h*kg ≠ Q54; 'Renal clearance' 0.2805897 h*kg ≠ Q26.**

Without a unit the value cannot be converted, so the model cannot use it. A reported unit could not be converted (Q, V, Vnorm and Fab), so that value has no SI equivalent. Extracted — matrine: Q 0.3 –, V 0.0137 –, Vnorm 0.0294 –, kel 0.854 1/h, kabs 0.856 1/h, Fab 0.793 -, Kp 2.94 –, kexcr 0.00736 1/h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of absorption rate constant: this record has 0.8555538, the second reading none; it also differs on 5 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Hematocrit | `Q900` · equation variable | 0.333 | – | 0.333 |  | - | llm (0.6) | tab5:row2:col4 |
| Blood flow of liver (% of Qcar) | `Q30` · Q | 0.3 | – |  |  | - | llm_corrected (0.6) | tab5:row3:col4 |
| Volume of intestinal content (% of BW) | `Q61` · V | 0.0136733 | – |  |  | - | llm_confirmed (0.6) | tab5:row5:col4 |
| Volume of liver (% of BW) | `Q352` · Vnorm | 0.0294 | – |  |  | - | llm_corrected (0.6) | tab5:row6:col4 |
| Rate of gastric emptying | `Q47` · kel | 0.8544925 | 1/h | 0.0002374 | 1/s | 1/h | toxin_unit_relink (0.85) | tab5:row9:col4 |
| Absorption rate constant | `Q49` · kabs | 0.8555538 | 1/h | 0.0002377 | 1/s | 1/h | exact (1) | tab5:row10:col4 |
| Bioavailability | `Q40` · Fab | 0.7925891 | - |  |  |  | exact (1) | tab5:row11:col4 |
| Liver-to-blood partition coefficient | `Q410` · Kp | 2.936615 | – |  |  | - | llm_confirmed (0.6) | tab5:row12:col4 |
| Fecal excretion rate constant | `Q50` · kexcr | 0.007358172 | 1/h | 2.044e-06 | 1/s | 1/h | llm_corrected (0.6) | tab5:row14:col4 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'Cardiac output' → Q54 (unit '[time] * [mass]' vs ontology '[length] ** 3 / [time]') — route to review
- 'Cardiac output' left out of the parameters: its unit 'h*kg' cannot be Q54 (Qb) — see dimension_conflicts
- unit_dimension_unknown: '–' (equation variable)
- unit_dimension_unknown: '–' (Q)
- dropped unlinked row (NIL): 'Blood flow of other organs (% of Qcar)' — extend the ontology if this is a real PK parameter (source ['tab5:row4:col4'])
- unit_dimension_unknown: '–' (V)
- unit_dimension_unknown: '–' (Vnorm)
- dropped duplicate Q61 ('Volume of blood (% of BW)', value '0.06') — already have one for this compound
- dropped duplicate Q61 ('Volume of other organs (% of BW)', value '0.8969267') — already have one for this compound
- relinked 'Rate of gastric emptying' Q100 → Q47: a rate constant in '1/h' (the unit decides, not the label)
- unit_dimension_unknown: '–' (Kp)
- dropped duplicate Q410 ('Other organs-to-blood partition coefficient', value '11.33514') — already have one for this compound
- dropped duplicate Q50 ('Biliary excretion rate constant', value '0.05834594') — already have one for this compound
- dropped unlinked row (NIL): 'Plasma protein binding' — extend the ontology if this is a real PK parameter (source ['tab5:row16:col4'])
- unit_dimension_mismatch: 'Renal clearance' → Q26 (unit '[time] * [mass]' vs ontology '[length] ** 3 / [time]') — route to review
- 'Renal clearance' left out of the parameters: its unit 'h*kg' cannot be Q26 (CLR) — see dimension_conflicts
- implicit units: 'Volume of intestinal content (% of BW)' — the LLM proposed '%', whose dimension does not fit Q61; left unset
- implicit units: 'Volume of liver (% of BW)' — the LLM proposed '%', whose dimension does not fit Q352; left unset
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Matrine
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- population split: 'optimized value' subgroup of Yang_2025 (paper reports 2 populations: optimized value, starting value)
- skipped review gap-fill of CL: primary's parameterization (rate-constant / ka-only) does not use it
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- table tab5: unbound_uncertainty
- LLM selected parameter table(s) 5

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.647 (11/17 fields) | 6 |

<details><summary>6 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[absorption rate constant]` | 0.8555538 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[blood flow of liver].parameter_id` | Q30 | Q369 | mismatch |
| `gpt-oss-120b` | `parameters[blood flow of other organs]` |  | 0.7 | only_one_extracted |
| `gpt-oss-120b` | `parameters[hematocrit]` | 0.333 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[rate of gastric emptying].parameter_id` | Q47 | Q49 | mismatch |
| `gpt-oss-120b` | `parameters[volume of liver]` | 0.0294 |  | only_one_extracted |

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
| C5_dimension_Q47 | pass | 1 / [time] |  | ['tab5:row9:col4'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['tab5:row10:col4'] |
| C5_dimension_Q50 | pass | 1 / [time] |  | ['tab5:row14:col4'] |
| C5_unit_missing_Q30 | fail | [length] ** 3 / [time] | – | ['tab5:row3:col4'] |
| C5_unit_missing_Q352 | fail | [length] ** 3 | – | ['tab5:row6:col4'] |
| C5_unit_missing_Q61 | fail | [length] ** 3 | – | ['tab5:row5:col4'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmatrine%5D%20Matrine_Yang2025_optimized_value&amp;body=Drug%3A%20matrine%0ARecord%3A%20Matrine_Yang2025_optimized_value%0APaper%3A%20Yang_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_matrine%2FMatrine_Yang2025_optimized_value%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-07 22:11 UTC</sub>
