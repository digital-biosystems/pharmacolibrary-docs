<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Itraconazole&quot;,&quot;href&quot;:&quot;drugs/toxin_itraconazole/&quot;},{&quot;label&quot;:&quot;Chu_2025 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Itraconazole — `Itraconazole_Chu2025_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Itraconazole" model-id="Itraconazole_Chu2025_reference" status="rejected" stale="false" population="Sudanese patients with eumycetoma" measured-compound="Itraconazole" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Chu WY, Fahal AH, Ahmed ES, Bakhiet SM, Bakhiet OE, Fahal LA et al. Pharmacokinetics and Pharmacodynamics of Fosravuconazole, Itraconazole, and Hydroxyitraconazole in Sudanese Patients With Eumycetoma. The Journal of infectious diseases 232(3):e518–e528 (2025).
  ·  DOI: [10.1093/infdis/jiaf279](https://doi.org/10.1093/infdis/jiaf279)

## Population and dosing

**Population:** Sudanese patients with eumycetoma · condition eumycetoma · age group adult · n = 52.

**Dosing:** 200, 300, 400 mg, oral, multiple.

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 10 extracted, plus 2 covariate effects.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="fab_fosravuconazole vmax_fosravuconazole km_fosravuconazole v1_fosravuconazole qb_fosravuconazole v2_fosravuconazole frel_fosravuconazole kabs_ravuconazole cl_itraconazole cl_hydroxyitraconazole theta_q61_category_itraconazole theta_q63_category_hydroxyitraconazole"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Rate of absorption (ka) | Fab | 0.0796 | ka |
| Maximum velocity (Vmax)b | Vmax | 4.55 | mg/h |
| Michaelis-Menten constant (Km) | Km | 4 | mg/L |
| Volume of distribution central compartment (Vc)b | V1 | 20.8 | L |
| Intercompartmental clearance (Q)b | Qb | 9.03 | L/h |
| Volume of distribution peripheral compartment (Vp)b | V2 | 262 | L |
| Fold increase in F during the loading dose phasec | Frel | 1.63 | … |
| Rate of absorption (ka) | kabs | 0.00376 | ka |
| Clearance of itraconazole (CLp)b | CL | 10.7 | L/h |
| Clearance of metabolite hydroxyitraconazole (CLm)b | CL | 5.16 | L/h |
| theta_q61_category | theta_q61_category | 25.5 |  |
| theta_q63_category | theta_q63_category | 4.85 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_itraconazole/Itraconazole_Chu2025_reference/Itraconazole_Chu2025_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.455). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the links between molecules: this record has itraconazole → hydroxyitraconazole (metabolism); fosravuconazole → ravuconazole (prodrug conversion), the second reading none; it also differs on 11 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Rate of absorption (ka) | `Q40` · Fab | 0.0796 | ka |  |  | ka | boundary_llm_dim_refused (0.8) | jiaf279-T2:row2:col2 |
| Maximum velocity (Vmax)b | `Q66` · Vmax | 4.55 | mg/h | 1.264e-09 | kg/s | mg/h | llm_confirmed (0.6) | jiaf279-T2:row3:col2 |
| Michaelis-Menten constant (Km) | `Q1` · Km | 4 | mg/L | 0.004 | kg/m3 | mg/l | llm_confirmed (0.6) | jiaf279-T2:row4:col2 |
| Volume of distribution central compartment (Vc)b | `Q63` · V1 | 20.8 | L | 0.0208 | m3 | l | boundary_compartment (0.9) | jiaf279-T2:row5:col2 |
| Intercompartmental clearance (Q)b | `Q54` · Qb | 9.03 | L/h | 2.508e-06 | m3/s | l/h | llm_corrected (0.6) | jiaf279-T2:row6:col2 |
| Volume of distribution peripheral compartment (Vp)b | `Q64` · V2 | 262 | L | 0.262 | m3 | l | boundary_compartment (0.9) | jiaf279-T2:row7:col2 |
| Fold increase in F during the loading dose phasec | `Q87` · Frel | 1.63 | … |  |  | … | llm (0.6) | jiaf279-T2:row8:col2 |
| Rate of absorption (ka) | `Q49` · kabs | 0.00376 | ka |  |  | ka | exact (1) | jiaf279-T2:row14:col2 |
| Clearance of itraconazole (CLp)b | `Q22` · CL | 10.7 | L/h | 2.972e-06 | m3/s | l/h | llm_confirmed (0.6) | jiaf279-T2:row15:col2 |
| Clearance of metabolite hydroxyitraconazole (CLm)b | `Q22` · CL | 5.16 | L/h | 1.433e-06 | m3/s | l/h | exact (1) | jiaf279-T2:row17:col2 |
| theta_q61_category | `Q900` · theta_q61_category | 25.5 |  |  |  |  |  | jiaf279-T2:row16:col2 |
| theta_q63_category | `Q900` · theta_q63_category | 4.85 |  |  |  |  |  | jiaf279-T2:row18:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table representations disagree for 'Rate of absorption (ka)'; source reconciliation required
- conflicting source units for 'Rate of absorption (ka)': [{'unit': '1/h', 'source': 'jiaf279-T2:row2:col1', 'scope': 'unit_column'}, {'unit': 'ka', 'source': 'jiaf279-T2:row2:col0', 'scope': 'label'}]
- table representations disagree for 'Maximum velocity (Vmax)b'; source reconciliation required
- table representations disagree for 'Michaelis-Menten constant (Km)'; source reconciliation required
- table representations disagree for 'Volume of distribution central compartment (Vc)b'; source reconciliation required
- table representations disagree for 'Intercompartmental clearance (Q)b'; source reconciliation required
- table representations disagree for 'Volume of distribution peripheral compartment (Vp)b'; source reconciliation required
- table representations disagree for 'Fold increase in F during the loading dose phasec'; source reconciliation required
- table representations disagree for 'Between-subject variability in Vc'; source reconciliation required
- table representations disagree for 'Between-subject variability in Km'; source reconciliation required
- table representations disagree for 'Between-occasion variability in F'; source reconciliation required
- table representations disagree for 'Residual proportional error'; source reconciliation required
- conflicting source units for 'Rate of absorption (ka)': [{'unit': '1/h', 'source': 'jiaf279-T2:row14:col1', 'scope': 'unit_column'}, {'unit': 'ka', 'source': 'jiaf279-T2:row14:col0', 'scope': 'label'}]
- table representations disagree for 'Clearance of itraconazole (CLp)b'; source reconciliation required
- table representations disagree for 'Volume of distribution for itraconazole (Vp)b'; source reconciliation required
- table representations disagree for 'Clearance of metabolite hydroxyitraconazole (CLm)b'; source reconciliation required
- table representations disagree for 'Volume of distribution for metabolite hydroxyitraconazole (Vm)b'; source reconciliation required
- table representations disagree for 'Maximum effect of autoinhibition (Emax)'; source reconciliation required
- table representations disagree for 'Itraconazole plus hydroxyitraconazole concentration at 50% of autoinhibition effect (EC50)'; source reconciliation required
- table representations disagree for 'Between-subject variability in CLp'; source reconciliation required
- table representations disagree for 'Between-subject variability in Vp'; source reconciliation required
- table representations disagree for 'Between-subject variability in CLm'; source reconciliation required
- table representations disagree for 'Residual proportional error, itraconazole'; source reconciliation required
- table representations disagree for 'Residual proportional error, hydroxyitraconazole'; source reconciliation required
- unit_dimension_unknown: '…' (Frel)
- routed 'Between-subject variability in Vc' → Q312 (IIV) to iiv — variability estimate, not a structural parameter
- routed 'Between-subject variability in Km' → Q312 (IIV) to iiv — variability estimate, not a structural parameter
- routed 'Between-occasion variability in F' → Q313 (IOV) to iov — variability estimate, not a structural parameter
- unit_dimension_mismatch: 'Rate of absorption (ka)' → Q49 (unit '[time]' vs ontology '1 / [time]') — route to review
- dropped PD-category row 'Maximum effect of autoinhibition (Emax)' → Q320 (Emax, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['jiaf279-T2:row19:col2'])
- dropped PD-category row 'Itraconazole plus hydroxyitraconazole concentration at 50% of autoinhibition effect (EC50)' → Q322 (IC50, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['jiaf279-T2:row20:col2'])
- routed 'Between-subject variability in CLp' → Q312 (IIV) to iiv — variability estimate, not a structural parameter
- routed 'Between-subject variability in Vp' → Q312 (IIV) to iiv — variability estimate, not a structural parameter
- routed 'Between-subject variability in CLm' → Q312 (IIV) to iiv — variability estimate, not a structural parameter
- covariate effect for Q61 has no base parameter row (kept as unattached equation-variable)
- covariate effect for Q63 has no base parameter row (kept as unattached equation-variable)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Itraconazole
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: PK_3M_9C — formed from central; parent 2, metabolites [0, 0]
- status held at "Needs review" — not promoted
- row roles: 21 row(s) kept on the molecule their table section names, against the LLM's assignment
- row roles (LLM): model_class=compartmental; 22/22 row label(s) assigned, 9 linked by role; re-tagged Itraconazole→Fosravuconazole ×11, Itraconazole→Ravuconazole ×2, Itraconazole→parent ×7, Itraconazole→Hydroxyitraconazole ×4
- skipped review gap-fill of Q: primary is GENERAL_LINEAR (peripheral family needs ≥2C)
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- table jiaf279-T2: conflicting_units
- table jiaf279-T2: unbound_uncertainty
- table jiaf279-T2: representations disagree; selected evidence retained, not merged
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.455 (10/22 fields) | 12 |

<details><summary>12 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['itraconazole', 'hydroxyitraconazole', 'metabolism'], ['fosravuconazole', 'ravuconazole', 'prodrug conversion']] | [] | mismatch |
| `gpt-oss-120b` | `model.parameterization` | mechanistic | apparent | mismatch |
| `gpt-oss-120b` | `parameters[auc0-12m]` |  | 0.999 | only_one_extracted |
| `gpt-oss-120b` | `parameters[clearance of itraconazole (clp)b].parameter_id` | Q22 | Q23 | mismatch |
| `gpt-oss-120b` | `parameters[clearance of metabolite hydroxyitraconazole (clm)b].parameter_id` | Q22 | Q351 | mismatch |
| `gpt-oss-120b` | `parameters[rate of absorption]` | 0.0796 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[rate of absorption]` | 0.00376 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[rate of absorption]` |  | 0.00376 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q61_category].value` | 25.5 | 4.85 | mismatch |
| `gpt-oss-120b` | `parameters[theta_q63_category]` | 4.85 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_v2_category]` |  | 25.5 | only_one_extracted |
| `gpt-oss-120b` | `parameters[volume of distribution peripheral compartment (vp)b].covariate_forms` | [] | ['additive_shift'] | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 10 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q1 | pass | [mass] / [length] ** 3 |  | ['jiaf279-T2:row4:col2'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['jiaf279-T2:row15:col2'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['jiaf279-T2:row17:col2'] |
| C5_dimension_Q49 | fail | 1 / [time] | ka ([time]) | ['jiaf279-T2:row14:col2'] |
| C5_dimension_Q54 | pass | [length] ** 3 / [time] |  | ['jiaf279-T2:row6:col2'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['jiaf279-T2:row5:col2'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['jiaf279-T2:row7:col2'] |
| C5_dimension_Q66 | pass | [mass] / [time] |  | ['jiaf279-T2:row3:col2'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 10.7 | ['jiaf279-T2:row15:col2'] |
| C8_topology | fail | ontology-linked transfer parameter on every edge | ['unknown'] |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 10.7 L/h | ['jiaf279-T2:row15:col2'] |
| C9_phys_window_Q22 | pass | clearance within physiological range | 5.16 L/h | ['jiaf279-T2:row17:col2'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 20.8 L | ['jiaf279-T2:row5:col2'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 262 L | ['jiaf279-T2:row7:col2'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bitraconazole%5D%20Itraconazole_Chu2025_reference&amp;body=Drug%3A%20itraconazole%0ARecord%3A%20Itraconazole_Chu2025_reference%0APaper%3A%20Chu_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_itraconazole%2FItraconazole_Chu2025_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-15 03:32 UTC</sub>
