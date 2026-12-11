<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N05A&quot;,&quot;href&quot;:&quot;atc/N05A.md&quot;},{&quot;label&quot;:&quot;cariprazine&quot;,&quot;href&quot;:&quot;drugs/drug_cariprazine/&quot;},{&quot;label&quot;:&quot;Periclou_2021 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;pd_Periclou_2020_PANSS_total&quot;,&quot;label&quot;:&quot;Periclou_2020 \u00b7 PANSS total&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_cariprazine/pd_Periclou_2020_PANSS_total.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Periclou_2020_YMRS_total&quot;,&quot;label&quot;:&quot;Periclou_2020 \u00b7 YMRS total&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_cariprazine/pd_Periclou_2020_YMRS_total.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Girgis_2016_OCC_D2&quot;,&quot;label&quot;:&quot;Girgis_2016 \u00b7 OCC_D2&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_cariprazine/pd_Girgis_2016_OCC_D2.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Girgis_2016_OCC_D3&quot;,&quot;label&quot;:&quot;Girgis_2016 \u00b7 OCC_D3&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_cariprazine/pd_Girgis_2016_OCC_D3.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# cariprazine — `Cariprazine_Periclou2021_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The model does not reproduce the paper's terminal half-life (paper 242, model 9); t3_param_coverage (+1 more).

<div class="pk-model-meta" hidden drug="cariprazine" model-id="Cariprazine_Periclou2021_reference" status="needs_review" stale="false" population="adults with schizophrenia or bipolar mania" measured-compound="cariprazine" parameterization="apparent" topology="general_linear"></div>

## Citation
Periclou A, Phillips L, Ghahramani P, Kapás M, Carrothers T, Khariton T. Population Pharmacokinetics of Cariprazine and its Major Metabolites. European journal of drug metabolism and pharmacokinetics 46(1):53–69 (2021).
  ·  DOI: [10.1007/s13318-020-00650-4](https://doi.org/10.1007/s13318-020-00650-4)

## Population and dosing

**Population:** adults with schizophrenia or bipolar mania · condition schizophrenia or bipolar I disorder (manic episodes) · age group adult · n = 2199.

**Dosing:** 1.5, 6 mg, oral, multiple, every 24 h.

## Model

**Structure:** 2-compartment general linear model (non-mammillary edges) — template `PK_General_Linear`.  
**Parameterization:** V1/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 6 extracted.  
**Availability:** Model available in **Models**; browser simulation unavailable.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kabs_cariprazine cl_cariprazine v1_f_cariprazine q_cariprazine v2_cariprazine v1_cariprazine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Ka First-order absorption rate constant | kabs | 0.352 | h−1 |
| CL/F Apparent elimination clearance | CL | 21.5 | l/h |
| VC/F Apparent central volume | V1/F | 266 | l |
| Q3/F Apparent first distribution clearance | Q | 0.431 | l/h |
| VP1/F Apparent first peripheral volume | V2 | 149 | l |
| DVC/F Apparent DCAR central volume | V1 | 128 | l |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_cariprazine/Cariprazine_Periclou2021_reference/Cariprazine_Periclou2021_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.133). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's terminal half-life (paper 242, model 9); t3_param_coverage (+1 more).**

Simulated as the paper dosed it, the model's terminal half-life differs from the value the paper reports by more than the tolerance. Extracted — cariprazine: kabs 0.352 h−1, CL 21.5 l/h, V1/F 266 l, Q 0.431 l/h, V2 149 l, V1 128 l.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the links between molecules: this record has cariprazine → desmethyl-cariprazine (dcar) (metabolism); desmethyl-cariprazine (dcar) → didesmethyl-cariprazine (ddcar) (metabolism), the second reading cariprazine → desmethyl-cariprazine (metabolism); desmethyl-cariprazine → didesmethyl-cariprazine (metabolism); it also differs on 12 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Ka First-order absorption rate constant | `Q49` · kabs | 0.352 | h−1 | 9.778e-05 | 1/s | 1/h | boundary (0.8) | Periclou_2021:results_prose |
| CL/F Apparent elimination clearance | `Q22` · CL | 21.5 | l/h | 5.972e-06 | m3/s | L/h | boundary (0.8) | Periclou_2021:results_prose |
| VC/F Apparent central volume | `Q290` · V1/F | 266 | l | 0.266 | m3 | L | boundary (0.8) | Periclou_2021:results_prose |
| Q3/F Apparent first distribution clearance | `Q30` · Q | 0.431 | l/h | 1.197e-07 | m3/s | L/h | boundary (0.8) | Periclou_2021:results_prose |
| VP1/F Apparent first peripheral volume | `Q64` · V2 | 149 | l | 0.149 | m3 | L | boundary (0.8) | Periclou_2021:results_prose |
| DVC/F Apparent DCAR central volume | `Q63` · V1 | 128 | l | 0.128 | m3 | L | boundary (0.8) | Periclou_2021:results_prose |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)

