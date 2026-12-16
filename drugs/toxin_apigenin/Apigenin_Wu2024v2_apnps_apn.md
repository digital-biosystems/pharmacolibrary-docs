<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Apigenin&quot;,&quot;href&quot;:&quot;drugs/toxin_apigenin/&quot;},{&quot;label&quot;:&quot;Wu_2024_2 \u00b7 apnps_apn&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Apigenin_Dai2026_reference&quot;,&quot;label&quot;:&quot;Dai_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_apigenin/Apigenin_Dai2026_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Apigenin_Wu2024v2_apnps_lut_metabolite&quot;,&quot;label&quot;:&quot;Wu_2024_2_apnps_lut_metabolite&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_apigenin/Apigenin_Wu2024v2_apnps_lut_metabolite.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Apigenin_Wu2024v2_lutps&quot;,&quot;label&quot;:&quot;Wu_2024_2_lutps&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_apigenin/Apigenin_Wu2024v2_lutps.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Apigenin — `Apigenin_Wu2024v2_apnps_apn`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q32 unit nM ([substance] / [length] ** 3) vs [mass] / [length] ** 3; Q19 unit nM·h ([substance] * [time] / [length] ** 3) vs [mass] * [time] / [length] ** 3; c2 negative clearance/volume in a covariate scenario or base (implausible — base value or shift is wrong).

<div class="pk-model-meta" hidden drug="Apigenin" model-id="Apigenin_Wu2024v2_apnps_apn" status="rejected" stale="false" population="rats" measured-compound="Apigenin" parameterization="mechanistic" topology="retention"></div>

## Citation
Wu S, Wang ST, Chen GY, Hsu C, Chen YH, Tsai HY et al. Monophosphate Derivatives of Luteolin and Apigenin as Efficient Precursors with Improved Oral Bioavailability in Rats. Antioxidants (Basel, Switzerland) 13(12) (2024).
  ·  DOI: [10.3390/antiox13121530](https://doi.org/10.3390/antiox13121530)

## Population and dosing

**Population:** rats.

**Dosed compound ≠ measured compound:** dosed Apigenin, apigenin 7-O-glucoside, and apigenin phosphate derivatives, measured Apigenin.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** retention function; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 5 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_apigenin auct_apigenin t1_2z_apigenin cl_apigenin v_apigenin"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Cmax (nM) | Cmax | 43.30 | nM |
| AUC0–t (nM·h) | AUCt | 84.09 | nM·h |
| Lut7P T1/2 | t1/2z | 17.2 | min |
| Total clearance (ml/min/kg) | CL | 0.566 | ml/min/kg |
| VD | V | -0.58 | L/Kg |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_apigenin/Apigenin_Wu2024v2_apnps_apn/Apigenin_Wu2024v2_apnps_apn_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q32 unit nM ([substance] / [length] ** 3) vs [mass] / [length] ** 3; Q19 unit nM·h ([substance] * [time] / [length] ** 3) vs [mass] * [time] / [length] ** 3; c2 negative clearance/volume in a covariate scenario or base (implausible — base value or shift is wrong).**

A reported unit could not be converted (Cmax and AUCt), so that value has no SI equivalent. Extracted — apigenin: Cmax 43.3 nM, AUCt 84.1 nM·h, t1/2z 17.2 min, CL 0.566 ml/min/kg, V -0.58 L/Kg.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Cmax (nM) | `Q32` · Cmax | 43.30 | nM |  |  | nM/l | exact (1) | antioxidants-13-01530-t003:row3:col6, antioxidants-13-01530-t003:row6:col6, antioxidants-13-01530-t003:row9:col6 |
| AUC0–t (nM·h) | `Q19` · AUCt | 84.09 | nM·h |  |  | nM/(h·l) | exact (1) | antioxidants-13-01530-t003:row4:col6, antioxidants-13-01530-t003:row7:col6, antioxidants-13-01530-t003:row10:col6 |
| Lut7P T1/2 | `Q57` · t1/2z | 17.2 | min | 1032 | s | h | boundary (0.8) | Wu_2024_2:other_prose |
| Total clearance (ml/min/kg) | `Q22` · CL | 0.566 | ml/min/kg | 6.603e-07 | m3/s | L/h | review_gapfill (0.7) | Akash_2023:review |
| VD | `Q61` · V | -0.58 | L/Kg | -0.0406 | m3 | L | review_gapfill (0.7) | Bitew_2021:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'apnps / apn' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- table representations disagree for 'aglyconic form'; source reconciliation required
- table representations disagree for 'Cmax (nM)'; source reconciliation required
- table representations disagree for 'AUC0–t (nM·h)'; source reconciliation required
- table representations disagree for 'conjugates'; source reconciliation required
- table representations disagree for 'overall'; source reconciliation required
- dropped unlinked row (NIL): 'aglyconic form' — extend the ontology if this is a real PK parameter (source ['antioxidants-13-01530-t003:row2:col6'])
- unit_dimension_mismatch: 'Cmax (nM)' → Q32 (unit '[substance] / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- unit_dimension_mismatch: 'AUC0–t (nM·h)' → Q19 (unit '[substance] * [time] / [length] ** 3' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- dropped unlinked row (NIL): 'conjugates' — extend the ontology if this is a real PK parameter (source ['antioxidants-13-01530-t003:row5:col6'])
- dropped unlinked row (NIL): 'overall' — extend the ontology if this is a real PK parameter (source ['antioxidants-13-01530-t003:row8:col6'])
- salvaged Q57 ('Lut7P T1/2'=17.2) from results prose — parameter table was unreadable
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Apigenin
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- toxin: 5 screen link(s) set aside — the record holds only half-lives / rate constants, a retention function
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- population split: 'apnps / apn' subgroup of Wu_2024_2 (paper reports 8 populations: apn, apn / lut (metabolite), apn7g / apn, apn7g / lut (metabolite), apnps / apn, apnps / lut (metabolite), lut7g, lutps)
- row roles (LLM): model_class=noncompartmental; 6/6 row label(s) assigned, 0 linked by role; re-tagged parent→Luteolin ×9, parent→Luteolin conjugates ×9
- molar mass: no plausible PubChem entry for 'Apigenin conjugates' ('Apigenin conjugates') — left in mass units
- molar mass: no plausible PubChem entry for 'Luteolin conjugates' ('Luteolin conjugates') — left in mass units
- molar mass: none found for 'Apigenin conjugates' — its concentrations stay mass-only
- molar mass: none found for 'Luteolin conjugates' — its concentrations stay mass-only
- gap-filled Q22 (CL) from Akash_2023's review values (primary lacked it)
- gap-filled Q61 (V) from Bitew_2021's review values (primary lacked it)
- skipped review gap-fill of V2: primary is RETENTION (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is RETENTION (peripheral family needs ≥2C)

**Extraction notes:**
- table antioxidants-13-01530-t003: ragged_grid
- table antioxidants-13-01530-t003: representations disagree; selected evidence retained, not merged
- table Wu_2024_2_table_2: ragged_grid
- companion parameter table 2 transcribed (27 record(s))
- LLM selected parameter table(s) 2, 3

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 3 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C2_base_sign_Q61 | fail |  | -0.58 |  |
| C5_dimension_Q19 | fail | [mass] * [time] / [length] ** 3 | nM·h ([substance] * [time] / [length] ** 3) | ['antioxidants-13-01530-t003:row4:col6', 'antioxidants-13-01530-t003:row7:col6', 'antioxidants-13-01530-t003:row10:col6'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Akash_2023:review'] |
| C5_dimension_Q32 | fail | [mass] / [length] ** 3 | nM ([substance] / [length] ** 3) | ['antioxidants-13-01530-t003:row3:col6', 'antioxidants-13-01530-t003:row6:col6', 'antioxidants-13-01530-t003:row9:col6'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Bitew_2021:review'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.566 | ['Akash_2023:review'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 2.38 L/h | ['Akash_2023:review'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bapigenin%5D%20Apigenin_Wu2024v2_apnps_apn&amp;body=Drug%3A%20apigenin%0ARecord%3A%20Apigenin_Wu2024v2_apnps_apn%0APaper%3A%20Wu_2024_2%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_apigenin%2FApigenin_Wu2024v2_apnps_apn%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 13:14 UTC</sub>
