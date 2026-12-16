<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Pyrimethamine&quot;,&quot;href&quot;:&quot;drugs/toxin_pyrimethamine/&quot;},{&quot;label&quot;:&quot;de_2018 \u00b7 sulfadoxine_estimate&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Pyrimethamine_Salman2011_reference&quot;,&quot;label&quot;:&quot;Salman_2011_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_pyrimethamine/Pyrimethamine_Salman2011_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Pyrimethamine_Sottas2019_reference&quot;,&quot;label&quot;:&quot;Sottas_2019_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_pyrimethamine/Pyrimethamine_Sottas2019_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Pyrimethamine_Trenque2004_reference&quot;,&quot;label&quot;:&quot;Trenque_2004_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_pyrimethamine/Pyrimethamine_Trenque2004_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Pyrimethamine_White1985_reference&quot;,&quot;label&quot;:&quot;White_1985_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_pyrimethamine/Pyrimethamine_White1985_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Pyrimethamine_de2018_pyrimethamine_estimate&quot;,&quot;label&quot;:&quot;de_2018_pyrimethamine_estimate&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_pyrimethamine/Pyrimethamine_de2018_pyrimethamine_estimate.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Pyrimethamine — `Pyrimethamine_de2018_sulfadoxine_estimate`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The record for pyrimethamine contains parameters exclusively for sulfadoxine and lacks pyrimethamine-specific values, rendering the pyrimethamine model component orphaned.

<div class="pk-model-meta" hidden drug="Pyrimethamine" model-id="Pyrimethamine_de2018_sulfadoxine_estimate" status="rejected" stale="false" population="pediatric and adult patients with uncomplicated P. falciparum infection" measured-compound="Pyrimethamine" parameterization="apparent" topology="general_linear"></div>

## Citation
de Kock M, Tarning J, Workman L, Allen EN, Tekete MM, Djimde AA et al. Population Pharmacokinetic Properties of Sulfadoxine and Pyrimethamine: a Pooled Analysis To Inform Optimal Dosing in African Children with Uncomplicated Malaria. Antimicrobial agents and chemotherapy 62(5):e01370-17 (2018).
  ·  DOI: [10.1128/aac.01370-17](https://doi.org/10.1128/aac.01370-17)

## Population and dosing

**Population:** pediatric and adult patients with uncomplicated P. falciparum infection · condition malaria · age group mixed · n = 801.

**Dosing:** 25, 1500 mg, oral, single.

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** CL/F, V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 4 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="fab_sulfadoxine cl_f_sulfadoxine v_f_sulfadoxine kabs_sulfadoxine"></div>

| label | parameter | value | unit | RSE% | IIV |
|---|---|---|---|---|---|
| F | Fab | 1 |  |  | 38.4 (12% RSE) |
| CL/F (liters/h)b | CL/F | 0.0264 | liters/h | 3 |  |
| V/F (liters)b | V/F | 5.29 | liters | 2 |  |
| ka (/h) | kabs | 0.521 | /h | 16 | 126 (21% RSE) |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_pyrimethamine/Pyrimethamine_de2018_sulfadoxine_estimate/Pyrimethamine_de2018_sulfadoxine_estimate_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The record for pyrimethamine contains parameters exclusively for sulfadoxine and lacks pyrimethamine-specific values, rendering the pyrimethamine model component orphaned.**

All listed kinetic parameters (bioavailability, clearance, volume of distribution, and absorption rate constant) are assigned to the compound 'Sulfadoxine'. Despite the drug being recorded as 'pyrimethamine' and the measured compound being 'Pyrimethamine', no parameters are defined for pyrimethamine itself. Consequently, the pyrimethamine compartment has no linked parameters, resulting in an unreachable or orphaned compartment structure. Extracted — Sulfadoxine: Fab 1, CL/F 0.0264 liters/h, V/F 5.29 liters, kabs 0.521 /h.

<sub>reviewed by qwen3.8-flash-next</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|---|
| F | `Q40` · Fab | 1 |  |  |  |  |  | exact (1) | T2:row2:col1 | 38.4 (12% RSE) |
| CL/F (liters/h)b | `Q27` · CL/F | 0.0264 | liters/h | 7.333e-09 | m3/s | l/h | 3 | llm_confirmed (0.6) | T2:row3:col1 |  |
| V/F (liters)b | `Q76` · V/F | 5.29 | liters | 0.00529 | m3 | l | 2 | llm_confirmed (0.6) | T2:row4:col1 |  |
| ka (/h) | `Q49` · kabs | 0.521 | /h | 0.0001447 | 1/s | 1/h | 16 | exact (1) | T2:row5:col1 | 126 (21% RSE) |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section iiv: 'F' routed out of structural estimates ('BSV (%)c in:')
- table section iiv: 'ka' routed out of structural estimates ('BSV (%)c in:')
- table section iiv: 'V' routed out of structural estimates ('BSV (%)c in:')
- table section iiv: 'CL' routed out of structural estimates ('BSV (%)c in:')
- table section iiv: 'Correlation in CL of the two drugs (%)' routed out of structural estimates ('BSV (%)c in:')
- table section iiv: 'Additive error (μg/ml for sulfadoxine; ng/ml for pyrimethamine)' routed out of structural estimates ('BSV (%)c in:')
- table section iiv: 'Proportional error (%)' routed out of structural estimates ('BSV (%)c in:')
- table representations disagree for 'F'; source reconciliation required
- table representations disagree for 'CL/F (liters/h)b'; source reconciliation required
- table representations disagree for 'V/F (liters)b'; source reconciliation required
- table representations disagree for 'ka (/h)'; source reconciliation required
- table representations disagree for 'Change in F for each point in Z-score below −2 (%)'; source reconciliation required
- table representations disagree for 'PGA50 (mo after conception)'; source reconciliation required
- table representations disagree for 'γ (Hill coefficient)'; source reconciliation required
- table representations disagree for 'Mpumalanga, Boane, Namaachad'; source reconciliation required
- dropped unlinked row (NIL): 'Change in F for each point in Z-score below −2 (%)' — extend the ontology if this is a real PK parameter (source ['T2:row6:col1'])
- dropped unlinked row (NIL): 'PGA50 (mo after conception)' — extend the ontology if this is a real PK parameter (source ['T2:row7:col1'])
- dropped unlinked row (NIL): 'Mpumalanga, Boane, Namaachad' — extend the ontology if this is a real PK parameter (source ['T2:row13:col1'])
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=Pyrimethamine
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- status held at "Needs review" — not promoted
- population split: 'sulfadoxine / estimate' subgroup of de_2018 (paper reports 2 populations: pyrimethamine / estimate, sulfadoxine / estimate)
- skipped review gap-fill of V2: primary is GENERAL_LINEAR (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is GENERAL_LINEAR (peripheral family needs ≥2C)
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- table T2: representations disagree; selected evidence retained, not merged
- LLM selected parameter table(s) 2

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['T2:row3:col1'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['T2:row5:col1'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['T2:row4:col1'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | fail | ontology-linked transfer parameter on every edge | ['none'] |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 0.0264 L/h | ['T2:row3:col1'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 5.29 L | ['T2:row4:col1'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpyrimethamine%5D%20Pyrimethamine_de2018_sulfadoxine_estimate&amp;body=Drug%3A%20pyrimethamine%0ARecord%3A%20Pyrimethamine_de2018_sulfadoxine_estimate%0APaper%3A%20de_2018%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_pyrimethamine%2FPyrimethamine_de2018_sulfadoxine_estimate%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-13 04:42 UTC</sub>