**Interpretation flags:**
- dropped value-less row: 'DUR'
- dropped value-less row: 'Ka'
- dropped value-less row: 'CL/F'
- dropped value-less row: 'Power of WTKG'
- dropped value-less row: 'Proportional shift for race = black'
- dropped value-less row: 'Proportional shift for race = Asiand'
- dropped value-less row: 'Proportional shift for race = Japanesed'
- dropped value-less row: 'VC/F'
- dropped unlinked row (NIL): 'Proportional shift for first dose' — extend the ontology if this is a real PK parameter (source ['Tab2:row10:col1', 'Tab2:row13:col1', 'Tab2:row26:col1', 'Tab2:row30:col1'])
- dropped value-less row: 'Q3/F'
- dropped value-less row: 'VP1/F'
- dropped value-less row: 'Q4/F'
- dropped value-less row: 'VP2/F'
- dropped value-less row: 'DCL/F'
- dropped value-less row: 'Proportional shift for sex = female'
- dropped value-less row: 'DVC/F'
- dropped value-less row: 'DQ/F'
- dropped value-less row: 'DVP/F'
- dropped value-less row: 'DDCL/F'
- dropped value-less row: 'DDVC/F'
- dropped value-less row: 'DDQ/F'
- dropped value-less row: 'DDVP/F'
- dropped value-less row: 'DDKtr'
- salvaged Q49 ('Ka First-order absorption rate constant'=0.352) from results prose — parameter table was unreadable
- salvaged Q22 ('CL/F Apparent elimination clearance'=21.5) from results prose — parameter table was unreadable
- salvaged Q290 ('VC/F Apparent central volume'=266) from results prose — parameter table was unreadable
- salvaged Q30 ('Q3/F Apparent first distribution clearance'=0.431) from results prose — parameter table was unreadable
- salvaged Q64 ('VP1/F Apparent first peripheral volume'=149) from results prose — parameter table was unreadable
- salvaged Q63 ('DVC/F Apparent DCAR central volume'=128) from results prose — parameter table was unreadable
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=cariprazine
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: 2 first-order transfer(s) across 3 compounds → general_linear
- template fit: none — a metabolite is formed from another metabolite (a chain)
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=compartmental; 23/23 row label(s) assigned, 16 linked by role; re-tagged parent→desmethyl-cariprazine (DCAR) ×5, parent→didesmethyl-cariprazine (DDCAR) ×5
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- unparsed cell Tab2:row2:col2 = '2.57 (2.35, 2.79)'
- unparsed cell Tab2:row3:col1 = 'First-order absorption rate constant (h−1)'
- unparsed cell Tab2:row3:col2 = '0.352 (0.32, 0.39)'
- unparsed cell Tab2:row3:col4 = '118% CVb (99.5, 138)'
- unparsed cell Tab2:row4:col2 = '21.5 (21.1, 21.8)'
- unparsed cell Tab2:row4:col4 = '32.4% CV (30.7, 33.9)'
- unparsed cell Tab2:row5:col1 = '0.0946 (0.0341, 0.161)'
- unparsed cell Tab2:row6:col1 = '− 0.0907 (− 0.114, − 0.0639)'
- unparsed cell Tab2:row7:col1 = '− 0.178 (− 0.211, − 0.142)'
- unparsed cell Tab2:row8:col1 = '− 0.111 (− 0.178, − 0.0401)'
- unparsed cell Tab2:row9:col2 = '266 (241, 288)'
- unparsed cell Tab2:row9:col4 = '109% CVb (90.2, 125)'
- unparsed cell Tab2:row11:col1 = '1.66 (1.40, 1.96)'
- unparsed cell Tab2:row19:col2 = '77.3 (75.3, 79.4)'
- unparsed cell Tab2:row19:col4 = '42.4% CV (40.7, 44.1)'
- unparsed cell Tab2:row20:col1 = '0.578 (0.488, 0.648)'
- unparsed cell Tab2:row21:col1 = '0.249 (0.203, 0.292)'
- unparsed cell Tab2:row22:col1 = '− 0.0861 (− 0.135, − 0.0432)'
- unparsed cell Tab2:row23:col1 = '− 0.145 (− 0.218, − 0.0574)'
- unparsed cell Tab2:row24:col1 = '− 0.160 (− 0.190, − 0.130)'
- unparsed cell Tab2:row25:col2 = '128 (106, 150)'
- unparsed cell Tab2:row25:col4 = '115% CVb (103, 130)'
- unparsed cell Tab2:row27:col1 = '1.18 (0.604, 1.74)'
- unparsed cell Tab2:row28:col2 = '78.5 (60.9, 105)'
- unparsed cell Tab2:row29:col2 = '347 (292, 411)'
- unparsed cell Tab2:row32:col2 = '9.24 (8.93, 9.57)'
- unparsed cell Tab2:row32:col4 = '57.4% CV (54.3, 60.3)'
- unparsed cell Tab2:row37:col2 = '1310 (1260, 1360)'
- unparsed cell Tab2:row37:col4 = '77.8% CV (73.0, 82.7)'
- unparsed cell Tab2:row44:col1 = 'Rate constant delaying DDCAR formation (h−1)'
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.133 (2/15 fields) | 13 |

