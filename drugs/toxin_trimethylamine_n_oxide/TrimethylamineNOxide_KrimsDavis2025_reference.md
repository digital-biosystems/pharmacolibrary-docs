<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Uremic toxins&quot;,&quot;href&quot;:&quot;toxins/UREM.md&quot;},{&quot;label&quot;:&quot;Trimethylamine N-oxide&quot;,&quot;href&quot;:&quot;drugs/toxin_trimethylamine_n_oxide/&quot;},{&quot;label&quot;:&quot;Krims-Davis_2025 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;TrimethylamineNOxide_Nnane2001_reference&quot;,&quot;label&quot;:&quot;Nnane_2001_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_trimethylamine_n_oxide/TrimethylamineNOxide_Nnane2001_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Trimethylamine N-oxide — `TrimethylamineNOxide_KrimsDavis2025_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The intercompartmental clearance for TMAO was recorded as -29 L/h, a negative value that is physiologically implausible.

<div class="pk-model-meta" hidden drug="Trimethylamine N-oxide" model-id="TrimethylamineNOxide_KrimsDavis2025_reference" status="rejected" stale="false" population="healthy volunteers" measured-compound="TMAO" parameterization="mechanistic" topology="1C"></div>

## Citation
Krims-Davis K, Ozola M, Razzivina V, Gukalova B, Konrade I, Dambrova M et al. Low Bioavailability and High TMAO Production: Novel Insights Into Acetylcarnitine and Carnitine Metabolism. Molecular nutrition & food research 69(24):e70316 (2025).
  ·  DOI: [10.1002/mnfr.70316](https://doi.org/10.1002/mnfr.70316)

## Population and dosing

**Population:** healthy volunteers · condition healthy · age group adult · n = 40.

**Dosing:** 500, 1500 mg, oral, single.

**Dosed compound ≠ measured compound:** dosed carnitine or acetylcarnitine, measured TMAO.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 2 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_tmao q_tmao"></div>

| label | parameter | value | unit |
|---|---|---|---|
| increase in clearance | CL | 5 | fold |
| carnitine, Q1 | Q | -29 | L/h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_trimethylamine_n_oxide/TrimethylamineNOxide_KrimsDavis2025_reference/TrimethylamineNOxide_KrimsDavis2025_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.429). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The intercompartmental clearance for TMAO was recorded as -29 L/h, a negative value that is physiologically implausible.**

The parameter representing intercompartmental clearance between the central and peripheral compartments has a value of -29 L/h. Negative clearance is biologically impossible, indicating an error in the reported value or its sign. Additionally, the unit for clearance could not be converted to standard SI units. Extracted — trimethylamine n oxide: CL 5 fold, Q -29 L/h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has carnitine or acetylcarnitine, the second reading none; it also differs on 3 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| increase in clearance | `Q22` · CL | 5 | fold |  |  | fold | boundary (0.8) | Krims-Davis_2025:prose |
| carnitine, Q1 | `Q30` · Q | -29 | L/h | -8.056e-06 | m3/s | L/h | boundary (0.8) | Krims-Davis_2025:prose |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'Carnitine high' — extend the ontology if this is a real PK parameter (source ['Krims-Davis_2025_table_1:row0:col2'])
- dropped unlinked row (NIL): 'Carnitine low' — extend the ontology if this is a real PK parameter (source ['Krims-Davis_2025_table_1:row1:col2'])
- dropped unlinked row (NIL): 'Acetylcarnitine high' — extend the ontology if this is a real PK parameter (source ['Krims-Davis_2025_table_1:row2:col2'])
- dropped unlinked row (NIL): 'Acetylcarnitine low' — extend the ontology if this is a real PK parameter (source ['Krims-Davis_2025_table_1:row3:col2'])
- dropped unlinked row (NIL): 'Carnitine repeated' — extend the ontology if this is a real PK parameter (source ['Krims-Davis_2025_table_1:row4:col2'])
- table mostly unlinked (5/5 table-cell rows NIL) — likely the wrong table was located, not 0 genuinely-missing ontology parameter(s); "Needs review" instead of building a model from the residual linked cell(s)
- salvaged Q22 ('increase in clearance'=5) from results prose — parameter table was unreadable
- salvaged Q30 ('carnitine, Q1'=-29) from results prose — parameter table was unreadable
- implicit units: 'carnitine, Q1' → L/h (from the popPK convention: "Q1 is an intercompartmental clearance. The paper explicitly states 'renal clearance increased to 1.33 L/h' and 'baseline")
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=TMAO
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- toxin: 2 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- template fit: none — other model — not a compartmental parent–metabolite model
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- status held at "Needs review" — not promoted
- row roles: 3 per-group rows of carnitine other but 0 reference group(s) — kept as printed
- row roles: 2 per-group rows of acetylcarnitine other but 0 reference group(s) — kept as printed
- row roles (LLM): model_class=other; 5/5 row label(s) assigned, 0 linked by role; re-tagged parent→carnitine ×3, parent→acetylcarnitine ×2
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- table Krims-Davis_2025_table_1: unbound_uncertainty
- table Krims-Davis_2025_table_1: no_point_estimates
- toxin: the located table(s) gave no kinetic value — 38 record(s) read from the paper's prose

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.429 (3/7 fields) | 4 |

<details><summary>4 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[carnitine q1 voltage]` |  | -29 | only_one_extracted |
| `gpt-oss-120b` | `parameters[carnitine, q1]` | -29 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | carnitine or acetylcarnitine |  | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | TMAO |  | mismatch |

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
| C2_base_sign_Q30 | fail |  | -29 |  |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Krims-Davis_2025:prose'] |
| C5_unit_missing_Q22 | fail | [length] ** 3 / [time] | fold | ['Krims-Davis_2025:prose'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 5 | ['Krims-Davis_2025:prose'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btrimethylamine_n_oxide%5D%20TrimethylamineNOxide_KrimsDavis2025_reference&amp;body=Drug%3A%20trimethylamine_n_oxide%0ARecord%3A%20TrimethylamineNOxide_KrimsDavis2025_reference%0APaper%3A%20Krims-Davis_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_trimethylamine_n_oxide%2FTrimethylamineNOxide_KrimsDavis2025_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-08 21:53 UTC</sub>
