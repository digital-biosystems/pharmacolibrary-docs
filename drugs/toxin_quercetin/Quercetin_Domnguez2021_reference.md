<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Quercetin&quot;,&quot;href&quot;:&quot;drugs/toxin_quercetin/&quot;},{&quot;label&quot;:&quot;Dom\u00ednguez_2021 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Quercetin_Shen2024_qt_ncs_gl&quot;,&quot;label&quot;:&quot;Shen_2024_qt_ncs_gl&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_quercetin/Quercetin_Shen2024_qt_ncs_gl.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Quercetin_Shen2024_qt_ncs_p188&quot;,&quot;label&quot;:&quot;Shen_2024_qt_ncs_p188&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_quercetin/Quercetin_Shen2024_qt_ncs_p188.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Quercetin — `Quercetin_Domnguez2021_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> C8 unreachable/orphan compartment or unlinked metabolite.

<div class="pk-model-meta" hidden drug="Quercetin" model-id="Quercetin_Domnguez2021_reference" status="rejected" stale="false" population="Wistar rats" measured-compound="quercetin (representing conjugates Q3OG" parameterization="mechanistic" topology="2C"></div>

## Citation
Domínguez Moré GP, Cardona MI, Sepúlveda PM, Echeverry SM, Oliveira Simões CM, Aragón DM. Matrix Effects of the Hydroethanolic Extract of Calyces of &lt;i&gt;Physalis peruviana&lt;/i&gt; L. on Rutin Pharmacokinetics in Wistar Rats Using Population Modeling. Pharmaceutics 13(4):535 (2021).
  ·  DOI: [10.3390/pharmaceutics13040535](https://doi.org/10.3390/pharmaceutics13040535)

## Population and dosing

**Population:** Wistar rats · condition healthy · age group adult.

**Dosed compound ≠ measured compound:** dosed rutin (pure) and hydroethanolic extract of Physalis peruviana calyces containing rutin, measured quercetin (representing conjugates Q3OG.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 2-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 9 extracted, plus 2 covariate effects.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kabs_quercetin_representing_conjugates_q3og equation_variable_quercetin_representing_conjugates_q3og fab_quercetin_representing_conjugates_q3og tlag_quercetin_representing_conjugates_q3og v_quercetin_representing_conjugates_q3og v2_quercetin_representing_conjugates_q3og kel_quercetin_representing_conjugates_q3og k12_quercetin_representing_conjugates_q3og k21_quercetin_representing_conjugates_q3og a1_quercetin_representing_conjugates_q3og theta_v_gext_quercetin_representing_conjugates_q3og theta_kel_gext_quercetin_representing_conjugates_q3og"></div>

| label | parameter | value | unit | IIV |
|---|---|---|---|---|
| ka1_pop (h−1) | kabs | 0.104 | h−1 |  |
| βka1D750 | equation variable | 3.15 |  |  |
| F1_pop | Fab | 0.565 |  | 0.214 (None% RSE) |
| Tlag2_pop (h) | tlag | 3.91 | h |  |
| Vpop (L/kg) | V | 0.0646 | L/kg | 0.306 (None% RSE) |
| βVD75 | V2 | 0.251 |  |  |
| kpop (h−1) | kel | 1.47 | h−1 | 0.147 (None% RSE) |
| k12_pop (h−1) | k12 | 2.6 | h−1 |  |
| k21_pop (h−1) | k21 | 13.6 | h−1 |  |
| a | A1 | 38.9 |  |  |
| theta_v_gext | theta_v_gext | 0.478 |  |  |
| theta_kel_gext | theta_kel_gext | 0.395 |  |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_quercetin/Quercetin_Domnguez2021_reference/Quercetin_Domnguez2021_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.55). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C8 unreachable/orphan compartment or unlinked metabolite.**

Extracted — quercetin: kabs 0.104 h−1, Fab 0.565, tlag 3.91 h, V 0.0646 L/kg, V2 0.251, kel 1.47 h−1, k12 2.6 h−1, k21 13.6 h−1, … (+1).

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has rutin (pure) and hydroethanolic extract of Physalis peruviana calyces containing rutin, the second reading rutin; it also differs on 8 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|
| ka1_pop (h−1) | `Q49` · kabs | 0.104 | h−1 | 2.889e-05 | 1/s | 1/h | llm (0.6) | pharmaceutics-13-00535-t005:row3:col1 |  |
| βka1D750 | `Q900` · equation variable | 3.15 |  | 3.15 |  |  | llm (0.6) | pharmaceutics-13-00535-t005:row6:col1 |  |
| F1_pop | `Q40` · Fab | 0.565 |  | 0.565 |  |  | llm (0.6) | pharmaceutics-13-00535-t005:row9:col1 | 0.214 (None% RSE) |
| Tlag2_pop (h) | `Q83` · tlag | 3.91 | h | 1.408e+04 | s | h | llm (0.6) | pharmaceutics-13-00535-t005:row10:col1 |  |
| Vpop (L/kg) | `Q61` · V | 0.0646 | L/kg | 0.004522 | m3 | l/kg | llm (0.6) | pharmaceutics-13-00535-t005:row15:col1, Domínguez_2021_table_4:row2:col1 | 0.306 (None% RSE) |
| βVD75 | `Q64` · V2 | 0.251 |  |  |  |  | llm (0.6) | pharmaceutics-13-00535-t005:row16:col1 |  |
| kpop (h−1) | `Q47` · kel | 1.47 | h−1 | 0.0004083 | 1/s | 1/h | llm (0.6) | pharmaceutics-13-00535-t005:row20:col1, Domínguez_2021_table_4:row4:col1 | 0.147 (None% RSE) |
| k12_pop (h−1) | `Q301` · k12 | 2.6 | h−1 | 0.0007222 | 1/s | 1/h | llm (0.6) | pharmaceutics-13-00535-t005:row25:col1, Domínguez_2021_table_4:row6:col1 |  |
| k21_pop (h−1) | `Q302` · k21 | 13.6 | h−1 | 0.003778 | 1/s | 1/h | llm (0.6) | pharmaceutics-13-00535-t005:row26:col1, Domínguez_2021_table_4:row7:col1 |  |
| a | `Q415` · A1 | 38.9 |  | 38.9 |  |  | llm (0.6) | pharmaceutics-13-00535-t005:row33:col1, Domínguez_2021_table_4:row14:col1 |  |
| theta_v_gext | `Q900` · theta_v_gext | 0.478 |  |  |  |  |  | Domínguez_2021_table_4:row3:col1 |  |
| theta_kel_gext | `Q900` · theta_kel_gext | 0.395 |  |  |  |  |  | Domínguez_2021_table_4:row5:col1 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped duplicate Q49 ('βka1D75', value '0.281') — already have one for this compound
- dropped duplicate Q49 ('βka1D500', value '1.94') — already have one for this compound
- dropped duplicate Q49 ('βka1D1000', value '3.77') — already have one for this compound
- dropped duplicate Q49 ('ka2_pop (h−1)', value '0.411') — already have one for this compound
- dropped duplicate Q83 ('βTlag2D75', value '-0.0177') — already have one for this compound
- dropped duplicate Q83 ('βTlag2D500', value '0.149') — already have one for this compound
- dropped duplicate Q83 ('βTlag2D750', value '-0.695') — already have one for this compound
- dropped duplicate Q83 ('βTlag2D1000', value '-1.17') — already have one for this compound
- dropped 'βVD500' → Q61 = -0.645: a volume of -0.645 is not a parameter value (source ['pharmaceutics-13-00535-t005:row17:col1'])
- dropped duplicate Q64 ('βVD750', value '0.245') — already have one for this compound
- dropped duplicate Q64 ('βVD1000', value '1.09') — already have one for this compound
- dropped 'βkD75' → Q47 = -0.225: a rate of -0.225 is not a parameter value (source ['pharmaceutics-13-00535-t005:row21:col1'])
- dropped 'βkD500' → Q47 = -1.3: a rate of -1.3 is not a parameter value (source ['pharmaceutics-13-00535-t005:row22:col1'])
- dropped 'βkD750' → Q47 = -2.13: a rate of -2.13 is not a parameter value (source ['pharmaceutics-13-00535-t005:row23:col1'])
- dropped 'βkD1000' → Q47 = -3.57: a rate of -3.57 is not a parameter value (source ['pharmaceutics-13-00535-t005:row24:col1'])
- dropped unlinked row (NIL): 'b' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-13-00535-t005:row34:col1', 'Domínguez_2021_table_4:row15:col1'])
- 'βVGEXT' is a β covariate effect on V, not Q900 (llm link set aside)
- covariate level 'βVGEXT' → Q900:theta_v_gext = 0.478 (linear_fractional on Q61)
- 'βkGEXT' is a β covariate effect on k, not Q84 (llm link set aside)
- covariate level 'βkGEXT' → Q900:theta_kel_gext = 0.395 (linear_fractional on Q47)
- dropped 'k V' → Q61 = -0.701: a volume of -0.701 is not a parameter value (source ['Domínguez_2021_table_4:row12:col1'])
- dropped value-less row: 'β'
- dropped value-less row: 'D75'
- dropped value-less row: 'D500'
- dropped value-less row: 'D750'
- dropped value-less row: 'D1000'
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=quercetin (representing conjugates Q3OG
- toxin: 4 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- template fit: none — 3 metabolites — the templates hold two
- row roles (LLM): model_class=compartmental; 0/39 row label(s) assigned, 0 linked by role
- molar mass: LLM call failed (JSONDecodeError) — metabolites left in mass units
- molar mass: none found for 'quercetin-3-O-glucuronide (Q3OG)' — its concentrations stay mass-only
- molar mass: none found for 'quercetin-3-O-sulfate (Q3OS)' — its concentrations stay mass-only
- molar mass: none found for 'quercetin (representing conjugates Q3OG' — its concentrations stay mass-only
- skipped review gap-fill of CL: primary's parameterization (rate-constant / ka-only) does not use it
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- table pharmaceutics-13-00535-t005: unbound_uncertainty
- table Domínguez_2021_table_4: unbound_uncertainty
- companion parameter table 4 transcribed (33 record(s))
- LLM selected parameter table(s) 4, 5

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.55 (11/20 fields) | 9 |

<details><summary>9 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.parameterization` | mechanistic | apparent | mismatch |
| `gpt-oss-120b` | `parameters[a]` | 38.9 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vpop].covariate_forms` | ['linear_fractional'] | [] | mismatch |
| `gpt-oss-120b` | `parameters[vpop].parameter_id` | Q61 | Q376 | mismatch |
| `gpt-oss-120b` | `parameters[βka1d750]` | 3.15 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[βkd500]` |  | -1.3 | only_one_extracted |
| `gpt-oss-120b` | `parameters[βvd75]` | 0.251 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | rutin (pure) and hydroethanolic extract of Physalis peruviana calyces containing rutin | rutin | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | quercetin (representing conjugates Q3OG | quercetin | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 9 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C2_reference | pass |  |  |  |
| C5_dimension_Q301 | pass | 1 / [time] |  | ['pharmaceutics-13-00535-t005:row25:col1', 'Domínguez_2021_table_4:row6:col1'] |
| C5_dimension_Q302 | pass | 1 / [time] |  | ['pharmaceutics-13-00535-t005:row26:col1', 'Domínguez_2021_table_4:row7:col1'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['pharmaceutics-13-00535-t005:row20:col1', 'Domínguez_2021_table_4:row4:col1'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['pharmaceutics-13-00535-t005:row3:col1'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['pharmaceutics-13-00535-t005:row15:col1', 'Domínguez_2021_table_4:row2:col1'] |
| C5_dimension_Q83 | pass | [time] |  | ['pharmaceutics-13-00535-t005:row10:col1'] |
| C5_unit_missing_Q64 | fail | [length] ** 3 |  | ['pharmaceutics-13-00535-t005:row16:col1'] |
| C8_topology | fail |  |  |  |
| C9_phys_window_Q61 | pass | volume within physiological range | 4.52 L | ['pharmaceutics-13-00535-t005:row15:col1', 'Domínguez_2021_table_4:row2:col1'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bquercetin%5D%20Quercetin_Domnguez2021_reference&amp;body=Drug%3A%20quercetin%0ARecord%3A%20Quercetin_Domnguez2021_reference%0APaper%3A%20Dom%C3%ADnguez_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_quercetin%2FQuercetin_Domnguez2021_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 03:48 UTC</sub>
