<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Brimonidine&quot;,&quot;href&quot;:&quot;drugs/toxin_brimonidine/&quot;},{&quot;label&quot;:&quot;Shinno_2019 \u00b7 vitreous_body&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Brimonidine_Acheampong1995_reference&quot;,&quot;label&quot;:&quot;Acheampong_1995_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_brimonidine/Brimonidine_Acheampong1995_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Brimonidine_Hoffmann2004_reference&quot;,&quot;label&quot;:&quot;Hoffmann_2004_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_brimonidine/Brimonidine_Hoffmann2004_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Brimonidine_Xiang2023_reference&quot;,&quot;label&quot;:&quot;Xiang_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_brimonidine/Brimonidine_Xiang2023_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Brimonidine_Tanihara2023_brimonidine&quot;,&quot;label&quot;:&quot;Tanihara_2023_brimonidine&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_brimonidine/Brimonidine_Tanihara2023_brimonidine.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Brimonidine_Tanihara2023_ripasudil&quot;,&quot;label&quot;:&quot;Tanihara_2023_ripasudil&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_brimonidine/Brimonidine_Tanihara2023_ripasudil.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Brimonidine_Tanihara2023_ripasudil_brimonidine_fixed_dose_co&quot;,&quot;label&quot;:&quot;Tanihara_2023_ripasudil_brimonidine_fixed_dose_combination&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_brimonidine/Brimonidine_Tanihara2023_ripasudil_brimonidine_fixed_dose_co.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Brimonidine — `Brimonidine_Shinno2019_vitreous_body`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rabbit), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rabbit</span>

> Brimonidine parameters Cmax and AUC in rabbits carry inconsistent units, and mass fraction ng/g cannot be converted to standard volume-based measures.

<div class="pk-model-meta" hidden drug="Brimonidine" model-id="Brimonidine_Shinno2019_vitreous_body" status="rejected" stale="false" population="pigmented rabbits" measured-compound="brimonidine" parameterization="mechanistic" topology="retention"></div>

## Citation
Shinno K, Kurokawa K, Kozai S, Kawamura A, Inada K, Tokushige H. Effect of Solution pH on Distribution of Ophthalmically Administered Brimonidine in Posterior Ocular Tissues in Pigmented Rabbits. Ophthalmology and therapy 8(2):271–277 (2019).
  ·  DOI: [10.1007/s40123-019-0180-z](https://doi.org/10.1007/s40123-019-0180-z)

## Population and dosing

**Population:** pigmented rabbits · condition healthy · n = 5.

**Dosed compound ≠ measured compound:** dosed brimonidine tartrate, measured brimonidine.

> **Species: rabbit.** This record comes from an animal study (rabbit), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** retention function; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 5 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="tmax_brimonidine cmax_brimonidine t1_2z_brimonidine auc_brimonidine v_brimonidine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Tmax (h) | tmax | 0.67 | h |
| Cmax (ng/g) | Cmax | 1.42 | ng/g |
| T1/2 (h) | t1/2z | 90.2 | h |
| AUC0–360 (ng h/g) | AUC | 28.7 | ng h/g |
| volume of distribution | V | 10.0 | L |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_brimonidine/Brimonidine_Shinno2019_vitreous_body/Brimonidine_Shinno2019_vitreous_body_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rabbit), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rabbit</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Brimonidine parameters Cmax and AUC in rabbits carry inconsistent units, and mass fraction ng/g cannot be converted to standard volume-based measures.**

The record lists Cmax as 1.42 ng/g and AUC as 28.7 ng h/g, implying tissue concentration, yet the volume of distribution is fixed at 10.0 L. These unit dimensions are incompatible for a standard volume-of-distribution calculation. Furthermore, the mass fraction unit (ng/g) could not be converted to a standard concentration unit, leaving the parameters without usable numeric values. Extracted — brimonidine: tmax 0.67 h, Cmax 1.42 ng/g, t1/2z 90.2 h, AUC 28.7 ng h/g, V 10 L.

<sub>reviewed by qwen3.8-flash-next</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Tmax (h) | `Q56` · tmax | 0.67 | h | 2412 | s | h | exact (1) | Tab1:row3:col1 |
| Cmax (ng/g) | `Q32` · Cmax | 1.42 | ng/g |  |  | ng/g | exact (1) | Tab1:row3:col2 |
| T1/2 (h) | `Q57` · t1/2z | 90.2 | h | 3.247e+05 | s | h | half_life_rule (0.95) | Tab1:row3:col3 |
| AUC0–360 (ng h/g) | `Q88` · AUC | 28.7 | ng h/g |  |  | (h·ng)/g | llm_confirmed (0.6) | Tab1:row3:col4 |
| volume of distribution | `Q61` · V | 10.0 | L | 0.01 | m3 | L | review_gapfill (0.7) | So_2021:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'Cmax (ng/g)' → Q32 (unit 'dimensionless' vs ontology '[mass] / [length] ** 3') — route to review
- unit_dimension_mismatch: 'AUC0–360 (ng h/g)' → Q88 (unit '[time]' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- dropped value-less row: 'Tmax'
- dropped value-less row: 'Cmax'
- dropped value-less row: 'T1/2'
- dropped value-less row: 'AUC0–360'
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=brimonidine
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- status held at "Needs review" — not promoted
- population split: 'vitreous body' subgroup of Shinno_2019 (paper reports 3 populations: anterior retina/choroid, posterior retina/choroid, vitreous body)
- gap-filled Q61 (V) from So_2021's review values (primary lacked it)
- skipped review gap-fill of V2: primary is RETENTION (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is RETENTION (peripheral family needs ≥2C)

**Extraction notes:**
- table Tab1: ambiguous_numeric_format
- transposed table Tab1: logical view retains original source coordinates
- LLM selected parameter table(s) 1

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q32 | fail | [mass] / [length] ** 3 | ng/g (dimensionless) | ['Tab1:row3:col2'] |
| C5_dimension_Q56 | pass | [time] |  | ['Tab1:row3:col1'] |
| C5_dimension_Q57 | pass | [time] |  | ['Tab1:row3:col3'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['So_2021:review'] |
| C5_dimension_Q88 | fail | [mass] * [time] / [length] ** 3 | ng h/g ([time]) | ['Tab1:row3:col4'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q61 | pass | volume within physiological range | 10 L | ['So_2021:review'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbrimonidine%5D%20Brimonidine_Shinno2019_vitreous_body&amp;body=Drug%3A%20brimonidine%0ARecord%3A%20Brimonidine_Shinno2019_vitreous_body%0APaper%3A%20Shinno_2019%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_brimonidine%2FBrimonidine_Shinno2019_vitreous_body%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-13 09:04 UTC</sub>
