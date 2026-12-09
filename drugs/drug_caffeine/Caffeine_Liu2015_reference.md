<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;D11A&quot;,&quot;href&quot;:&quot;atc/D11A.md&quot;},{&quot;label&quot;:&quot;caffeine&quot;,&quot;href&quot;:&quot;drugs/drug_caffeine/&quot;},{&quot;label&quot;:&quot;Liu_2015_ACoP_6 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Caffeine_Guo2020_reference&quot;,&quot;label&quot;:&quot;Guo_2020_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_caffeine/Caffeine_Guo2020_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Caffeine_Thompson2025_reference&quot;,&quot;label&quot;:&quot;Thompson_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_caffeine/Caffeine_Thompson2025_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Caffeine_Thomson2000_reference&quot;,&quot;label&quot;:&quot;Thomson_2000_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_caffeine/Caffeine_Thomson2000_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_HOLFORD_2019_PAGE_AOP&quot;,&quot;label&quot;:&quot;HOLFORD_2019_PAGE \u00b7 AOP&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_caffeine/pd_HOLFORD_2019_PAGE_AOP.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# caffeine — `Caffeine_Liu2015_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> C9 clearance/volume outside the adult human window — check the species, the route (a local volume) or a per-kg unit in the abstract.

<div class="pk-model-meta" hidden drug="caffeine" model-id="Caffeine_Liu2015_reference" status="needs_review" stale="false" population="preterm infants" measured-compound="caffeine" parameterization="mechanistic" topology="2C"></div>

## Citation
Xiaoxi Liu, Tian Yu, Nicole R. Dobson, Betty L. McEntire, Robert M. Ward, Michael G. Spigarelli et al. Pharmacokinetic Modeling of Plasma and Salivary Caffeine Circulation in Infants Receiving Extended Caffeine Therapy for Intermittent Hypoxia Treatment (2015).

## Population and dosing

**Population:** preterm infants · condition intermittent hypoxia · age group neonate.

## Model

**Structure:** 2-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_caffeine q2_caffeine v1_caffeine v2_caffeine q3_caffeine kabs_caffeine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| plasma clearance (CL1) | CL | 0.0159 | L/h |
| salivary clearance (CL2) | Q2 | 0.0058 | L/h |
| plasma volume of distribution (V1) | V1 | 0.439 | L |
| salivary volume of distribution (V2) | V2 | 0.0088 | L |
| salivary secretion rate (CL3) | Q3 | 0.006 | L/h |
| caffeine absorption rate (KA) | kabs | 1.48 | /h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_caffeine/Caffeine_Liu2015_reference/Caffeine_Liu2015_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.267). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C9 clearance/volume outside the adult human window — check the species, the route (a local volume) or a per-kg unit in the abstract.**

Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — caffeine: CL 0.0159 L/h, Q2 0.0058 L/h, V1 0.439 L, V2 0.0088 L, Q3 0.006 L/h, kabs 1.48 /h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of caffeine absorption rate: this record has 1.48, the second reading none; it also differs on 10 more fields. That field does not shape the model.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| plasma clearance (CL1) | `Q22` · CL | 0.0159 | L/h | 4.417e-09 | m3/s | l/h | llm_confirmed (0.6) | Liu_2015_ACoP_6:abstract |
| salivary clearance (CL2) | `Q99` · Q2 | 0.0058 | L/h | 1.611e-09 | m3/s | l/h | llm_corrected (0.6) | Liu_2015_ACoP_6:abstract |
| plasma volume of distribution (V1) | `Q63` · V1 | 0.439 | L | 0.000439 | m3 | l | llm_corrected (0.6) | Liu_2015_ACoP_6:abstract |
| salivary volume of distribution (V2) | `Q64` · V2 | 0.0088 | L | 8.8e-06 | m3 | l | llm_corrected (0.6) | Liu_2015_ACoP_6:abstract |
| salivary secretion rate (CL3) | `Q308` · Q3 | 0.006 | L/h | 1.667e-09 | m3/s | l/h | llm (0.6) | Liu_2015_ACoP_6:abstract |
| caffeine absorption rate (KA) | `Q49` · kabs | 1.48 | /h | 0.0004111 | 1/s | 1/h | llm_confirmed (0.6) | Liu_2015_ACoP_6:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- apparent-by-design (ADVISORY, codes unchanged): extravascular dosing with no identifiable F, so these reported disposition parameters are likely apparent unless the model puts first-pass in its structure — Q22 (plasma clearance (CL1)); Q99 (salivary clearance (CL2)); Q63 (plasma volume of distribution (V1)); Q64 (salivary volume of distribution (V2))
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=caffeine
- structure disagreement: deterministic 2C vs LLM 3C — review compartment count
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Liu_2015_ACoP_6_metadata.yaml (6 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.267 (4/15 fields) | 11 |

<details><summary>11 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[caffeine absorption rate]` | 1.48 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl1]` |  | 0.0159 | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl2]` |  | 0.0058 | only_one_extracted |
| `gpt-oss-120b` | `parameters[ka]` |  | 1.48 | only_one_extracted |
| `gpt-oss-120b` | `parameters[plasma clearance]` | 0.0159 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[plasma volume of distribution]` | 0.439 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[salivary clearance]` | 0.0058 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[salivary secretion rate]` | 0.006 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[salivary volume of distribution]` | 0.0088 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v1]` |  | 0.439 | only_one_extracted |
| `gpt-oss-120b` | `parameters[v2]` |  | 0.0088 | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Liu_2015_ACoP_6:abstract'] |
| C5_dimension_Q308 | pass | [length] ** 3 / [time] |  | ['Liu_2015_ACoP_6:abstract'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Liu_2015_ACoP_6:abstract'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Liu_2015_ACoP_6:abstract'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Liu_2015_ACoP_6:abstract'] |
| C5_dimension_Q99 | pass | [length] ** 3 / [time] |  | ['Liu_2015_ACoP_6:abstract'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.0159 | ['Liu_2015_ACoP_6:abstract'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.0159 L/h | ['Liu_2015_ACoP_6:abstract'] |
| C9_phys_window_Q63 | fail | volume within physiological range | 0.439 L | ['Liu_2015_ACoP_6:abstract'] |
| C9_phys_window_Q64 | fail | volume within physiological range | 0.0088 L | ['Liu_2015_ACoP_6:abstract'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcaffeine%5D%20Caffeine_Liu2015_reference&amp;body=Drug%3A%20caffeine%0ARecord%3A%20Caffeine_Liu2015_reference%0APaper%3A%20Liu_2015_ACoP_6%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_caffeine%2FCaffeine_Liu2015_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-07 21:59 UTC</sub>
