<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Itraconazole&quot;,&quot;href&quot;:&quot;drugs/toxin_itraconazole/&quot;},{&quot;label&quot;:&quot;Tian_2026 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Itraconazole — `Itraconazole_Tian2026_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--stale">stale</span>

> This record was reviewed on 2026-12-05 12:56 UTC (Rejected), but the paper was screened again on 2026-12-05 12:50 UTC, so that review may no longer match the record. Until it is reviewed again, the status shown comes from the automatic checks. C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q66 unit L/h ([length] ** 3 / [time]) vs [mass] / [time]; c8 unreachable/orphan compartment or unlinked metabolite.

<div class="pk-model-meta" hidden drug="Itraconazole" model-id="Itraconazole_Tian2026_reference" status="rejected" stale="true" population="healthy male volunteers" measured-compound="Itraconazole" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Tian G, Chen T, Li L, Wang Z, Yang H, Juan J et al. A Physiologically Based Pharmacokinetic Model to Predict Potential Drug-Drug Interactions of TPN171, a Novel Phosphodiesterase Type 5 Inhibitor. CPT: pharmacometrics & systems pharmacology 15(8):e70298 (2026).
  ·  DOI: [10.1002/psp4.70298](https://doi.org/10.1002/psp4.70298)

## Population and dosing

**Population:** healthy male volunteers · condition healthy · age group adult · n = 12.

**Dosing:** 5, 30 mg, oral, multiple.

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 9 extracted, plus 2 covariate effects.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="mw_tpn171 fu_tpn171 fm_itraconazole km_tpn171 vmax_tpn171 equation_variable_itraconazole fu_tissue_tpn171 fu_itraconazole theta_km_cyp3a4_tpn171 theta_vmax_cyp3a4_tpn171 v_itraconazole kabs_itraconazole"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Molecular weight (g/mol) | MW | 478.03 | g/mol |
| f up | fu | 6.4 | Fup |
| fmCYP3A4 | fm | 0.658 | h |
| P‐gp Km (mg/L) | Km | 3.02 | mg/L |
| P‐gp Vmax (pmol/min/mg protein) | Vmax | 1.1 | L/h |
| Itraconazole(ITZ) | equation variable | 0.0013 | ITZ |
| Fu enterocytes (fu,ent) | fu_tissue | 31.8 | fu,ent |
| Plasma protein binding (Fup) | fu | 2.74 | Fup |
| theta_km_cyp3a4 | theta_km_cyp3a4 | 36.1 |  |
| theta_vmax_cyp3a4 | theta_vmax_cyp3a4 | 12.56 |  |
| volume of distribution (Vd) | V | 0.7 | L/kg |
| rate of oral bioavailability (Ka) | kabs | 0.538 | h-1 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_itraconazole/Itraconazole_Tian2026_reference/Itraconazole_Tian2026_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--stale">stale</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.545). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q66 unit L/h ([length] ** 3 / [time]) vs [mass] / [time]; c8 unreachable/orphan compartment or unlinked metabolite.**

A reported unit could not be converted (fm, Vmax, equation variable and fu_tissue), so that value has no SI equivalent. Extracted — TPN171: MW 478 g/mol, fu 6.4 Fup, Km 3.02 mg/L, Vmax 1.1 L/h, fu_tissue 31.8 fu,ent; itraconazole: fm 0.658 h, fu 2.74 Fup.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has Itraconazole, the second reading TPN171; it also differs on 9 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Molecular weight (g/mol) | `Q374` · MW | 478.03 | g/mol | 0.478 |  | g/(m·ol) | exact (1) | psp470298-tbl-0001:row1:col1 |
| f up | `Q46` · fu | 6.4 | Fup | 0.064 |  | fup | llm (0.6) | psp470298-tbl-0001:row12:col1 |
| fmCYP3A4 | `Q45` · fm | 0.658 | h |  |  | h | llm (0.6) | psp470298-tbl-0001:row16:col1 |
| P‐gp Km (mg/L) | `Q1` · Km | 3.02 | mg/L | 0.00302 | kg/m3 | mg/l | llm_confirmed (0.6) | psp470298-tbl-0001:row20:col1 |
| P‐gp Vmax (pmol/min/mg protein) | `Q66` · Vmax | 1.1 | L/h |  |  | l/h | llm_confirmed (0.6) | psp470298-tbl-0001:row21:col1 |
| Itraconazole(ITZ) | `Q900` · equation variable | 0.0013 | ITZ |  |  | itz | llm (0.6) | Tian_2026_table_S1:row1:col1, Tian_2026_table_S1:row1:col2 |
| Fu enterocytes (fu,ent) | `Q413` · fu_tissue | 31.8 | fu,ent |  |  | fu | llm_corrected (0.6) | Tian_2026_table_S2:row17:col1, Tian_2026_table_S3:row10:col1, Tian_2026_table_S4:row10:col1 |
| Plasma protein binding (Fup) | `Q46` · fu | 2.74 | Fup |  |  | fup | llm_confirmed (0.6) | Tian_2026_table_S3:row8:col1, Tian_2026_table_S4:row8:col1 |
| theta_km_cyp3a4 | `Q900` · theta_km_cyp3a4 | 36.1 |  |  |  |  |  | psp470298-tbl-0001:row17:col1 |
| theta_vmax_cyp3a4 | `Q900` · theta_vmax_cyp3a4 | 12.56 |  |  |  |  |  | psp470298-tbl-0001:row18:col1 |
| volume of distribution (Vd) | `Q61` · V | 0.7 | L/kg | 0.049 | m3 | L | review_gapfill (0.7) | Bury_2021:review |
| rate of oral bioavailability (Ka) | `Q49` · kabs | 0.538 | h-1 | 0.0001494 | 1/s | 1/h | review_gapfill (0.7) | Bury_2021:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

### Unresolved rows _(no Q-code or no value — not parameters)_

| label (paper) | Q-code | link |
|---|---|---|
| CLsys | Q22 | llm |

## Departures & gaps

**Interpretation flags:**
- column 'source' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped unlinked row (NIL): 'log P' — extend the ontology if this is a real PK parameter (source ['psp470298-tbl-0001:row2:col1'])
- dropped unlinked row (NIL): 'Solubilization ratio' — extend the ontology if this is a real PK parameter (source ['psp470298-tbl-0001:row5:col1'])
- dropped unlinked row (NIL): 'Precipitation time (s)' — extend the ontology if this is a real PK parameter (source ['psp470298-tbl-0001:row6:col1'])
- dropped unlinked row (NIL): 'Particle density (g/mL)' — extend the ontology if this is a real PK parameter (source ['psp470298-tbl-0001:row8:col1'])
- dropped unlinked row (NIL): 'Human permeability (cm/s)' — extend the ontology if this is a real PK parameter (source ['psp470298-tbl-0001:row10:col1'])
- dropped unlinked row (NIL): 'Rbp' — extend the ontology if this is a real PK parameter (source ['psp470298-tbl-0001:row11:col1'])
- 'f up' → Q46: printed without a unit and above 1 — read as a percentage
- dropped unlinked row (NIL): 'f u, ent' — extend the ontology if this is a real PK parameter (source ['psp470298-tbl-0001:row13:col1'])
- unit_dimension_mismatch: 'P‐gp Vmax (pmol/min/mg protein)' → Q66 (unit '[length] ** 3 / [time]' vs ontology '[mass] / [time]') — route to review
- unit_dimension_unknown: 'ITZ' (equation variable)
- dropped unlinked row (NIL): 'Hydroxy-Itrconazole(OH-ITZ)' — extend the ontology if this is a real PK parameter (source ['Tian_2026_table_S1:row2:col1'])
- dropped unlinked row (NIL): 'Keto-Itraconazole(Keto-ITZ)' — extend the ontology if this is a real PK parameter (source ['Tian_2026_table_S1:row3:col1'])
- dropped unlinked row (NIL): 'N-desalkyl-Itraconazole(ND-ITZ)' — extend the ontology if this is a real PK parameter (source ['Tian_2026_table_S1:row4:col1'])
- dropped unlinked row (NIL): 'Rifampin' — extend the ontology if this is a real PK parameter (source ['Tian_2026_table_S1:row5:col1', 'Tian_2026_table_S1:row5:col2'])
- dropped unlinked row (NIL): 'Diltiazem' — extend the ontology if this is a real PK parameter (source ['Tian_2026_table_S1:row6:col1', 'Tian_2026_table_S1:row6:col2', 'Tian_2026_table_S1:row6:col3', 'Tian_2026_table_S1:row6:col4'])
- dropped unlinked row (NIL): 'N-demethyl Diltiazem' — extend the ontology if this is a real PK parameter (source ['Tian_2026_table_S1:row7:col1', 'Tian_2026_table_S1:row7:col3', 'Tian_2026_table_S1:row7:col4'])
- dropped unlinked row (NIL): 'Fluconazole' — extend the ontology if this is a real PK parameter (source ['Tian_2026_table_S1:row8:col1'])
- dropped unlinked row (NIL): 'Fluvoxamine' — extend the ontology if this is a real PK parameter (source ['Tian_2026_table_S1:row9:col1'])
- dropped unlinked row (NIL): 'Zanubrutinib' — extend the ontology if this is a real PK parameter (source ['Tian_2026_table_S1:row11:col1'])
- dropped unlinked row (NIL): 'logD at pH = 8.1' — extend the ontology if this is a real PK parameter (source ['Tian_2026_table_S2:row0:col1'])
- dropped unlinked row (NIL): 'Diffusion coefficient' — extend the ontology if this is a real PK parameter (source ['Tian_2026_table_S2:row1:col1', 'Tian_2026_table_S3:row1:col1', 'Tian_2026_table_S4:row1:col1'])
- dropped unlinked row (NIL): 'Reference solubility' — extend the ontology if this is a real PK parameter (source ['Tian_2026_table_S2:row3:col1', 'Tian_2026_table_S3:row3:col1', 'Tian_2026_table_S4:row3:col1'])
- dropped unlinked row (NIL): 'Solubility Factor' — extend the ontology if this is a real PK parameter (source ['Tian_2026_table_S2:row4:col1', 'Tian_2026_table_S3:row4:col1', 'Tian_2026_table_S4:row4:col1'])
- dropped unlinked row (NIL): 'Caco-2 Permeability (Papp)' — extend the ontology if this is a real PK parameter (source ['Tian_2026_table_S2:row6:col1'])
- dropped unlinked row (NIL): 'Human effective permeability (Peff)' — extend the ontology if this is a real PK parameter (source ['Tian_2026_table_S2:row7:col1', 'Tian_2026_table_S3:row6:col1', 'Tian_2026_table_S4:row6:col1'])
- dropped unlinked row (NIL): 'Particle radius' — extend the ontology if this is a real PK parameter (source ['Tian_2026_table_S2:row8:col1'])
- dropped unlinked row (NIL): 'Precipitate radius' — extend the ontology if this is a real PK parameter (source ['Tian_2026_table_S2:row9:col1'])
- dropped unlinked row (NIL): 'Drug particle density' — extend the ontology if this is a real PK parameter (source ['Tian_2026_table_S2:row10:col1'])
- dropped unlinked row (NIL): 'Mechanistic Precipitation Parameters' — extend the ontology if this is a real PK parameter (source ['Tian_2026_table_S2:row11:col1'])
- dropped unlinked row (NIL): 'Interfacial Tension' — extend the ontology if this is a real PK parameter (source ['Tian_2026_table_S2:row12:col1'])
- dropped unlinked row (NIL): 'Mean precipitation time' — extend the ontology if this is a real PK parameter (source ['Tian_2026_table_S2:row13:col1'])
- dropped duplicate Q46 ('Adjusted Fup', value '0.72754') — already have one for this compound
- unit_dimension_unknown: 'fu,ent' (fu_tissue)
- dropped unlinked row (NIL): 'logP' — extend the ontology if this is a real PK parameter (source ['Tian_2026_table_S3:row0:col1', 'Tian_2026_table_S4:row0:col1'])
- dropped unlinked row (NIL): 'Blood:plasma concentration ratio (Rbp)' — extend the ontology if this is a real PK parameter (source ['Tian_2026_table_S3:row7:col1', 'Tian_2026_table_S4:row7:col1'])
- unit_dimension_unknown: 'Fup' (fu)
- unit inherited for fu (Q46): 'Fup' from a same-Q-code sibling (this row's label had no unit)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Itraconazole
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: none — pbpk model — not a compartmental parent–metabolite model
- pharmacogenetic covariate 'theta_km_cyp3a4' (cyp3a4) — PGx domain
- pharmacogenetic covariate 'theta_vmax_cyp3a4' (cyp3a4) — PGx domain
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=pbpk; 42/42 row label(s) assigned, 2 linked by role; re-tagged parent→TPN171 ×41, parent→Hydroxy-Itraconazole ×1, parent→Keto-Itraconazole ×1, parent→N-desalkyl-Itraconazole ×1, parent→Rifampin ×2
- molar mass: no plausible PubChem entry for 'N-desalkyl-Itraconazole' ('N-desalkyl-Itraconazole') — left in mass units
- molar mass: none found for 'N-desalkyl-Itraconazole' — its concentrations stay mass-only
- gap-filled Q61 (V) from Bury_2021's review values (primary lacked it)
- skipped review gap-fill of V2: primary is GENERAL_LINEAR (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is GENERAL_LINEAR (peripheral family needs ≥2C)
- gap-filled Q49 (kabs) from Bury_2021's review values (primary lacked it)

**Extraction notes:**
- table psp470298-tbl-0001: unparsed_numeric_cell
- table Tian_2026_table_S1: unknown_column_role
- table Tian_2026_table_S1: units_need_context
- table Tian_2026_table_S1: ragged_grid
- companion parameter table S1 transcribed (25 record(s))
- table Tian_2026_table_S2: unparsed_numeric_cell
- companion parameter table S2 transcribed (14 record(s))
- table Tian_2026_table_S3: unparsed_numeric_cell
- companion parameter table S3 transcribed (9 record(s))
- table Tian_2026_table_S4: unparsed_numeric_cell
- companion parameter table S4 transcribed (9 record(s))
- no LLM table selection; kept 4 deterministically-scored parameter table(s)

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.545 (12/22 fields) | 10 |

<details><summary>10 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[blood:plasma concentration ratio]` |  | 0.57 | only_one_extracted |
| `gpt-oss-120b` | `parameters[fu enterocytes]` | 31.8 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[hydroxy-itrconazole]` |  | 0.0144 | only_one_extracted |
| `gpt-oss-120b` | `parameters[itraconazole]` | 0.0013 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[keto-itraconazole]` |  | 0.0014 | only_one_extracted |
| `gpt-oss-120b` | `parameters[mean precipitation time]` |  | 90000 | only_one_extracted |
| `gpt-oss-120b` | `parameters[n-desalkyl-itraconazole]` |  | 0.00038 | only_one_extracted |
| `gpt-oss-120b` | `parameters[plasma protein binding]` | 2.74 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | Itraconazole | TPN171 | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | Itraconazole | TPN171 | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 7 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C2_reference | pass |  |  |  |
| C5_dimension_Q1 | pass | [mass] / [length] ** 3 |  | ['psp470298-tbl-0001:row20:col1'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['psp470298-tbl-0001:row23:col1', 'psp470298-tbl-0001:row23:col2'] |
| C5_dimension_Q374 | pass | [mass] / [substance] |  | ['psp470298-tbl-0001:row1:col1'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Bury_2021:review'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Bury_2021:review'] |
| C5_dimension_Q66 | fail | [mass] / [time] | L/h ([length] ** 3 / [time]) | ['psp470298-tbl-0001:row21:col1'] |
| C8_topology | fail | ontology-linked transfer parameter on every edge | ['CYP3A4', 'CYP3A4', 'CYP3A4'] |  |
| C9_phys_window_Q61 | pass | volume within physiological range | 49 L | ['Bury_2021:review'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bitraconazole%5D%20Itraconazole_Tian2026_reference&amp;body=Drug%3A%20itraconazole%0ARecord%3A%20Itraconazole_Tian2026_reference%0APaper%3A%20Tian_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_itraconazole%2FItraconazole_Tian2026_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-05 12:50 UTC</sub>
