<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Galinpepimut-S&quot;,&quot;href&quot;:&quot;drugs/drug_galinpepimut_s/&quot;},{&quot;label&quot;:&quot;Liu_2022 \u00b7 integrated_model_estimates_rse&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Galinpepimut-S — `GalinpepimutS_Liu2022_integrated_model_estimates_rse`

> ## <span class="pk-badge pk-badge--neutral">Not simulated</span>

> Extracted and checked against closed-form rules; no simulation has been compared with the paper yet.

<div class="pk-model-meta" hidden drug="Galinpepimut-S" model-id="GalinpepimutS_Liu2022_integrated_model_estimates_rse" status="extracted" stale="false" population="healthy Chinese volunteers and patients with non-valvular atrial fibrillation" measured-compound="dabigatran" parameterization="apparent" topology="1C"></div>

## Citation
Liu YO, Xie QF, Liu ZY, Wang Z, Mu GY, Zhang YT et al. Population pharmacokinetic analysis for dabigatran etexilate in Chinese patients with non-valvular atrial fibrillation. Frontiers in cardiovascular medicine 9:998751 (2022).
  ·  DOI: [10.3389/fcvm.2022.998751](https://doi.org/10.3389/fcvm.2022.998751)

## Population and dosing

**Population:** healthy Chinese volunteers and patients with non-valvular atrial fibrillation · condition non-valvular atrial fibrillation · age group mixed · n = 285.

**Dosing:** 110, 150 mg, oral, multiple, every 12 h.

**Dosed compound ≠ measured compound:** dosed dabigatran etexilate, measured dabigatran.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** CLm/F, Q/F, V2/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 4 extracted, plus 4 covariate effects.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
<div class="pk-prov-rows" hidden data-keys="impact_of_crcl_on_k2_pt impact_of_crcl_on_k3_anti_fiia theta_q324_age_aptt theta_q324_crcl_aptt clm_f_dabigatran q_f_dabigatran v2_f_dabigatran kabs_dabigatran"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| impact_of_crcl_on_k2 | impact_of_crcl_on_k2 | 2.02 |  | 8.8 |
| impact_of_crcl_on_k3 | impact_of_crcl_on_k3 | 1.35 |  | 13.8 |
| theta_q324_age | theta_q324_age | 0.0381 |  | 27 |
| theta_q324_crcl | theta_q324_crcl | 0.252 |  | 12.2 |
| Cl/F | CLm/F | 166 | L/h |  |
| Q/F (L/hr) | Q/F | 35.5 | L/hr |  |
| V2/F (L) | V2/F | 235 | L |  |
| Ka (1/hr) | kabs | 0.261 | 1/hr |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_galinpepimut_s/GalinpepimutS_Liu2022_integrated_model_estimates_rse/GalinpepimutS_Liu2022_integrated_model_estimates_rse_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.4). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which molecule was measured: this record has dabigatran, the second reading dabigatran etexilate; it also differs on 11 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| impact_of_crcl_on_k2 | `Q900` · impact_of_crcl_on_k2 | 2.02 |  |  |  |  | 8.8 |  | Liu_2022_table_p6_1:row20:col3 |
| impact_of_crcl_on_k3 | `Q900` · impact_of_crcl_on_k3 | 1.35 |  |  |  |  | 13.8 |  | Liu_2022_table_p6_1:row25:col3 |
| theta_q324_age | `Q900` · theta_q324_age | 0.0381 |  |  |  |  | 27 |  | Liu_2022_table_p6_1:row14:col3 |
| theta_q324_crcl | `Q900` · theta_q324_crcl | 0.252 |  |  |  |  | 12.2 |  | Liu_2022_table_p6_1:row15:col3 |
| Cl/F | `Q351` · CLm/F | 166 | L/h | 4.611e-05 | m3/s | L/h |  | exact (1) | Liu_2022:other_prose |
| Q/F (L/hr) | `Q69` · Q/F | 35.5 | L/hr | 9.861e-06 | m3/s | L/h |  | exact (1) | Liu_2022:other_prose |
| V2/F (L) | `Q82` · V2/F | 235 | L | 0.235 | m3 | L |  | exact (1) | Liu_2022:other_prose |
| Ka (1/hr) | `Q49` · kabs | 0.261 | 1/hr | 7.25e-05 | 1/s | 1/h |  | exact (1) | Liu_2022:other_prose |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped PD-category row 'E0 (s)' → Q324 (E0, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Liu_2022_table_p6_1:row12:col3'])
- dropped unlinked row (NIL): 'K1' — extend the ontology if this is a real PK parameter (source ['Liu_2022_table_p6_1:row13:col3'])
- dropped unlinked row (NIL): 'E1 (s)' — extend the ontology if this is a real PK parameter (source ['Liu_2022_table_p6_1:row18:col3'])
- dropped unlinked row (NIL): 'K2' — extend the ontology if this is a real PK parameter (source ['Liu_2022_table_p6_1:row19:col3'])
- covariate level 'Impact of CRCL on K2' → Q900:impact_of_crcl_on_k2 = 2.02 (linear_fractional on the model)
- dropped unlinked row (NIL): 'E2' — extend the ontology if this is a real PK parameter (source ['Liu_2022_table_p6_1:row23:col3'])
- dropped unlinked row (NIL): 'K3' — extend the ontology if this is a real PK parameter (source ['Liu_2022_table_p6_1:row24:col3'])
- covariate level 'Impact of CRCL on K3' → Q900:impact_of_crcl_on_k3 = 1.35 (linear_fractional on the model)
- covariate effect for Q324 has no base parameter row (kept as unattached equation-variable)
- salvaged Q27 ('Cl/F'=166) from results prose — parameter table was unreadable
- salvaged Q69 ('Q/F (L/hr)'=35.5) from results prose — parameter table was unreadable
- salvaged Q82 ('V2/F (L)'=235) from results prose — parameter table was unreadable
- salvaged Q49 ('Ka (1/hr)'=0.261) from results prose — parameter table was unreadable
- metabolite dabigatran: Q27→Q351 — only the metabolite is measured and fm is not identifiable, so its CL/V are apparent (fm-divided)
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=dabigatran
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- template fit: none — only the metabolite is modelled — no parent compartment
- structure disagreement: deterministic 1C vs LLM 3C — review compartment count
- status held at "Needs review" — not promoted
- population split: 'integrated model estimates (%rse)' subgroup of Liu_2022 (paper reports 2 populations: healthy volunteers model estimates (%rse), integrated model estimates (%rse))
- row roles: 2 row(s) kept on the molecule their table section names, against the LLM's assignment
- row roles (LLM): model_class=compartmental; 17/17 row label(s) assigned, 5 linked by role; re-tagged dabigatran→parent ×8, dabigatran→APTT ×11, dabigatran→PT ×9, dabigatran→anti-FIIa ×7

**Extraction notes:**
- no TEI final-model table id; trying text-pointer table recovery (table 2 is not among the extracted tables)
- table Liu_2022_table_p6_1: ambiguous_numeric_format
- table Liu_2022_table_p6_1: unparsed_numeric_cell

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.4 (8/20 fields) | 12 |

<details><summary>12 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.parameterization` | apparent | mechanistic | mismatch |
| `gpt-oss-120b` | `parameters[cl/f]` | 166 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[e1]` |  | 11.8 | only_one_extracted |
| `gpt-oss-120b` | `parameters[e2]` |  | 20.5 | only_one_extracted |
| `gpt-oss-120b` | `parameters[impact_of_crcl_on_k2]` | 2.02 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[k1]` |  | 0.0643 | only_one_extracted |
| `gpt-oss-120b` | `parameters[k2]` |  | 0.006 | only_one_extracted |
| `gpt-oss-120b` | `parameters[ka]` | 0.261 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[q/f]` | 35.5 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_kel_crcl]` |  | 2.02 | only_one_extracted |
| `gpt-oss-120b` | `parameters[v2/f]` | 235 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.primary_analyte` | dabigatran | dabigatran etexilate | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q82 | pass | volume within physiological range | 235 L | ['Liu_2022:other_prose'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bgalinpepimut_s%5D%20GalinpepimutS_Liu2022_integrated_model_estimates_rse&amp;body=Drug%3A%20galinpepimut_s%0ARecord%3A%20GalinpepimutS_Liu2022_integrated_model_estimates_rse%0APaper%3A%20Liu_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_galinpepimut_s%2FGalinpepimutS_Liu2022_integrated_model_estimates_rse%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-14 07:07 UTC</sub>
