<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J05A&quot;,&quot;href&quot;:&quot;atc/J05A.md&quot;},{&quot;label&quot;:&quot;efavirenz&quot;,&quot;href&quot;:&quot;drugs/drug_efavirenz/&quot;},{&quot;label&quot;:&quot;Schalkwijk_2016_PAGE \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Efavirenz_Dumond2017_nlmixr2lib&quot;,&quot;label&quot;:&quot;Dumond_2017_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_efavirenz/Efavirenz_Dumond2017_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Efavirenz_Hirt2009_nlmixr2lib&quot;,&quot;label&quot;:&quot;Hirt_2009_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_efavirenz/Efavirenz_Hirt2009_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Efavirenz_Luo2016_nlmixr2lib&quot;,&quot;label&quot;:&quot;Luo_2016_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_efavirenz/Efavirenz_Luo2016_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Efavirenz_Cruz2014_reference&quot;,&quot;label&quot;:&quot;Cruz_2014_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_efavirenz/Efavirenz_Cruz2014_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Efavirenz_Csajka2002_reference&quot;,&quot;label&quot;:&quot;Csajka_2002_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_efavirenz/Efavirenz_Csajka2002_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# efavirenz — `Efavirenz_Schalkwijk2016_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> Only volume was extracted — no clearance; parameter(s) whose unit cannot belong to their code left out: 'CLint,SM/F' 1300 L/h ≠ Q3; 'CLint,FM/F' 4410 L/h ≠ Q3.

<div class="pk-model-meta" hidden drug="efavirenz" model-id="Efavirenz_Schalkwijk2016_reference" status="needs_review" stale="false" population="HIV-infected pregnant and non-pregnant women" measured-compound="efavirenz" parameterization="apparent" topology="2C"></div>

## Citation
Stein Schalkwijk, Rob ter Heine, Angela Colbers, Alwin Huitema, Paolo Denti, Kelly E. Dooley et al. A physiologically-based population pharmacokinetic analysis to assess a lower efavirenz dose of 400 mg once daily in HIV-infected pregnant women. PAGE 25 (2016) (2016).

## Population and dosing

**Population:** HIV-infected pregnant and non-pregnant women · condition HIV infection · age group adult.

## Model

**Structure:** 2-compartment; no model was built for this record.  
**Parameterization:** Q/F, V1/F, V2/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 7 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="ktr_efavirenz v1_f_efavirenz q_f_efavirenz v2_f_efavirenz clh_efavirenz kabs_efavirenz fh_efavirenz"></div>

| label | parameter | value | unit |
|---|---|---|---|
| EFV Ktr | ktr | 1.7 | 1/h |
| Vc/F | V1/F | 116 | L |
| Q/F | Q/F | 35 | L/h |
| Vp/F | V2/F | 403 | L |
| CLhep | CLH | 32 | L/h |
| Ka | kabs | 47 | 1/h |
| pre-hepatic bioavailability | FH | 26 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_efavirenz/Efavirenz_Schalkwijk2016_reference/Efavirenz_Schalkwijk2016_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.421). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Only volume was extracted — no clearance; parameter(s) whose unit cannot belong to their code left out: 'CLint,SM/F' 1300 L/h ≠ Q3; 'CLint,FM/F' 4410 L/h ≠ Q3.**

A model needs both clearance and volume; without the clearance it could only be built on a library default, so it was not. Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — efavirenz: ktr 1.7 1/h, V1/F 116 L, Q/F 35 L/h, V2/F 403 L, CLH 32 L/h, kabs 47 1/h, FH 26.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on `parameters[clhep].value`: this record has 32, the second reading none; it also differs on 10 more fields. That field does not shape the model.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| EFV Ktr | `Q306` · ktr | 1.7 | 1/h | 0.0004722 | 1/s | 1/h | llm_confirmed (0.6) | Schalkwijk_2016_PAGE:abstract |
| Vc/F | `Q290` · V1/F | 116 | L | 0.116 | m3 | l | exact (1) | Schalkwijk_2016_PAGE:abstract |
| Q/F | `Q69` · Q/F | 35 | L/h | 9.722e-06 | m3/s | l/h | exact (1) | Schalkwijk_2016_PAGE:abstract |
| Vp/F | `Q82` · V2/F | 403 | L | 0.403 | m3 | l | exact (1) | Schalkwijk_2016_PAGE:abstract |
| CLhep | `Q25` · CLH | 32 | L/h | 8.889e-06 | m3/s | L/h | llm (0.6) | Schalkwijk_2016_PAGE:abstract |
| Ka | `Q49` · kabs | 47 | 1/h | 0.01306 | 1/s | 1/h | exact (1) | Schalkwijk_2016_PAGE:abstract |
| pre-hepatic bioavailability | `Q42` · FH | 26 |  |  |  |  | llm_confirmed (0.6) | Schalkwijk_2016_PAGE:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

### Unresolved rows _(no Q-code or no value — not parameters)_

