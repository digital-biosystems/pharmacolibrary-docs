<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;alpha-Tocopherol acetate&quot;,&quot;href&quot;:&quot;drugs/drug_alpha_tocopherol_acetate/&quot;},{&quot;label&quot;:&quot;Toutain_1992 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# alpha-Tocopherol acetate — `AlphaTocopherolAcetate_Toutain1992_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (sheep), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">sheep</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="alpha-Tocopherol acetate" model-id="AlphaTocopherolAcetate_Toutain1992_reference" status="rejected" stale="false" population="sheep" measured-compound="alpha-tocopherol" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Toutain PL, Laurentie MP, Hidiroglou N, Hidiroglou M. Vitamin E kinetics after intraperitoneal administration of DL-alpha-tocopherol and DL-alpha-tocopherol acetate in sheep. Annales de recherches veterinaires. Annals of veterinary research 23(2):117–130 (1992).

## Population and dosing

**Population:** sheep · condition healthy · age group adult.

**Dosing:** 7000 mg, intraperitoneal, single.

**Dosed compound ≠ measured compound:** dosed DL-alpha-tocopherol acetate, measured alpha-tocopherol.

> **Species: sheep.** This record comes from an animal study (sheep), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kabs_alpha_tocopherol mrt_alpha_tocopherol tmax_alpha_tocopherol equation_variable_alpha_tocopherol kel_alpha_tocopherol cmax_alpha_tocopherol fab_alpha_tocopherol"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Ka (h-1) | kabs | 0.1679 | h-1 |
| MRT (0-inf) (h) | MRT | 211.9 | h |
| Tmax (h) | tmax | 21.5 | h |
| Bo (µg/ml) | equation variable | 3.47 | µg/ml |
| K10 (h-1) | kel | 0.00922 | h-1 |
| Cmax (µg/ml) | Cmax | 4.11 | µg/ml |
| F(%) | Fab | 79.10 | % |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_alpha_tocopherol_acetate/AlphaTocopherolAcetate_Toutain1992_reference/AlphaTocopherolAcetate_Toutain1992_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.5). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (sheep), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">sheep</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has DL-alpha-tocopherol acetate, the second reading alpha_tocopherol_acetate; it also differs on 5 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Ka (h-1) | `Q49` · kabs | 0.1679 | h-1 | 4.664e-05 | 1/s | 1/h | exact (1) | Toutain_1992_table_2:row2:col6 |
| MRT (0-inf) (h) | `Q53` · MRT | 211.9 | h | 7.628e+05 | s | h | space_fold (0.95) | Toutain_1992_table_2:row6:col6 |
| Tmax (h) | `Q56` · tmax | 21.5 | h | 7.74e+04 | s | h | exact (1) | Toutain_1992_table_2:row8:col6 |
| Bo (µg/ml) | `Q900` · equation variable | 3.47 | µg/ml |  |  | µg/ml | llm (0.6) | Toutain_1992_table_3:row0:col6 |
| K10 (h-1) | `Q47` · kel | 0.00922 | h-1 | 2.561e-06 | 1/s | 1/h | exact (1) | Toutain_1992_table_3:row5:col6 |
| Cmax (µg/ml) | `Q32` · Cmax | 4.11 | µg/ml | 0.00411 | kg/m3 | µg/ml | exact (1) | Toutain_1992_table_3:row7:col6 |
| F(%) | `Q40` · Fab | 79.10 | % |  |  |  | exact (1) | Toutain_1992_table_4:row1:col1, Toutain_1992_table_4:row1:col2, Toutain_1992_table_4:row1:col3, Toutain_1992_table_4:row1:col4 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- 'Ka (h-1)': column 'mean ± sd' names a statistic — its '0.121' is not the estimate (kept '0.1679')
- 'Tmax (h)': column 'mean ± sd' names a statistic — its '25.3' is not the estimate (kept '21.5')
- 'F(%)': column 'mean ± sd' names a statistic — its '107.2' is not the estimate (kept '79.10')
- '50% absorption time (h)': column 'mean ± sd' names a statistic — its '38.13' is not the estimate (kept '60')
- '90% absorption time (h)': column 'mean ± sd' names a statistic — its '151.2' is not the estimate (kept '183')
- dropped unlinked row (NIL): 'Base (µg/ml)' — extend the ontology if this is a real PK parameter (source ['Toutain_1992_table_3:row2:col6'])
- dropped unlinked row (NIL): 'Time of maximum input rate (h)' — extend the ontology if this is a real PK parameter (source ['Toutain_1992_table_4:row4:col1', 'Toutain_1992_table_4:row4:col2', 'Toutain_1992_table_4:row4:col3', 'Toutain_1992_table_4:row4:col4'])
- dropped unlinked row (NIL): '50% absorption time (h)' — extend the ontology if this is a real PK parameter (source ['Toutain_1992_table_4:row5:col1', 'Toutain_1992_table_4:row5:col2', 'Toutain_1992_table_4:row5:col3', 'Toutain_1992_table_4:row5:col4'])
- dropped unlinked row (NIL): '90% absorption time (h)' — extend the ontology if this is a real PK parameter (source ['Toutain_1992_table_4:row7:col1', 'Toutain_1992_table_4:row7:col2', 'Toutain_1992_table_4:row7:col3', 'Toutain_1992_table_4:row7:col4'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=alpha-tocopherol
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: none — only the metabolite is modelled — no parent compartment
- status held at "Needs review" — not promoted
- base model from table(s) without population columns (Toutain_1992:other_prose, Toutain_1992_table_2, Toutain_1992_table_3, Toutain_1992_table_4); populations sheep (no) 1, sheep (no) 2, sheep (no) 3, sheep (no) 4 kept as separate records
- row roles (LLM): model_class=compartmental; 18/18 row label(s) assigned, 15 linked by role; re-tagged parent→alpha-tocopherol ×6

**Extraction notes:**
- no TEI final-model table id; trying text-pointer table recovery (table iv is not among the extracted tables)
- LLM selected parameter table(s) 1, 2, 3, 4
- table Toutain_1992_table_1: unparsed_numeric_cell
- table Toutain_1992_table_2: unknown_column_role
- table Toutain_1992_table_2: unparsed_numeric_cell
- table Toutain_1992_table_3: unknown_column_role
- table Toutain_1992_table_3: unparsed_numeric_cell
- table Toutain_1992_table_4: unparsed_numeric_cell

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.5 (6/12 fields) | 6 |

<details><summary>6 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.bioavailability.theta` | 79.10 |  | only_one_extracted |
| `gpt-oss-120b` | `model.links` | [['dl-alpha-tocopherol acetate', 'alpha-tocopherol', 'hydrolysis']] | [['alpha_tocopherol_acetate', 'alpha_tocopherol', 'hydrolysis']] | mismatch |
| `gpt-oss-120b` | `parameters[bo]` | 3.47 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[f]` | 79.10 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | DL-alpha-tocopherol acetate | alpha_tocopherol_acetate | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | alpha-tocopherol | alpha_tocopherol | mismatch |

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
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Toutain_1992_table_3:row7:col6'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Toutain_1992_table_3:row5:col6'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Toutain_1992_table_2:row2:col6'] |
| C5_dimension_Q53 | pass | [time] |  | ['Toutain_1992_table_2:row6:col6'] |
| C5_dimension_Q56 | pass | [time] |  | ['Toutain_1992_table_2:row8:col6'] |
| C8_topology | fail | ontology-linked transfer parameter on every edge | ['none'] |  |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Balpha_tocopherol_acetate%5D%20AlphaTocopherolAcetate_Toutain1992_reference&amp;body=Drug%3A%20alpha_tocopherol_acetate%0ARecord%3A%20AlphaTocopherolAcetate_Toutain1992_reference%0APaper%3A%20Toutain_1992%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_alpha_tocopherol_acetate%2FAlphaTocopherolAcetate_Toutain1992_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-12 00:57 UTC</sub>
