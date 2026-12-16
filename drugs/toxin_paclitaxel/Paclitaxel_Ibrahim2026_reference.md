<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Paclitaxel&quot;,&quot;href&quot;:&quot;drugs/toxin_paclitaxel/&quot;},{&quot;label&quot;:&quot;Ibrahim_2026 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Paclitaxel_Fujita1994_reference&quot;,&quot;label&quot;:&quot;Fujita_1994_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_paclitaxel/Paclitaxel_Fujita1994_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Paclitaxel — `Paclitaxel_Ibrahim2026_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 0.95).">rat</span>

> C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q56 unit mg/hr ([mass] / [time]) vs [time]; Q66 unit mL/hr ([length] ** 3 / [time]) vs [mass] / [time]; Q310 unit mg ([mass]) vs [time].

<div class="pk-model-meta" hidden drug="Paclitaxel" model-id="Paclitaxel_Ibrahim2026_reference" status="rejected" stale="false" population="rats (male, de novo and previously reported rodent data)" measured-compound="Paclitaxel (total" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
Ibrahim EIK, Girdenyté M, Hu Y, Di Cesare Mannelli L, Balayssac D, Busserolles J et al. Evaluation of sNfL as a Biomarker for Paclitaxel-Induced Peripheral Neurotoxicity Through an Integrated PKPD Model. Pharmaceutical research 43(4):1071-1088 (2026).
  ·  DOI: [10.1007/s11095-026-04053-z](https://doi.org/10.1007/s11095-026-04053-z)

## Population and dosing

**Population:** rats (male, de novo and previously reported rodent data) · condition paclitaxel-induced peripheral neurotoxicity (single and repeated IV dosing) · age group adult.

**Dosed compound ≠ measured compound:** dosed Paclitaxel (PTX) with Cremophor EL vehicle, measured Paclitaxel (total.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 0.95).

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 19 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_paclitaxel_total q_paclitaxel_total v1_paclitaxel_total v2_paclitaxel_total tmax_paclitaxel_total km_paclitaxel_total q2_paclitaxel_total vmax_paclitaxel_total fu_paclitaxel_total fab_paclitaxel_total kp_paclitaxel_total bmax_paclitaxel_total kd_paclitaxel_total cmax_paclitaxel_total auc_paclitaxel_total kuptake_paclitaxel_total d1_paclitaxel_total v_paclitaxel_total equation_variable_paclitaxel_total a2_paclitaxel_total"></div>

| label | parameter | value | unit |
|---|---|---|---|
| CLPTX,c | CL | 1.07 |  |
| QPTX,p | Q | 16.8 | L/hr |
| VPTX,c | V1 | 0.559 |  |
| VPTX,p | V2 | 7.49 | L |
| Tmax | tmax | 0.547 | mg/hr |
| Kmt | Km | 0.101 | µg/L |
| QCrEL,p2 | Q2 | 0.479 | L/hr |
| Vmax | Vmax | 0.175 | mL/hr |
| fu | fu | 0.069 | - |
| fCrEL | Fab | 0.525 | - |
| Kp,uu,DRG | Kp | 4.25 | - |
| Bmax,DRG,initial | Bmax | 0.287 | mg/L§ |
| KdDRG | KD | 0.353 | µg/L |
| MAXDRG | Cmax | 14.9 | - |
| AUC50,DRG | AUC | 97.9 | mg ∙ hr/L |
| hDRG | kuptake | 2.76 | - |
| WTDRG | D1 | 40 | mg |
| VECF,DRG | V | 0.2 | mL/g tissue |
| SLPPN | equation variable | 0.0194 | L/mg/hr |
| WTPN | A2 | 2781 | mg |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_paclitaxel/Paclitaxel_Ibrahim2026_reference/Paclitaxel_Ibrahim2026_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.406). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 0.95).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q56 unit mg/hr ([mass] / [time]) vs [time]; Q66 unit mL/hr ([length] ** 3 / [time]) vs [mass] / [time]; Q310 unit mg ([mass]) vs [time].**

No model template covers this structure. Extracted — paclitaxel: CL 1.07, Q 16.8 L/hr, V1 0.559, V2 7.49 L, tmax 0.547 mg/hr, Km 0.101 µg/L, Q2 0.479 L/hr, Vmax 0.175 mL/hr, … (+11).

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has Paclitaxel (PTX) with Cremophor EL vehicle, the second reading Paclitaxel; it also differs on 18 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| CLPTX,c | `Q22` · CL | 1.07 |  |  |  |  | llm (0.6) | Tab3:row2:col3 |
| QPTX,p | `Q30` · Q | 16.8 | L/hr | 4.667e-06 | m3/s | l/h | llm (0.6) | Tab3:row3:col3 |
| VPTX,c | `Q63` · V1 | 0.559 |  |  |  |  | llm (0.6) | Tab3:row4:col3 |
| VPTX,p | `Q64` · V2 | 7.49 | L | 0.00749 | m3 | l | llm (0.6) | Tab3:row5:col3 |
| Tmax | `Q56` · tmax | 0.547 | mg/hr |  |  | mg/h | exact (1) | Tab3:row6:col3 |
| Kmt | `Q1` · Km | 0.101 | µg/L | 1.01e-07 | kg/m3 | µg/l | llm (0.6) | Tab3:row7:col3 |
| QCrEL,p2 | `Q99` · Q2 | 0.479 | L/hr | 1.331e-07 | m3/s | l/h | llm (0.6) | Tab3:row9:col3 |
| Vmax | `Q66` · Vmax | 0.175 | mL/hr |  |  | ml/h | special_case (0.95) | Tab3:row13:col3 |
| fu | `Q46` · fu | 0.069 | - | 0.069 |  | - | exact (1) | Tab3:row18:col3 |
| fCrEL | `Q40` · Fab | 0.525 | - | 0.525 |  | - | llm (0.6) | Tab3:row19:col3 |
| Kp,uu,DRG | `Q410` · Kp | 4.25 | - |  |  | - | llm_confirmed (0.6) | Tab3:row21:col3 |
| Bmax,DRG,initial | `Q332` · Bmax | 0.287 | mg/L§ |  |  | mg/l§ | llm_confirmed (0.6) | Tab3:row24:col3 |
| KdDRG | `Q331` · KD | 0.353 | µg/L | 3.53e-07 | kg/m3 | µg/l | llm (0.6) | Tab3:row25:col3 |
| MAXDRG | `Q32` · Cmax | 14.9 | - |  |  | - | llm (0.6) | Tab3:row26:col3 |
| AUC50,DRG | `Q88` · AUC | 97.9 | mg ∙ hr/L | 352.4 | kg*s/m3 | (h·mg)/l | llm (0.6) | Tab3:row27:col3 |
| hDRG | `Q349` · kuptake | 2.76 | - |  |  | - | llm (0.6) | Tab3:row28:col3 |
| WTDRG | `Q310` · D1 | 40 | mg |  |  | mg | llm (0.6) | Tab3:row29:col3 |
| VECF,DRG | `Q61` · V | 0.2 | mL/g tissue |  |  | ml/(g·tissue) | llm (0.6) | Tab3:row30:col3 |
| SLPPN | `Q900` · equation variable | 0.0194 | L/mg/hr |  |  | l/(h·mg) | llm (0.6) | Tab3:row39:col3 |
| WTPN | `Q416` · A2 | 2781 | mg |  |  | mg | llm (0.6) | Tab3:row40:col3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- conflicting source units for 'CLPTX,c': [{'unit': 'L/hr', 'source': 'Tab3:row2:col2', 'scope': 'unit_column'}, {'unit': 'c', 'source': 'Tab3:row2:col0', 'scope': 'label'}]
- conflicting source units for 'VPTX,c': [{'unit': 'L', 'source': 'Tab3:row4:col2', 'scope': 'unit_column'}, {'unit': 'c', 'source': 'Tab3:row4:col0', 'scope': 'label'}]
- conflicting source units for 'VCrEl,c': [{'unit': 'L', 'source': 'Tab3:row10:col2', 'scope': 'unit_column'}, {'unit': 'c', 'source': 'Tab3:row10:col0', 'scope': 'label'}]
- conflicting source units for 'Kp,uu,PN': [{'unit': '-', 'source': 'Tab3:row34:col2', 'scope': 'unit_column'}, {'unit': 'PN', 'source': 'Tab3:row34:col0', 'scope': 'label'}]
- conflicting source units for 'Kp,uu,cell,PN': [{'unit': '-', 'source': 'Tab3:row35:col2', 'scope': 'unit_column'}, {'unit': 'PN', 'source': 'Tab3:row35:col0', 'scope': 'label'}]
- conflicting source units for 'VECF,PN': [{'unit': 'mL/g tissue', 'source': 'Tab3:row41:col2', 'scope': 'unit_column'}, {'unit': 'PN', 'source': 'Tab3:row41:col0', 'scope': 'label'}]
- conflicting source units for 'VICF,PN': [{'unit': 'mL/g tissue', 'source': 'Tab3:row42:col2', 'scope': 'unit_column'}, {'unit': 'PN', 'source': 'Tab3:row42:col0', 'scope': 'label'}]
- unit_dimension_mismatch: 'Tmax' → Q56 (unit '[mass] / [time]' vs ontology '[time]') — route to review
- dropped duplicate Q30 ('QCrEL,p1', value '1.17') — already have one for this compound
- dropped duplicate Q63 ('VCrEl,c', value '4.54') — already have one for this compound
- dropped duplicate Q64 ('VCrEl,p1', value '1.32') — already have one for this compound
- dropped duplicate Q64 ('VCrEl,p2', value '3.53') — already have one for this compound
- unit_dimension_mismatch: 'Vmax' → Q66 (unit '[length] ** 3 / [time]' vs ontology '[mass] / [time]') — route to review
- unit_dimension_mismatch: 'KmCrEL' → Q1 (unit '[length] ** 3 / [time]' vs ontology '[mass] / [length] ** 3') — route to review
- dropped duplicate Q1 ('KmCrEL', value '2.57') — already have one for this compound
- dropped PD-category row 'Bslope,CrEL' → Q335 (slope, category G13) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Tab3:row15:col3'])
- unit_dimension_unknown: '-' (fu)
- unit_dimension_unknown: '-' (Fab)
- unit_dimension_unknown: '-' (Kp)
- dropped duplicate Q410 ('Kp,uu,cell,DRG', value '1.45') — already have one for this compound
- dropped duplicate Q22 ('CLout,BDB', value '0.577') — already have one for this compound
- unit_dimension_unknown: 'mg/L§' (Bmax)
- unit_dimension_unknown: '-' (Cmax)
- unit_dimension_unknown: '-' (kuptake)
- unit_dimension_mismatch: 'WTDRG' → Q310 (unit '[mass]' vs ontology '[time]') — route to review
- unit_dimension_unknown: 'mL/g tissue' (V)
- unit_dimension_unknown: 'mL/g tissue' (Kp)
- dropped duplicate Q410 ('VICF,DRG', value '0.8') — already have one for this compound
- dropped duplicate Q410 ('Kp,uu,PN', value '4.48') — already have one for this compound
- dropped duplicate Q410 ('Kp,uu,cell,PN', value '0.55') — already have one for this compound
- dropped duplicate Q22 ('CLout,BNB', value '772.5') — already have one for this compound
- dropped duplicate Q332 ('Bmax,PN,initial', value '0.144') — already have one for this compound
- dropped duplicate Q331 ('KdPN', value '0.353') — already have one for this compound
- dropped duplicate Q900 ('VECF,PN', value '0.5') — already have one for this compound
- dropped duplicate Q900 ('VICF,PN', value '0.5') — already have one for this compound
- dropped duplicate Q410 ('Kp,uu,BRN', value '0.032') — already have one for this compound
- dropped duplicate Q410 ('Kp,uu,cell,BRN', value '11.2') — already have one for this compound
- dropped duplicate Q30 ('CLout,BBB', value '23.7') — already have one for this compound
- dropped duplicate Q30 ('Qend,BRN', value '6.47') — already have one for this compound
- dropped duplicate Q61 ('Vend,BRN', value '3.23') — already have one for this compound
- dropped duplicate Q332 ('Bmax,BRN,initial', value '0.0259') — already have one for this compound
- dropped duplicate Q331 ('KdBRN', value '4.208') — already have one for this compound
- dropped unlinked row (NIL): 'MAXBRN' — extend the ontology if this is a real PK parameter (source ['Tab3:row52:col3'])
- dropped duplicate Q88 ('AUC50,BRN', value '97.9') — already have one for this compound
- unit_dimension_unknown: '-' (equation variable)
- dropped duplicate Q900 ('hBRN', value '2.76') — already have one for this compound
- dropped duplicate Q410 ('VECF,BRN', value '0.2') — already have one for this compound
- dropped duplicate Q410 ('VICF,BRN', value '0.8') — already have one for this compound
- implicit units: LLM call failed (JSONDecodeError: Extra data: line 6 column 4 (char 419)) — units left missing
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Paclitaxel (total
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: prose indicates saturable/MM/TMDD/time-varying kinetics — manual_model_class
- status held at "Needs review" — not promoted
- molar mass: none found for 'Paclitaxel (total' — its concentrations stay mass-only

**Extraction notes:**
- table Tab3: conflicting_units
- table Tab3: unbound_uncertainty
- table Tab3: unparsed_numeric_cell
- LLM selected parameter table(s) 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.406 (13/32 fields) | 19 |

<details><summary>19 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['paclitaxel', 'tubulin (ptx-tubulin complex)', 'binding (capacity-limited)'], ['nfl', 'serum/csf', 'turnover driver from ptx-tubulin complex exposure']] | [] | mismatch |
| `gpt-oss-120b` | `parameters[auc50,brn]` |  | 97.9 | only_one_extracted |
| `gpt-oss-120b` | `parameters[auc50,drg].parameter_id` | Q88 | Q19 | mismatch |
| `gpt-oss-120b` | `parameters[fcrel]` | 0.525 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[hdrg]` | 2.76 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[kmcrel]` |  | 2.57 | only_one_extracted |
| `gpt-oss-120b` | `parameters[kmt].parameter_id` | Q1 | Q75 | mismatch |
| `gpt-oss-120b` | `parameters[maxbrn]` |  | 14.9 | only_one_extracted |
| `gpt-oss-120b` | `parameters[maxdrg]` | 14.9 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[qcrel,p2]` | 0.479 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[qend,brn]` |  | 6.47 | only_one_extracted |
| `gpt-oss-120b` | `parameters[qptx,p]` | 16.8 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[slppn].parameter_id` | Q900 | Q3 | mismatch |
| `gpt-oss-120b` | `parameters[vecf,drg]` | 0.2 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vptx,p].parameter_id` | Q64 | Q61 | mismatch |
| `gpt-oss-120b` | `parameters[wtdrg]` | 40 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[wtpn]` | 2781 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | Paclitaxel (PTX) with Cremophor EL vehicle | Paclitaxel | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | Paclitaxel (total | Paclitaxel | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 19 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q1 | pass | [mass] / [length] ** 3 |  | ['Tab3:row7:col3'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Tab3:row3:col3'] |
| C5_dimension_Q310 | fail | [time] | mg ([mass]) | ['Tab3:row29:col3'] |
| C5_dimension_Q331 | pass | [mass] / [length] ** 3 |  | ['Tab3:row25:col3'] |
| C5_dimension_Q56 | fail | [time] | mg/hr ([mass] / [time]) | ['Tab3:row6:col3'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Tab3:row5:col3'] |
| C5_dimension_Q66 | fail | [mass] / [time] | mL/hr ([length] ** 3 / [time]) | ['Tab3:row13:col3'] |
| C5_dimension_Q88 | pass | [mass] * [time] / [length] ** 3 |  | ['Tab3:row27:col3'] |
| C5_dimension_Q99 | pass | [length] ** 3 / [time] |  | ['Tab3:row9:col3'] |
| C5_unit_missing_Q22 | fail | [length] ** 3 / [time] |  | ['Tab3:row2:col3'] |
| C5_unit_missing_Q32 | fail | [mass] / [length] ** 3 | - | ['Tab3:row26:col3'] |
| C5_unit_missing_Q349 | fail | 1 / [time] | - | ['Tab3:row28:col3'] |
| C5_unit_missing_Q61 | fail | [length] ** 3 | mL/g tissue | ['Tab3:row30:col3'] |
| C5_unit_missing_Q63 | fail | [length] ** 3 |  | ['Tab3:row4:col3'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 1.07 | ['Tab3:row2:col3'] |
| C8_topology | fail |  |  |  |
| C9_phys_window_Q64 | pass | volume within physiological range | 7.49 L | ['Tab3:row5:col3'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpaclitaxel%5D%20Paclitaxel_Ibrahim2026_reference&amp;body=Drug%3A%20paclitaxel%0ARecord%3A%20Paclitaxel_Ibrahim2026_reference%0APaper%3A%20Ibrahim_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_paclitaxel%2FPaclitaxel_Ibrahim2026_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-05 23:01 UTC</sub>