| label (paper) | Q-code | link |
|---|---|---|
| CLhep=Qhep,plasma*CLint,hep*fu/(Qhep,plasma+CLint,hep*fu) [eq.1] | Q900 | llm_corrected |

## Departures & gaps

**Interpretation flags:**
- unit_dimension_unknown: '[eq.1]' (equation variable)
- unit_dimension_unknown: '[eq.2]' (equation variable)
- dropped duplicate Q900 ('Qhep,plasma=(1-Ht)*Qhep [eq.2]', value None) — already have one for this compound
- unit_dimension_unknown: '[eq.3]' (equation variable)
- dropped duplicate Q900 ('fu=KD/(KD+[P]) [eq.3]', value None) — already have one for this compound
- unit_dimension_unknown: '[eq.4]' (equation variable)
- dropped duplicate Q900 ('[P(µM)]=(45.8-0.1775*GA-0.0033*GA2)/0.07 [eq.4]', value None) — already have one for this compound
- unit_dimension_unknown: '[eq.5]' (equation variable)
- dropped duplicate Q900 ('[Ht(%)]=39.1-0.0544*GA-0.0021*GA2 [eq.5]', value None) — already have one for this compound
- unit_dimension_mismatch: 'CLint,SM/F' → Q3 (unit '[length] ** 3 / [time]' vs ontology '[length] ** 3 / [mass] / [time]') — route to review
- 'CLint,SM/F' left out of the parameters: its unit 'L/h' cannot be Q3 (CLint) — see dimension_conflicts
- covariate im for CLint from footnote/prose kept as documentation only (['Schalkwijk_2016_PAGE:abstract'])
- unit_dimension_mismatch: 'CLint,FM/F' → Q3 (unit '[length] ** 3 / [time]' vs ontology '[length] ** 3 / [mass] / [time]') — route to review
- 'CLint,FM/F' left out of the parameters: its unit 'L/h' cannot be Q3 (CLint) — see dimension_conflicts
- dropped unlinked row (NIL): 'C12 for SM' — extend the ontology if this is a real PK parameter (source ['Schalkwijk_2016_PAGE:abstract'])
- covariate im for equation variable from footnote/prose kept as documentation only (['Schalkwijk_2016_PAGE:abstract'])
- dropped unlinked row (NIL): 'C12 for FM' — extend the ontology if this is a real PK parameter (source ['Schalkwijk_2016_PAGE:abstract'])
- implicit units: 'CLhep' → L/h (from the popPK convention: 'Hepatic clearance (CLhep) is a clearance parameter. In population pharmacokinetics, clearance is conventionally expresse')
- implicit units: 'Ka' → 1/h (from the popPK convention: 'Absorption rate constant (Ka) is a first-order rate constant. In population pharmacokinetics, first-order rate constants')
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=efavirenz
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Schalkwijk_2016_PAGE_metadata.yaml (18 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.421 (8/19 fields) | 11 |

<details><summary>11 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[clhep=qhep,plasma*clint,hep*fu/(qhep,plasma+clint,hep*fu) [eq.1]]` |  |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[clhep].value` | 32 |  | mismatch |
| `gpt-oss-120b` | `parameters[efv ktr]` | 1.7 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[fu]` |  |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[inter-occasion variability pre-hepatic bioavailability]` |  | 26 | only_one_extracted |
| `gpt-oss-120b` | `parameters[ka]` | 47 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[ktr]` |  | 1.7 | only_one_extracted |
| `gpt-oss-120b` | `parameters[population frequency fm]` |  | 52 | only_one_extracted |
| `gpt-oss-120b` | `parameters[pre-hepatic bioavailability]` | 26 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[qhep,plasma]` |  |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[simulated median c12 sm]` |  | 6.59 | only_one_extracted |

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
| C5_dimension_Q25 | pass | [length] ** 3 / [time] |  | ['Schalkwijk_2016_PAGE:abstract'] |
| C5_dimension_Q290 | pass | [length] ** 3 |  | ['Schalkwijk_2016_PAGE:abstract'] |
| C5_dimension_Q306 | pass | 1 / [time] |  | ['Schalkwijk_2016_PAGE:abstract'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Schalkwijk_2016_PAGE:abstract'] |
| C5_dimension_Q69 | pass | [length] ** 3 / [time] |  | ['Schalkwijk_2016_PAGE:abstract'] |
| C5_dimension_Q82 | pass | [length] ** 3 |  | ['Schalkwijk_2016_PAGE:abstract'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q290 | pass | volume within physiological range | 116 L | ['Schalkwijk_2016_PAGE:abstract'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 403 L | ['Schalkwijk_2016_PAGE:abstract'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Befavirenz%5D%20Efavirenz_Schalkwijk2016_reference&amp;body=Drug%3A%20efavirenz%0ARecord%3A%20Efavirenz_Schalkwijk2016_reference%0APaper%3A%20Schalkwijk_2016_PAGE%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_efavirenz%2FEfavirenz_Schalkwijk2016_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-07 18:51 UTC</sub>
