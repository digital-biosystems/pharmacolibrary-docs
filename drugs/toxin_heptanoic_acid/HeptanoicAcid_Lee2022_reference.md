<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Food toxins&quot;,&quot;href&quot;:&quot;toxins/FOOD.md&quot;},{&quot;label&quot;:&quot;Heptanoic acid&quot;,&quot;href&quot;:&quot;drugs/toxin_heptanoic_acid/&quot;},{&quot;label&quot;:&quot;Lee_2022 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Heptanoic acid — `HeptanoicAcid_Lee2022_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> Heptanoic acid clearance and bioavailability lack fitted values, forcing library placeholders and quarantining the model.

<div class="pk-model-meta" hidden drug="Heptanoic acid" model-id="HeptanoicAcid_Lee2022_reference" status="model_quarantined" stale="false" population="healthy adult subjects and adult and pediatric subjects with long-chain fatty acid oxidation disorders (LC-FAOD)" measured-compound="Heptanoate" parameterization="mechanistic" topology="1C"></div>

## Citation
Lee SK, Gosselin NH, Jomphe C, McKeever K, Putnam W. Population Pharmacokinetics of Heptanoate in Healthy Subjects and Patients With Long-Chain Fatty Acid Oxidation Disorders Treated With Triheptanoin. Clinical pharmacology in drug development 11(11):1264–1272 (2022).
  ·  DOI: [10.1002/cpdd.1145](https://doi.org/10.1002/cpdd.1145)

## Population and dosing

**Population:** healthy adult subjects and adult and pediatric subjects with long-chain fatty acid oxidation disorders (LC-FAOD) · condition healthy and LC-FAOD patients · age group mixed · n = 43.

**Dosing:** 1.25 g/kg/day, oral, multiple, every 6 h.

**Dosed compound ≠ measured compound:** dosed Triheptanoin, measured Heptanoate.

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** mechanistic.  
**Parameters:** 5 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="fm_heptanoate kabs_heptanoate tlag_heptanoate v1_heptanoate v_heptanoate expo_cl_heptanoate"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| F1 | fm | 0.560 |  | 1.93 |
| Ka1 (h1) | kabs | 0.461 | 1/h | 18.1 |
| Lag2 (h) | tlag | 3.54 | h | 7.90 |
| V/F0 | V1 | 6.51 | L | 24.1 |
| Expo_V | V | 1.05 | L | 15.8 |
| Expo_CL | Expo_CL | 1.06 | L/h | 13.7 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_heptanoic_acid/HeptanoicAcid_Lee2022_reference/HeptanoicAcid_Lee2022_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Heptanoic acid clearance and bioavailability lack fitted values, forcing library placeholders and quarantining the model.**

The record indicates that clearance and bioavailability for heptanoic acid were not extracted from the source data. Consequently, these parameters retained default library placeholders rather than specific estimates derived from the pharmacokinetic analysis. This absence of fitted values for critical elimination and absorption parameters triggered the model's quarantine. Extracted — heptanoic acid: fm 0.56, kabs 0.461 1/h, tlag 3.54 h, V1 6.51 L, V 1.05 L.

<sub>reviewed by qwen3.8-flash-next</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| F1 | `Q45` · fm | 0.560 |  | 0.56 |  |  | 1.93 | exact (1) | Lee_2022_table_S3:row0:col1, Lee_2022_table_S3:row0:col4, Lee_2022_table_S3:row0:col5 |
| Ka1 (h1) | `Q49` · kabs | 0.461 | 1/h | 0.0001281 | 1/s | 1/h | 18.1 | exact (1) | Lee_2022_table_S3:row1:col1, Lee_2022_table_S3:row1:col4, Lee_2022_table_S3:row1:col5 |
| Lag2 (h) | `Q83` · tlag | 3.54 | h | 1.274e+04 | s | h | 7.90 | exact (1) | Lee_2022_table_S3:row3:col1, Lee_2022_table_S3:row3:col4, Lee_2022_table_S3:row3:col5 |
| V/F0 | `Q63` · V1 | 6.51 | L | 0.00651 | m3 | l | 24.1 | exact (1) | Lee_2022_table_S3:row11:col1, Lee_2022_table_S3:row11:col4, Lee_2022_table_S3:row11:col5 |
| Expo_V | `Q61` · V | 1.05 | L | 0.00105 | m3 | l | 15.8 | llm (0.6) | Lee_2022_table_S3:row12:col1, Lee_2022_table_S3:row12:col4, Lee_2022_table_S3:row12:col5 |
| Expo_CL | `Q900` · Expo_CL | 1.06 | L/h | 2.944e-07 | m3/s |  | 13.7 |  | Lee_2022_table_S3:row7:col1, Lee_2022_table_S3:row7:col4, Lee_2022_table_S3:row7:col5 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

### Unresolved rows _(no Q-code or no value — not parameters)_

| label (paper) | Q-code | link |
|---|---|---|
| Expo_CL | Q22 | llm |

## Departures & gaps

**Interpretation flags:**
- table section residual_error: 'Log-additive error' routed out of structural estimates ('Residual error')
- table section iiv: 'BSV on F1' routed out of structural estimates ('BSV')
- table section iiv: 'BSV on Ka1' routed out of structural estimates ('BSV')
- table section iiv: 'BSV on CL/F' routed out of structural estimates ('BSV')
- column 'relative difference' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- unit_dimension_unknown: 'h1' (kabs)
- dropped duplicate Q49 ('Ka2 (h1)', value '0.504') — already have one for this compound
- dropped unlinked row (NIL): 'MAX' — extend the ontology if this is a real PK parameter (source ['Lee_2022_table_S3:row8:col1', 'Lee_2022_table_S3:row8:col4', 'Lee_2022_table_S3:row8:col5'])
- dropped unlinked row (NIL): 'T50' — extend the ontology if this is a real PK parameter (source ['Lee_2022_table_S3:row9:col1', 'Lee_2022_table_S3:row9:col4', 'Lee_2022_table_S3:row9:col5'])
- implicit units: 'Ka1 (h1)' → 1/h (from the popPK convention: 'Ka1 is an absorption rate constant. According to Priority 2, first-order rate constants in population PK are conventiona')
- apparent-by-design (ADVISORY, codes unchanged): extravascular dosing with no identifiable F, so these reported disposition parameters are likely apparent unless the model puts first-pass in its structure — Q22 (Expo_CL); Q63 (V/F0); Q61 (Expo_V)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Heptanoate
- toxin: 1 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- template fit: none — only the metabolite is modelled — no parent compartment
- bound model equation to Q22 (CL): CL = θCL * (BW/70)^0.75 * (PNA/6.8)^θPNA
- Q22 (CL) is equation-defined: value moved to equation-variable 'Expo_CL'; equation kept verbatim
- 1C volume Q63 kept: Q61 already present — review duplicate volume
- row roles (LLM): model_class=compartmental; 13/13 row label(s) assigned, 15 linked by role
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- table Lee_2022_table_S3: unbound_uncertainty
- LLM selected parameter table(s) 3
- captured model equation CL = θCL * (BW/70)^0.75 * (PNA/6.8)^θPNA

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Lee_2022_table_S3:row7:col1', 'Lee_2022_table_S3:row7:col4', 'Lee_2022_table_S3:row7:col5'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Lee_2022_table_S3:row1:col1', 'Lee_2022_table_S3:row1:col4', 'Lee_2022_table_S3:row1:col5'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Lee_2022_table_S3:row12:col1', 'Lee_2022_table_S3:row12:col4', 'Lee_2022_table_S3:row12:col5'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Lee_2022_table_S3:row11:col1', 'Lee_2022_table_S3:row11:col4', 'Lee_2022_table_S3:row11:col5'] |
| C5_dimension_Q83 | pass | [time] |  | ['Lee_2022_table_S3:row3:col1', 'Lee_2022_table_S3:row3:col4', 'Lee_2022_table_S3:row3:col5'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q61 | pass | volume within physiological range | 1.05 L | ['Lee_2022_table_S3:row12:col1', 'Lee_2022_table_S3:row12:col4', 'Lee_2022_table_S3:row12:col5'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 6.51 L | ['Lee_2022_table_S3:row11:col1', 'Lee_2022_table_S3:row11:col4', 'Lee_2022_table_S3:row11:col5'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | note |
|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  | no covariate effects in record |
| T3_param_coverage |  | pass | 4 scholar param(s) emitted or defaulted | 4 covered | all structural parameters accounted for |
| T3_topology_template |  | pass | 1C → PK_1C* | PK_1C_enteral | engineer template must match the scholar topology |
| T6_deviations |  | fail |  | defaulted_parameters: not acceptable | LLM adjudication → deterministic rule |
| T1_cmax | reference | skipped | 195 |  | no simulated metric for this quantity (single reference sim) |
| T1_t_half_beta | reference | skipped | 1.7 |  | no simulated metric for this quantity (single reference sim) |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bheptanoic_acid%5D%20HeptanoicAcid_Lee2022_reference&amp;body=Drug%3A%20heptanoic_acid%0ARecord%3A%20HeptanoicAcid_Lee2022_reference%0APaper%3A%20Lee_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_heptanoic_acid%2FHeptanoicAcid_Lee2022_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-18 10:05 UTC</sub>