<details><summary>13 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['cariprazine', 'desmethyl-cariprazine (dcar)', 'metabolism'], ['desmethyl-cariprazine (dcar)', 'didesmethyl-cariprazine (ddcar)', 'metabolism']] | [['cariprazine', 'desmethyl-cariprazine', 'metabolism'], ['desmethyl-cariprazine', 'didesmethyl-cariprazine', 'metabolism']] | mismatch |
| `gpt-oss-120b` | `model.parameterization` | apparent | mechanistic | mismatch |
| `gpt-oss-120b` | `parameters[cl/f apparent elimination clearance]` | 21.5 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[dvc/f apparent dcar central volume]` | 128 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[effective t1/2]` |  |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[ka first-order absorption rate constant]` | 0.352 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[kafirst-order absorption rate constant]` |  | 0.352 | only_one_extracted |
| `gpt-oss-120b` | `parameters[q3/f apparent first distribution clearance]` | 0.431 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[q3/fapparent first distribution clearance]` |  | 0.431 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vc/f apparent central volume]` | 266 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vc/fapparent central volume e]` |  | 266 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vp1/f apparent first peripheral volume]` | 149 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vp1/fapparent first peripheral volume]` |  | 149 | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | ratio | tol | source |
|---|---|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |  |  |
| C0b_disposition_core | pass |  |  |  |  |  |
| C0c_disposition_complete | pass |  |  |  |  |  |
| C1_half_life_beta | pass | 10.1 | 8.576 | 0.8491 | 0.25 | reported t½β |
| C7_apparent_coherence | pass |  |  |  |  |  |
| C8_topology | pass |  |  |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 21.5 L/h |  |  | ['Periclou_2021:results_prose'] |
| C9_phys_window_Q290 | pass | volume within physiological range | 266 L |  |  | ['Periclou_2021:results_prose'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 128 L |  |  | ['Periclou_2021:results_prose'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 149 L |  |  | ['Periclou_2021:results_prose'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_apparent_invariant |  | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_output_variable |  | pass | C_central (measured=cariprazine) | C_central |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | fail | 6 scholar param(s) emitted or defaulted | 3 covered |  | neither emitted nor in defaulted[]: ['V1/F', 'V2', 'V1'] |
| T3_rate_constant_conversion |  | pass | Kfm (rate_constant) → CL = k·V | no explicit k·V edge found in model |  | rate constant must not be used raw as a clearance |
| T3_topology_template |  | pass | general_linear → PK_General_Linear* | PK_General_Linear |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | fail | no second reader contradicts | verdict disputed; agreement 0.133 (2 of 15 compared fields agree, 11 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.133 | cross-check contradicted by a second reader: verdict disputed; agreement 0.133 (2 of 15 compared fields agree, 11 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |
| T1_t_half_beta | reference | fail | 242.4 | 8.998 | 0.0371 | reported 10.1 days→SI vs simulated h |
| T1_t_half_beta | reference | fail | 141.6 | 8.998 | 0.0635 | reported 5.9 days→SI vs simulated h |
| T1_t_half_beta | reference | fail | 458.4 | 8.998 | 0.0196 | reported 19.1 days→SI vs simulated h |
| T1_t_half_beta | reference | fail | 453.6 | 8.998 | 0.0198 | reported 18.9 days→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 36 | 8.998 | 0.2499 | reported 1.5 days→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 36 | 8.998 | 0.2499 | reported 1.5 days→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 168 | 8.998 | 0.0536 | reported 7.0 days→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 139.2 | 8.998 | 0.0646 | reported 5.8 days→SI vs simulated h |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_cariprazine/Cariprazine_Periclou2021_reference/Cariprazine_Periclou2021_reference_modelica.zip" download>Cariprazine_Periclou2021_reference_modelica.zip</a> <span class="pk-size">(5.0 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td><code>.fmu</code> + fmpy driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_cariprazine/Cariprazine_Periclou2021_reference/Cariprazine_Periclou2021_reference_matlab.zip" download>Cariprazine_Periclou2021_reference_matlab.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_cariprazine/Cariprazine_Periclou2021_reference/Cariprazine_Periclou2021_reference_matlab_simbio.zip" download>Cariprazine_Periclou2021_reference_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_cariprazine/Cariprazine_Periclou2021_reference/Cariprazine_Periclou2021_reference_sbml.zip" download>Cariprazine_Periclou2021_reference_sbml.zip</a> <span class="pk-size">(2.9 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_cariprazine/Cariprazine_Periclou2021_reference/Cariprazine_Periclou2021_reference_cellml.zip" download>Cariprazine_Periclou2021_reference_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_cariprazine/Cariprazine_Periclou2021_reference/Cariprazine_Periclou2021_reference_nlmixr2.zip" download>Cariprazine_Periclou2021_reference_nlmixr2.zip</a> <span class="pk-size">(2.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## How to cite

**Source paper** (the parameters are its): Periclou A, Phillips L, Ghahramani P, Kapás M, Carrothers T, Khariton T. Population Pharmacokinetics of Cariprazine and its Major Metabolites. European journal of drug metabolism and pharmacokinetics 46(1):53–69 (2021). [doi:10.1007/s13318-020-00650-4](https://doi.org/10.1007/s13318-020-00650-4)

**This record:** Pharmacolibrary, model `Cariprazine_Periclou2021_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_cariprazine/Cariprazine_Periclou2021_reference>

```bibtex
@misc{pharmacolibrary_CariprazinePericlou2021reference,
  title  = {{Pharmacolibrary model Cariprazine_Periclou2021_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_cariprazine/Cariprazine_Periclou2021_reference},
  note   = {Parameters from doi:10.1007/s13318-020-00650-4},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no shared WebAssembly template. The **Models** tab provides the record-specific FMI archive._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcariprazine%5D%20Cariprazine_Periclou2021_reference&amp;body=Drug%3A%20cariprazine%0ARecord%3A%20Cariprazine_Periclou2021_reference%0APaper%3A%20Periclou_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_cariprazine%2FCariprazine_Periclou2021_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-06 15:24 UTC</sub>
