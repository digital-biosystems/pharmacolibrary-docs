<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Ropivacaine&quot;,&quot;href&quot;:&quot;drugs/toxin_ropivacaine/&quot;},{&quot;label&quot;:&quot;Aarons_2011 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Ropivacaine_Butiulca2024v2_reference&quot;,&quot;label&quot;:&quot;Butiulca_2024_2_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_ropivacaine/Ropivacaine_Butiulca2024v2_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Ropivacaine_Lu2022_reference&quot;,&quot;label&quot;:&quot;Lu_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_ropivacaine/Ropivacaine_Lu2022_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Ropivacaine_Butiulca2024_reference&quot;,&quot;label&quot;:&quot;Butiulca_2024_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_ropivacaine/Ropivacaine_Butiulca2024_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Ropivacaine_Matsota2024_reference&quot;,&quot;label&quot;:&quot;Matsota_2024_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_ropivacaine/Ropivacaine_Matsota2024_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Ropivacaine_Tang2026_3_oh_ropivacaine&quot;,&quot;label&quot;:&quot;Tang_2026_3_oh_ropivacaine&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_ropivacaine/Ropivacaine_Tang2026_3_oh_ropivacaine.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Ropivacaine_Tang2026_ropivacaine&quot;,&quot;label&quot;:&quot;Tang_2026_ropivacaine&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_ropivacaine/Ropivacaine_Tang2026_ropivacaine.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Ropivacaine — `Ropivacaine_Aarons2011_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> Ropivacaine volume of distribution is 16.0 mL, physiologically implausible, likely a unit or extraction error.

<div class="pk-model-meta" hidden drug="Ropivacaine" model-id="Ropivacaine_Aarons2011_reference" status="rejected" stale="false" population="neonates, infants, and children" measured-compound="Ropivacaine" parameterization="mechanistic" topology="parent_metabolite"></div>

## Citation
Aarons L, Sadler B, Pitsiu M, Sjövall J, Henriksson J, Molnár V. Population pharmacokinetic analysis of ropivacaine and its metabolite 2',6'-pipecoloxylidide from pooled data in neonates, infants, and children. British journal of anaesthesia 107(3):409-424 (2011).
  ·  DOI: [10.1093/bja/aer154](https://doi.org/10.1093/bja/aer154)

## Population and dosing

**Population:** neonates, infants, and children · condition paediatric anaesthesia · age group mixed · n = 192.

## Model

**Structure:** parent + metabolite; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 8 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="clu_ropivacaine cl_2_6_pipecoloxylidide_ppx t1_2z_ropivacaine t1_2z_2_6_pipecoloxylidide_ppx t1_2z_ropivacaine_2 v_ropivacaine kabs_ropivacaine tlag_ropivacaine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| clearance of unbound ropivacaine | CLu | 41 | L/h |
| clearance of unbound PPX | CL | 89 | L/h |
| Ropivacaine half-life | t1/2z | 13 | h |
| PPX half-life | t1/2z | 19 | h |
| half-life | t1/2z | 9.5 | h |
| ED95 volumes | V | 16.0 | mL |
| ka (h-1) 0.25% ropivacaine | kabs | 32.0 | h-1 |
| ALAG2 (h) | tlag | 0.49 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_ropivacaine/Ropivacaine_Aarons2011_reference/Ropivacaine_Aarons2011_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Ropivacaine volume of distribution is 16.0 mL, physiologically implausible, likely a unit or extraction error.**

The record lists a volume of distribution for ropivacaine as 16.0 mL, which is orders of magnitude too low for a systemic drug and falls outside the physiological window. This specific value triggered the rejection due to implausible magnitude. Additionally, the model was built solely from abstract summary statistics rather than fitted parameters, which limits the reliability of the extracted values. Extracted — ropivacaine: CLu 41 L/h, t1/2z 13 h, t1/2z 9.5 h, V 16 mL, kabs 32 h-1, tlag 0.49 h; 2',6'-pipecoloxylidide (PPX): CL 89 L/h, t1/2z 19 h.

<sub>reviewed by qwen3.8-flash-next</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| clearance of unbound ropivacaine | `Q24` · CLu | 41 | L/h | 1.139e-05 | m3/s | L/h | llm_corrected (0.6) | Aarons_2011:abstract |
| clearance of unbound PPX | `Q22` · CL | 89 | L/h | 2.472e-05 | m3/s | L/h | exact (1) | Aarons_2011:abstract |
| Ropivacaine half-life | `Q57` · t1/2z | 13 | h | 4.68e+04 | s | h | llm (0.6) | Aarons_2011:abstract, Aarons_2011:abstract |
| PPX half-life | `Q57` · t1/2z | 19 | h | 6.84e+04 | s | h | llm (0.6) | Aarons_2011:abstract, Aarons_2011:abstract, Aarons_2011:abstract |
| half-life | `Q57` · t1/2z | 9.5 | h | 3.42e+04 | s | h | half_life_rule (0.95) | Aarons_2011:abstract |
| ED95 volumes | `Q61` · V | 16.0 | mL | 1.6e-05 | m3 | L | review_gapfill (0.7) | Bang_2016:review |
| ka (h-1) 0.25% ropivacaine | `Q49` · kabs | 32.0 | h-1 | 0.008889 | 1/s | 1/h | review_gapfill (0.7) | Ling_2025:review |
| ALAG2 (h) | `Q83` · tlag | 0.49 | h | 1764 | s | h | review_gapfill (0.7) | Ling_2025:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'Corresponding factors for continuous epidural infusion' — extend the ontology if this is a real PK parameter (source ['Aarons_2011:abstract', 'Aarons_2011:abstract'])
- implicit units: 'clearance of unbound ropivacaine' → L/h (from the popPK convention: 'The paper provides no unit. For clearance parameters in population pharmacokinetics, L/h is the standard unit, and the m')
- implicit units: 'clearance of unbound PPX' → L/h (from the popPK convention: 'The paper provides no unit. For clearance parameters in population pharmacokinetics, L/h is the standard unit, and the m')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Ropivacaine
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- toxin: half-life printed only as a range — the value is the range's midpoint; route to review
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=noncompartmental; 6/6 row label(s) assigned, 2 linked by role; re-tagged Ropivacaine→parent ×3, Ropivacaine→2',6'-pipecoloxylidide (PPX) ×4
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- gap-filled Q61 (V) from Bang_2016's review values (primary lacked it)
- skipped review gap-fill of V2: primary is PARENT_METABOLITE (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is PARENT_METABOLITE (peripheral family needs ≥2C)
- gap-filled Q49 (kabs) from Ling_2025's review values (primary lacked it)
- gap-filled Q83 (tlag) from Ling_2025's review values (primary lacked it)

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Aarons_2011_metadata.yaml (10 record(s)); values are summary statistics, not a fitted model
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review
- 1 value(s) printed only as a range — midpoint taken, record routed to review

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 5 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Aarons_2011:abstract'] |
| C5_dimension_Q24 | pass | [length] ** 3 / [time] |  | ['Aarons_2011:abstract'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Ling_2025:review'] |
| C5_dimension_Q57 | pass | [time] |  | ['Aarons_2011:abstract', 'Aarons_2011:abstract'] |
| C5_dimension_Q57 | pass | [time] |  | ['Aarons_2011:abstract', 'Aarons_2011:abstract', 'Aarons_2011:abstract'] |
| C5_dimension_Q57 | pass | [time] |  | ['Aarons_2011:abstract'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Bang_2016:review'] |
| C5_dimension_Q83 | pass | [time] |  | ['Ling_2025:review'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 41 | ['Aarons_2011:abstract'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 89 L/h | ['Aarons_2011:abstract'] |
| C9_phys_window_Q24 | pass | clearance within physiological range | 41 L/h | ['Aarons_2011:abstract'] |
| C9_phys_window_Q61 | fail | volume within physiological range | 0.016 L | ['Bang_2016:review'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bropivacaine%5D%20Ropivacaine_Aarons2011_reference&amp;body=Drug%3A%20ropivacaine%0ARecord%3A%20Ropivacaine_Aarons2011_reference%0APaper%3A%20Aarons_2011%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_ropivacaine%2FRopivacaine_Aarons2011_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-13 15:39 UTC</sub>
