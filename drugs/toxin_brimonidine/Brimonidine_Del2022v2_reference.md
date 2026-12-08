<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Brimonidine&quot;,&quot;href&quot;:&quot;drugs/toxin_brimonidine/&quot;},{&quot;label&quot;:&quot;Del_2022_2 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Brimonidine_Acheampong1995_reference&quot;,&quot;label&quot;:&quot;Acheampong_1995_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_brimonidine/Brimonidine_Acheampong1995_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Brimonidine_Hoffmann2004_reference&quot;,&quot;label&quot;:&quot;Hoffmann_2004_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_brimonidine/Brimonidine_Hoffmann2004_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Brimonidine_Xiang2023_reference&quot;,&quot;label&quot;:&quot;Xiang_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_brimonidine/Brimonidine_Xiang2023_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Brimonidine_Tanihara2023_brimonidine&quot;,&quot;label&quot;:&quot;Tanihara_2023_brimonidine&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_brimonidine/Brimonidine_Tanihara2023_brimonidine.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Brimonidine_Tanihara2023_ripasudil&quot;,&quot;label&quot;:&quot;Tanihara_2023_ripasudil&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_brimonidine/Brimonidine_Tanihara2023_ripasudil.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Brimonidine_Tanihara2023_ripasudil_brimonidine_fixed_dose_co&quot;,&quot;label&quot;:&quot;Tanihara_2023_ripasudil_brimonidine_fixed_dose_combination&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_brimonidine/Brimonidine_Tanihara2023_ripasudil_brimonidine_fixed_dose_co.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Brimonidine — `Brimonidine_Del2022v2_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rabbit), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rabbit</span>

> The model contains metabolites from Acetaminophen, Cefuroxime, and Sunitinib which are unreachable from the Brimonidine dose, alongside clearance and volume values in microliters indicating a scale error.

<div class="pk-model-meta" hidden drug="Brimonidine" model-id="Brimonidine_Del2022v2_reference" status="rejected" stale="false" population="New Zealand White rabbits" measured-compound="Brimonidine" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Del Amo EM, Hammid A, Tausch M, Toropainen E, Sadeghi A, Valtari A et al. Ocular metabolism and distribution of drugs in the rabbit eye: Quantitative assessment after intracameral and intravitreal administrations. International journal of pharmaceutics 613:121361 (2022).
  ·  DOI: [10.1016/j.ijpharm.2021.121361](https://doi.org/10.1016/j.ijpharm.2021.121361)

## Population and dosing

**Population:** New Zealand White rabbits · condition healthy · age group adult · n = 12.

**Dosing:** 30, 150 nmol, other, single.

> **Species: rabbit.** This record comes from an animal study (rabbit), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 3 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="v1_acetaminophen cl_acetaminophen vh_acetaminophen"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Vc (μL) | V1 | 911 | μL |
| CLc (μL/min) | CL | 14.7 | μL/min |
| Vv (mL) | VH | 2.29 | mL |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_brimonidine/Brimonidine_Del2022v2_reference/Brimonidine_Del2022v2_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rabbit), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rabbit</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model contains metabolites from Acetaminophen, Cefuroxime, and Sunitinib which are unreachable from the Brimonidine dose, alongside clearance and volume values in microliters indicating a scale error.**

Although the primary drug is Brimonidine, the record lists metabolites derived from Acetaminophen, Cefuroxime axetil, and Sunitinib, creating orphan compartments with no path from the administered Brimonidine dose. Furthermore, the central volume and clearance for Acetaminophen are reported as 911 μL and 14.7 μL/min respectively, magnitudes that are physiologically implausible for a whole-body model and indicative of a unit conversion failure. Extracted — Acetaminophen: V1 911 μL, CL 14.7 μL/min, VH 2.29 mL.

<sub>reviewed by qwen3.8-flash-next</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Vc (μL) | `Q63` · V1 | 911 | μL | 9.11e-07 | m3 | µl | exact (1) | Del_2022_2_table_3:row1:col2 |
| CLc (μL/min) | `Q22` · CL | 14.7 | μL/min | 2.45e-10 | m3/s | µl/min | central_subscript (0.9) | Del_2022_2_table_3:row2:col2 |
| Vv (mL) | `Q368` · VH | 2.29 | mL | 2.29e-06 | m3 | ml | llm (0.6) | Del_2022_2_table_3:row4:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped duplicate Q22 ('CLv (mL/h)', value '0.843') — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Brimonidine
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model (site hepatic: 'the record carries a hepatic compartment parameter (Q368)')
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=noncompartmental; 4/4 row label(s) assigned, 10 linked by role; re-tagged parent→Acetaminophen ×10
- molar mass: none of 1 PubChem candidate(s) is 'Acetaminophen sulfate' (LLM) — left in mass units
- molar mass: none of 1 PubChem candidate(s) is 'Cefuroxime' (LLM) — left in mass units
- molar mass: none of 1 PubChem candidate(s) is 'N-desethyl sunitinib' (LLM) — left in mass units
- molar mass: none found for 'Acetaminophen sulfate' — its concentrations stay mass-only
- molar mass: none found for 'Cefuroxime' — its concentrations stay mass-only
- molar mass: none found for 'N-desethyl sunitinib' — its concentrations stay mass-only
- skipped review gap-fill of V2: primary is GENERAL_LINEAR (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is GENERAL_LINEAR (peripheral family needs ≥2C)

**Extraction notes:**
- table tab_0: unknown_column_role
- table tab_0: unparsed_numeric_cell
- final table tab_0: no supported point estimates; targeted recovery unresolved
- table Del_2022_2_table_2: unparsed_numeric_cell
- companion parameter table 2 transcribed (90 record(s))
- companion parameter table 3 transcribed (10 record(s))
- LLM selected parameter table(s) 1, 2, 3

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 3 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Del_2022_2_table_3:row2:col2'] |
| C5_dimension_Q368 | pass | [length] ** 3 |  | ['Del_2022_2_table_3:row4:col2'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Del_2022_2_table_3:row1:col2'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 14.7 | ['Del_2022_2_table_3:row2:col2'] |
| C8_topology | fail | ontology-linked transfer parameter on every edge | ['none', 'none', 'none', 'none'] |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.000882 L/h | ['Del_2022_2_table_3:row2:col2'] |
| C9_phys_window_Q63 | fail | volume within physiological range | 0.000911 L | ['Del_2022_2_table_3:row1:col2'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbrimonidine%5D%20Brimonidine_Del2022v2_reference&amp;body=Drug%3A%20brimonidine%0ARecord%3A%20Brimonidine_Del2022v2_reference%0APaper%3A%20Del_2022_2%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_brimonidine%2FBrimonidine_Del2022v2_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-13 09:04 UTC</sub>
