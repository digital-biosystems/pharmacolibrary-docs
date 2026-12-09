<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N03A&quot;,&quot;href&quot;:&quot;atc/N03A.md&quot;},{&quot;label&quot;:&quot;phenytoin&quot;,&quot;href&quot;:&quot;drugs/drug_phenytoin/&quot;},{&quot;label&quot;:&quot;Rao_2013_ACoP \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Phenytoin_Guk2017_reference&quot;,&quot;label&quot;:&quot;Guk_2017_ACoP_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_phenytoin/Phenytoin_Guk2017_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Phenytoin_Hennig2015_nlmixr2lib&quot;,&quot;label&quot;:&quot;Hennig_2015_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_phenytoin/Phenytoin_Hennig2015_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Phenytoin_Tanaka2012_nlmixr2lib&quot;,&quot;label&quot;:&quot;Tanaka_2012_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_phenytoin/Phenytoin_Tanaka2012_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Phenytoin_Alvariza2016_reference&quot;,&quot;label&quot;:&quot;Alvariza_2016_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_phenytoin/Phenytoin_Alvariza2016_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Phenytoin_Matcha2021_reference&quot;,&quot;label&quot;:&quot;Matcha_2021_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_phenytoin/Phenytoin_Matcha2021_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# phenytoin — `Phenytoin_Rao2013_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> C9 clearance/volume outside the adult human window — check the species, the route (a local volume) or a per-kg unit in the abstract; parameter(s) whose unit cannot belong to their code left out: 'CLint' 1.98 mL/h ≠ Q3; 'ka1_PHT' 1.86 h-1 ≠ Q95.

<div class="pk-model-meta" hidden drug="phenytoin" model-id="Phenytoin_Rao2013_reference" status="needs_review" stale="false" population="healthy adults" measured-compound="phenytoin" parameterization="mechanistic" topology="2C"></div>

## Citation
Gauri G Rao, Alan Forrest, Neang S Ly, Vidya Perera, Brian T Tsuji, Kevin A. Kaucher et al. Relative Bioavailability of Fosphenytoin Sodium Injection Compared to Phenytoin Sodium Injection, Both Given Orally to Healthy Volunteers (2013).

## Population and dosing

**Population:** healthy adults · condition healthy · age group adult.

**Dosed compound ≠ measured compound:** dosed fosphenytoin, phenytoin, measured phenytoin.

## Model

**Structure:** 2-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 14 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_phenytoin tmax_phenytoin km_phenytoin vmax_phenytoin v1_phenytoin v2_phenytoin vss_phenytoin q_phenytoin cl_phenytoin 2_phenytoin tlag_phenytoin frel_phenytoin auc_phenytoin auc_ratio_phenytoin"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Cmax | Cmax | 10.7 | mg/L |
| Tmax | tmax | 1.0 | H |
| Km | Km | 7.83 | mg/L |
| Vmax | Vmax | 15 | mg/h |
| Vc | V1 | 19.9 | mL |
| Vp | V2 | 31.1 | mL |
| Vss | Vss | 50.8 | mL |
| CLD | Q | 59.4 | mL/h |
| CL | CL | 0.116 | mL/h |
| ka2_PHT | λ2 | 0.104 | h-1 |
| TLag_PHT | tlag | 0.351 | H |
| FREL | Frel | 1.21 | – |
| AUCFPHT | AUC | 373 | mg•h/mL |
| AUCRATIO | AUC ratio | 1.42 | – |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_phenytoin/Phenytoin_Rao2013_reference/Phenytoin_Rao2013_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.318). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C9 clearance/volume outside the adult human window — check the species, the route (a local volume) or a per-kg unit in the abstract; parameter(s) whose unit cannot belong to their code left out: 'CLint' 1.98 mL/h ≠ Q3; 'ka1_PHT' 1.86 h-1 ≠ Q95.**

Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — phenytoin: Cmax 10.7 mg/L, tmax 1 H, Km 7.83 mg/L, Vmax 15 mg/h, V1 19.9 mL, V2 31.1 mL, Vss 50.8 mL, Q 59.4 mL/h, … (+6).

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has fosphenytoin, phenytoin, the second reading phenytoin sodium and fosphenytoin sodium; it also differs on 14 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Cmax | `Q32` · Cmax | 10.7 | mg/L | 0.0107 | kg/m3 | mg/l | exact (1) | Rao_2013_ACoP:abstract, Rao_2013_ACoP:abstract |
| Tmax | `Q56` · tmax | 1.0 | H | 3600 | s | h | exact (1) | Rao_2013_ACoP:abstract, Rao_2013_ACoP:abstract |
| Km | `Q1` · Km | 7.83 | mg/L | 0.00783 | kg/m3 | mg/l | exact (1) | Rao_2013_ACoP:abstract |
| Vmax | `Q66` · Vmax | 15 | mg/h | 4.167e-09 | kg/s | mg/h | special_case (0.95) | Rao_2013_ACoP:abstract |
| Vc | `Q63` · V1 | 19.9 | mL | 1.99e-05 | m3 | ml | exact (1) | Rao_2013_ACoP:abstract |
| Vp | `Q64` · V2 | 31.1 | mL | 3.11e-05 | m3 | ml | exact (1) | Rao_2013_ACoP:abstract |
| Vss | `Q65` · Vss | 50.8 | mL | 5.08e-05 | m3 | ml | exact (1) | Rao_2013_ACoP:abstract |
| CLD | `Q30` · Q | 59.4 | mL/h | 1.65e-08 | m3/s | ml/h | exact (1) | Rao_2013_ACoP:abstract |
| CL | `Q22` · CL | 0.116 | mL/h | 3.222e-11 | m3/s | ml/h | exact (1) | Rao_2013_ACoP:abstract |
| ka2_PHT | `Q68` · λ2 | 0.104 | h-1 | 2.889e-05 | 1/s | 1/h | llm (0.6) | Rao_2013_ACoP:abstract |
| TLag_PHT | `Q83` · tlag | 0.351 | H | 1264 | s | h | llm (0.6) | Rao_2013_ACoP:abstract |
| FREL | `Q87` · Frel | 1.21 | – |  |  |  | exact (1) | Rao_2013_ACoP:abstract |
| AUCFPHT | `Q88` · AUC | 373 | mg•h/mL | 1.343e+06 | kg*s/m3 | (h·mg)/ml | llm (0.6) | Rao_2013_ACoP:abstract |
| AUCRATIO | `Q21` · AUC ratio | 1.42 | – | 1.42 |  | - | llm_confirmed (0.6) | Rao_2013_ACoP:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'age' — extend the ontology if this is a real PK parameter (source ['Rao_2013_ACoP:abstract'])
- dropped unlinked row (NIL): 'weight' — extend the ontology if this is a real PK parameter (source ['Rao_2013_ACoP:abstract'])
- dropped unlinked row (NIL): 'height' — extend the ontology if this is a real PK parameter (source ['Rao_2013_ACoP:abstract'])
- dropped unlinked row (NIL): 'Fr1' — extend the ontology if this is a real PK parameter (source ['Rao_2013_ACoP:abstract'])
- unit_dimension_mismatch: 'CLint' → Q3 (unit '[length] ** 3 / [time]' vs ontology '[length] ** 3 / [time] / [mass]') — route to review
- 'CLint' left out of the parameters: its unit 'mL/h' cannot be Q3 (CLint) — see dimension_conflicts
- unit_dimension_mismatch: 'ka1_PHT' → Q95 (unit '1 / [time]' vs ontology '[time]') — route to review
- 'ka1_PHT' left out of the parameters: its unit 'h-1' cannot be Q95 (t1/2ka ) — see dimension_conflicts
- dropped unlinked row (NIL): 'ka3_FPHT' — extend the ontology if this is a real PK parameter (source ['Rao_2013_ACoP:abstract'])
- dropped duplicate Q83 ('TLag_FPHT', value 0.388) — already have one for this compound
- dropped unlinked row (NIL): 'AUCPHT' — extend the ontology if this is a real PK parameter (source ['Rao_2013_ACoP:abstract'])
- unit_dimension_unknown: '–' (AUC ratio)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=phenytoin
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Rao_2013_ACoP_metadata.yaml (25 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.318 (7/22 fields) | 15 |

<details><summary>15 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.bioavailability.theta` | 1.21 | 1.15 | mismatch |
| `gpt-oss-120b` | `parameters[aucfpht]` | 373 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[aucpht]` |  | 238 | only_one_extracted |
| `gpt-oss-120b` | `parameters[aucratio].value` | 1.42 | 1.34 | mismatch |
| `gpt-oss-120b` | `parameters[cl].value` | 0.116 | 0.013 | mismatch |
| `gpt-oss-120b` | `parameters[cld].value` | 59.4 | 61.8 | mismatch |
| `gpt-oss-120b` | `parameters[cmax]` | 10.7 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[fr1]` |  | 0.407 | only_one_extracted |
| `gpt-oss-120b` | `parameters[frel].value` | 1.21 | 1.15 | mismatch |
| `gpt-oss-120b` | `parameters[ka1_pht]` |  | 1.57 | only_one_extracted |
| `gpt-oss-120b` | `parameters[ka2_pht]` | 0.104 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[km].value` | 7.83 | 7.67 | mismatch |
| `gpt-oss-120b` | `parameters[tlag_pht].value` | 0.351 | 0.389 | mismatch |
| `gpt-oss-120b` | `parameters[tmax]` | 1.0 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | fosphenytoin, phenytoin | phenytoin sodium and fosphenytoin sodium | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 14 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q1 | pass | [mass] / [length] ** 3 |  | ['Rao_2013_ACoP:abstract'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Rao_2013_ACoP:abstract'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Rao_2013_ACoP:abstract'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Rao_2013_ACoP:abstract', 'Rao_2013_ACoP:abstract'] |
| C5_dimension_Q56 | pass | [time] |  | ['Rao_2013_ACoP:abstract', 'Rao_2013_ACoP:abstract'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Rao_2013_ACoP:abstract'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Rao_2013_ACoP:abstract'] |
| C5_dimension_Q65 | pass | [length] ** 3 |  | ['Rao_2013_ACoP:abstract'] |
| C5_dimension_Q66 | pass | [mass] / [time] |  | ['Rao_2013_ACoP:abstract'] |
| C5_dimension_Q68 | pass | 1 / [time] |  | ['Rao_2013_ACoP:abstract'] |
| C5_dimension_Q83 | pass | [time] |  | ['Rao_2013_ACoP:abstract'] |
| C5_dimension_Q88 | pass | [mass] * [time] / [length] ** 3 |  | ['Rao_2013_ACoP:abstract'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.116 | ['Rao_2013_ACoP:abstract'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | fail | clearance within physiological range | 0.000116 L/h | ['Rao_2013_ACoP:abstract'] |
| C9_phys_window_Q63 | fail | volume within physiological range | 0.0199 L | ['Rao_2013_ACoP:abstract'] |
| C9_phys_window_Q64 | fail | volume within physiological range | 0.0311 L | ['Rao_2013_ACoP:abstract'] |
| C9_phys_window_Q65 | fail | volume within physiological range | 0.0508 L | ['Rao_2013_ACoP:abstract'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bphenytoin%5D%20Phenytoin_Rao2013_reference&amp;body=Drug%3A%20phenytoin%0ARecord%3A%20Phenytoin_Rao2013_reference%0APaper%3A%20Rao_2013_ACoP%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_phenytoin%2FPhenytoin_Rao2013_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-07 17:13 UTC</sub>
