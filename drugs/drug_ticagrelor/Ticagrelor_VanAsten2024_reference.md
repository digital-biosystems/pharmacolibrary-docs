<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;B01A&quot;,&quot;href&quot;:&quot;atc/B01A.md&quot;},{&quot;label&quot;:&quot;ticagrelor&quot;,&quot;href&quot;:&quot;drugs/drug_ticagrelor/&quot;},{&quot;label&quot;:&quot;VanAsten_2024_PAGE \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Ticagrelor_strand2019_reference&quot;,&quot;label&quot;:&quot;\u00c5strand_2019_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_ticagrelor/Ticagrelor_strand2019_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Ticagrelor_Gaspar2021_reference&quot;,&quot;label&quot;:&quot;Gaspar_2021_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_ticagrelor/Ticagrelor_Gaspar2021_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Ticagrelor_Li2016_reference&quot;,&quot;label&quot;:&quot;Li_2016_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_ticagrelor/Ticagrelor_Li2016_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Ticagrelor_Min2023_reference&quot;,&quot;label&quot;:&quot;Min_2023_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_ticagrelor/Ticagrelor_Min2023_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_strand_2019_PRU&quot;,&quot;label&quot;:&quot;\u00c5strand_2019 \u00b7 PRU&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_ticagrelor/pd_strand_2019_PRU.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Kathman_2022_PRU&quot;,&quot;label&quot;:&quot;Kathman_2022 \u00b7 PRU&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_ticagrelor/pd_Kathman_2022_PRU.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# ticagrelor — `Ticagrelor_VanAsten2024_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> C8 unreachable/orphan compartment or unlinked metabolite (an abstract prints part of the model).

<div class="pk-model-meta" hidden drug="ticagrelor" model-id="Ticagrelor_VanAsten2024_reference" status="needs_review" stale="false" population="hospitalized patients with acute coronary syndromes" measured-compound="ticagrelor" parameterization="mechanistic" topology="parent_metabolite"></div>

## Citation
Debra van Asten, Frédéric Gaspar, Anne Ravix, Jean Terrier, Pauline Gosselin, Pierre Fontana et al. Population pharmacokinetics of ticagrelor and its active metabolite in a real-life hospitalized population. PAGE 32 (2024) (2024).

## Population and dosing

**Population:** hospitalized patients with acute coronary syndromes · condition acute coronary syndromes · age group adult.

## Model

**Structure:** parent + metabolite; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 7 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="v1_ar_c124910xx cl_ticagrelor cl_ar_c124910xx v1_ticagrelor v2_ticagrelor v2_ar_c124910xx tlag_ticagrelor"></div>

| label | parameter | value | unit |
|---|---|---|---|
| the central volume of distribution (Vd) of the metabolite | V1 | 1 | L |
| total CL of the parent | CL | 18.9 | L/h |
| total CL ... of the metabolite | CL | 21.6 | L/h |
| Vd of the central ticagrelor compartment | V1 | 118 | L |
| Vd of the peripheral compartment of the parent | V2 | 326 | L |
| Vd ... of the metabolite | V2 | 41.6 | L |
| lag time | tlag | 0.34 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_ticagrelor/Ticagrelor_VanAsten2024_reference/Ticagrelor_VanAsten2024_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.5). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C8 unreachable/orphan compartment or unlinked metabolite (an abstract prints part of the model).**

Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — AR-C124910XX: V1 1 L, CL 21.6 L/h, V2 41.6 L; ticagrelor: CL 18.9 L/h, V1 118 L, V2 326 L, tlag 0.34 h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the links between molecules: this record has ticagrelor → ar-c124910xx (metabolism), the second reading none; it also differs on 6 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| the central volume of distribution (Vd) of the metabolite | `Q63` · V1 | 1 | L | 0.001 | m3 | l | exact (1) | VanAsten_2024_PAGE:abstract |
| total CL of the parent | `Q22` · CL | 18.9 | L/h | 5.25e-06 | m3/s | l/h | llm_confirmed (0.6) | VanAsten_2024_PAGE:abstract |
| total CL ... of the metabolite | `Q22` · CL | 21.6 | L/h | 6e-06 | m3/s | l/h | exact (1) | VanAsten_2024_PAGE:abstract |
| Vd of the central ticagrelor compartment | `Q63` · V1 | 118 | L | 0.118 | m3 | l | boundary_compartment (0.9) | VanAsten_2024_PAGE:abstract |
| Vd of the peripheral compartment of the parent | `Q64` · V2 | 326 | L | 0.326 | m3 | l | boundary_compartment (0.9) | VanAsten_2024_PAGE:abstract |
| Vd ... of the metabolite | `Q64` · V2 | 41.6 | L | 0.0416 | m3 | l | exact (1) | VanAsten_2024_PAGE:abstract |
| lag time | `Q83` · tlag | 0.34 | h | 1224 | s | h | exact (1) | VanAsten_2024_PAGE:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'duration of the zero-order absorption' — extend the ontology if this is a real PK parameter (source ['VanAsten_2024_PAGE:abstract'])
- unit inherited for V1 (Q63): 'L' from a same-Q-code sibling (this row's label had no unit)
- apparent-by-design (ADVISORY, codes unchanged): extravascular dosing with no identifiable F, so these reported disposition parameters are likely apparent unless the model puts first-pass in its structure — Q63 (the central volume of distribution (Vd) of the metabolite); Q22 (total CL of the parent); Q22 (total CL ... of the metabolite); Q63 (Vd of the central ticagrelor compartment); Q64 (Vd of the peripheral compartment of the parent); Q64 (Vd ... of the metabolite)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=ticagrelor
- template fit: PK_3M_9C — formed from central; parent 2, metabolites [2]
- row roles (LLM): model_class=compartmental; 8/8 row label(s) assigned, 7 linked by role; re-tagged ticagrelor→AR-C124910XX ×3, ticagrelor→parent ×5
- molar mass: none of 1 PubChem candidate(s) is 'AR-C124910XX' (LLM) — left in mass units
- molar mass: none found for 'AR-C124910XX' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in VanAsten_2024_PAGE_metadata.yaml (8 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.5 (7/14 fields) | 7 |

<details><summary>7 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['ticagrelor', 'ar-c124910xx', 'metabolism']] | [] | mismatch |
| `gpt-oss-120b` | `parameters[central volume of distribution (vd) of the metabolite]` |  | 1 | only_one_extracted |
| `gpt-oss-120b` | `parameters[duration of the zero-order absorption].parameter_id` | Q49 | Q310 | mismatch |
| `gpt-oss-120b` | `parameters[the central volume of distribution (vd) of the metabolite]` | 1 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[total cl ... of the metabolite]` | 21.6 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vd ... of the metabolite]` | 41.6 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vd of the central ticagrelor compartment]` | 118 |  | only_one_extracted |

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
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['VanAsten_2024_PAGE:abstract'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['VanAsten_2024_PAGE:abstract'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['VanAsten_2024_PAGE:abstract'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['VanAsten_2024_PAGE:abstract'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['VanAsten_2024_PAGE:abstract'] |
| C5_dimension_Q83 | pass | [time] |  | ['VanAsten_2024_PAGE:abstract'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 18.9 | ['VanAsten_2024_PAGE:abstract'] |
| C8_topology | fail |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 18.9 L/h | ['VanAsten_2024_PAGE:abstract'] |
| C9_phys_window_Q22 | pass | clearance within physiological range | 21.6 L/h | ['VanAsten_2024_PAGE:abstract'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 1 L | ['VanAsten_2024_PAGE:abstract'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 118 L | ['VanAsten_2024_PAGE:abstract'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 326 L | ['VanAsten_2024_PAGE:abstract'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 41.6 L | ['VanAsten_2024_PAGE:abstract'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bticagrelor%5D%20Ticagrelor_VanAsten2024_reference&amp;body=Drug%3A%20ticagrelor%0ARecord%3A%20Ticagrelor_VanAsten2024_reference%0APaper%3A%20VanAsten_2024_PAGE%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ticagrelor%2FTicagrelor_VanAsten2024_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-07 07:29 UTC</sub>
