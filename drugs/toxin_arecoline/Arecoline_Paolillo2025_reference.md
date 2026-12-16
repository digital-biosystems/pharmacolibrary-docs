<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Arecoline&quot;,&quot;href&quot;:&quot;drugs/toxin_arecoline/&quot;},{&quot;label&quot;:&quot;Paolillo_2025 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Arecoline_Asthana1996_reference&quot;,&quot;label&quot;:&quot;Asthana_1996_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_arecoline/Arecoline_Asthana1996_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Arecoline — `Arecoline_Paolillo2025_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span>

> Arecoline’s Km of 8.68 mM was refused because its substance-concentration unit conflicts with the expected mass-concentration dimension.

<div class="pk-model-meta" hidden drug="Arecoline" model-id="Arecoline_Paolillo2025_reference" status="rejected" stale="false" population="Human liver microsomes and cytosol (in vitro)" measured-compound="Arecoline" parameterization="mechanistic" topology="retention"></div>

## Citation
Paolillo V, Jayakumar M, Sheperd C, Tran A, Hoang S, Dao N et al. In vitro hydrolysis of areca nut xenobiotics in human liver. Drug metabolism and pharmacokinetics 60:101039 (2025).
  ·  DOI: [10.1016/j.dmpk.2024.101039](https://doi.org/10.1016/j.dmpk.2024.101039)

## Population and dosing

**Population:** Human liver microsomes and cytosol (in vitro) · condition In vitro hepatic metabolism.

> **Species: in vitro.** This record comes from an in-vitro study (cells, tissue or microsomes), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** retention function; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 7 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="km_arecoline kfm_arecaidine clfm_arecaidine clh_arecoline eh_arecoline fu_arecoline t1_2z_arecoline"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Kₘ (mM) | Km | 8.68 | mM |
| Vₘₐₓ (nmol/min/mg protein) | kfm | 783 | nmol/min/mg protein |
| Cl_int. in vitro (μl/min/mg protein) | CLfm | 90.3 | μl/min/mg protein |
| Cl_H (ml/min/kg) | CLH | 15.4 | ml/min/kg |
| E_H | EH | 0.733 |  |
| f_u,p | fu | 0.978 |  |
| elimination half-life | t1/2z | 15.7 | min |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_arecoline/Arecoline_Paolillo2025_reference/Arecoline_Paolillo2025_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Arecoline’s Km of 8.68 mM was refused because its substance-concentration unit conflicts with the expected mass-concentration dimension.**

The record defines Km as a measure of enzyme affinity for its substrate and reports it as 8.68 mM. The reported unit could not be converted to an SI value, and its substance-concentration dimension conflicts with the expected mass-concentration dimension. Extracted — arecoline: Km 8.68 mM, CLH 15.4 ml/min/kg, EH 0.733, fu 0.978, t1/2z 15.7 min; Arecaidine: kfm 783 nmol/min/mg protein, CLfm 90.3 μl/min/mg protein.

<sub>reviewed by gpt-6-luna</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Kₘ (mM) | `Q1` · Km | 8.68 | mM |  |  | mM/l | exact (1) | Paolillo_2025_table_p25_1:row1:col1, Paolillo_2025_table_p25_1:row10:col1 |
| Vₘₐₓ (nmol/min/mg protein) | `Q305` · kfm | 783 | nmol/min/mg protein |  |  | nM/(min·mg·protein) | exact (1) | Paolillo_2025_table_p25_1:row2:col1, Paolillo_2025_table_p25_1:row11:col1 |
| Cl_int. in vitro (μl/min/mg protein) | `Q370` · CLfm | 90.3 | μl/min/mg protein |  |  | µl/(min·mg·protein) | exact (1) | Paolillo_2025_table_p25_1:row3:col1, Paolillo_2025_table_p25_1:row12:col1 |
| Cl_H (ml/min/kg) | `Q25` · CLH | 15.4 | ml/min/kg | 1.797e-05 | m3/s | ml/(min·kg) | exact (1) | Paolillo_2025_table_p25_1:row5:col1 |
| E_H | `Q39` · EH | 0.733 |  | 0.733 |  |  | exact (1) | Paolillo_2025_table_p25_1:row6:col1 |
| f_u,p | `Q46` · fu | 0.978 |  | 0.978 |  |  | llm_confirmed (0.6) | Paolillo_2025_table_p25_1:row7:col1 |
| elimination half-life | `Q57` · t1/2z | 15.7 | min | 942 | s | h | half_life_rule (0.95) | Paolillo_2025:other_prose |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'hydrolysis reaction — arecoline → arecaidine' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- unit_dimension_mismatch: 'Kₘ (mM)' → Q1 (unit '[substance] / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- unit_dimension_unknown: 'nmol/min/mg protein' (kfm)
- unit_dimension_unknown: 'μl/min/mg protein' (CLfm)
- dropped duplicate Q370 ('Cl_int. in vivo (ml/min/kg)', value '57.8') — already have one for this compound
- conflicting Q370 for Arecaidine: 'Cl_int. in vivo (ml/min/kg)' = '57.8' vs 'Cl_int. in vitro (μl/min/mg protein)' = '90.3' — route to review
- dropped unlinked row (NIL): 'f_u,m' — extend the ontology if this is a real PK parameter (source ['Paolillo_2025_table_p25_1:row8:col1'])
- salvaged Q57 ('elimination half-life'=15.7) from results prose — parameter table was unreadable
- implicit units: 'Vₘₐₓ (nmol/min/mg protein)' — the LLM proposed 'nmol/min/mg protein', whose dimension does not fit Q305; left unset
- implicit units: 'Cl_int. in vitro (μl/min/mg protein)' — the LLM proposed 'μL/min/mg protein', whose dimension does not fit Q370; left unset
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Arecoline
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- toxin: 2 screen link(s) set aside — the record holds only half-lives / rate constants, a retention function
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- template fit: none — other model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=other; 8/8 row label(s) assigned, 14 linked by role; re-tagged Arecoline→parent ×6, Guvacoline→parent ×6, Arecoline→Arecaidine ×6, Guvacoline→Arecaidine ×6
- molar mass: none of 1 PubChem candidate(s) is 'Guvacine' (LLM) — left in mass units
- molar mass: none found for 'Guvacine' — its concentrations stay mass-only
- skipped review gap-fill of V2: primary is RETENTION (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is RETENTION (peripheral family needs ≥2C)
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- no LLM table selection; kept 2 deterministically-scored parameter table(s)

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 7 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q1 | fail | [mass] / [length] ** 3 | mM ([substance] / [length] ** 3) | ['Paolillo_2025_table_p25_1:row1:col1', 'Paolillo_2025_table_p25_1:row10:col1'] |
| C5_dimension_Q25 | pass | [length] ** 3 / [time] |  | ['Paolillo_2025_table_p25_1:row5:col1'] |
| C5_unit_missing_Q305 | fail | 1 / [time] | nmol/min/mg protein | ['Paolillo_2025_table_p25_1:row2:col1', 'Paolillo_2025_table_p25_1:row11:col1'] |
| C5_unit_missing_Q370 | fail | [length] ** 3 / [time] | μl/min/mg protein | ['Paolillo_2025_table_p25_1:row3:col1', 'Paolillo_2025_table_p25_1:row12:col1'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Barecoline%5D%20Arecoline_Paolillo2025_reference&amp;body=Drug%3A%20arecoline%0ARecord%3A%20Arecoline_Paolillo2025_reference%0APaper%3A%20Paolillo_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_arecoline%2FArecoline_Paolillo2025_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 13:57 UTC</sub>
