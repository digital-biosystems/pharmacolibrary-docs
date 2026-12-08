<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Animal toxins&quot;,&quot;href&quot;:&quot;toxins/ANIM.md&quot;},{&quot;label&quot;:&quot;Estriol&quot;,&quot;href&quot;:&quot;drugs/toxin_estriol/&quot;},{&quot;label&quot;:&quot;BROWN_1964 \u00b7 estriol_after&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Estriol — `Estriol_BROWN1964_estriol_after`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The estriol clearance parameter is -5.1 ml/min, an implausible negative value that invalidates the pharmacokinetic model.

<div class="pk-model-meta" hidden drug="Estriol" model-id="Estriol_BROWN1964_estriol_after" status="rejected" stale="false" population="pregnant women in the last 6 weeks of normal pregnancy" measured-compound="estriol" parameterization="mechanistic" topology="1C"></div>

## Citation
BROWN CH, SAFFAN BD, HOWARD CM, PREEDY JR. THE RENAL CLEARANCE OF ENDOGENOUS ESTROGENS IN LATE PREGNANCY. The Journal of clinical investigation 43(2):295–303 (1964).
  ·  DOI: [10.1172/JCI104914](https://doi.org/10.1172/JCI104914)

## Population and dosing

**Population:** pregnant women in the last 6 weeks of normal pregnancy · condition late pregnancy · age group adult.

**Dosed compound ≠ measured compound:** dosed unknown, measured estriol.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 2 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cavg_estriol cl_estriol"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Average | Cavg | 28.5 |  |
| mean differences between clearance rates before and after probenecid were these: estrone | CL | -5.1 | ml/min |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_estriol/Estriol_BROWN1964_estriol_after/Estriol_BROWN1964_estriol_after_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The estriol clearance parameter is -5.1 ml/min, an implausible negative value that invalidates the pharmacokinetic model.**

The record lists a total clearance of -5.1 ml/min for estriol in pregnant women. Although the label references mean differences, the meaning defines it as total clearance, which must be positive. This negative value makes the model biologically impossible, leading to its rejection. Extracted — estriol: Cavg 28.5, CL -5.1 ml/min.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Average | `Q71` · Cavg | 28.5 |  |  |  |  | llm_confirmed (0.6) | BROWN_1964_table_1:row9:col8 |
| mean differences between clearance rates before and after probenecid were these: estrone | `Q22` · CL | -5.1 | ml/min | -8.5e-08 | m3/s | L/h | boundary (0.8) | BROWN_1964:prose |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'C.McW.' — extend the ontology if this is a real PK parameter (source ['BROWN_1964_table_1:row1:col8'])
- dropped unlinked row (NIL): 'S.F.S.' — extend the ontology if this is a real PK parameter (source ['BROWN_1964_table_1:row2:col8'])
- dropped unlinked row (NIL): 'M.B.' — extend the ontology if this is a real PK parameter (source ['BROWN_1964_table_1:row3:col8'])
- dropped unlinked row (NIL): 'C.S.' — extend the ontology if this is a real PK parameter (source ['BROWN_1964_table_1:row4:col8'])
- dropped unlinked row (NIL): 'P.T.' — extend the ontology if this is a real PK parameter (source ['BROWN_1964_table_1:row5:col8'])
- dropped unlinked row (NIL): 'G.C.' — extend the ontology if this is a real PK parameter (source ['BROWN_1964_table_1:row6:col8'])
- dropped unlinked row (NIL): 'E.M.J.' — extend the ontology if this is a real PK parameter (source ['BROWN_1964_table_1:row7:col8'])
- dropped unlinked row (NIL): 'D.H.' — extend the ontology if this is a real PK parameter (source ['BROWN_1964_table_1:row8:col8'])
- dropped unlinked row (NIL): 'Mean difference' — extend the ontology if this is a real PK parameter (source ['BROWN_1964_table_1:row10:col8'])
- dropped unlinked row (NIL): 't' — extend the ontology if this is a real PK parameter (source ['BROWN_1964_table_1:row11:col8'])
- table mostly unlinked (10/11 table-cell rows NIL) — likely the wrong table was located, not 1 genuinely-missing ontology parameter(s); "Needs review" instead of building a model from the residual linked cell(s)
- salvaged Q22 ('mean differences between clearance rates before and after probenecid were these: estrone'=-5.1) from results prose — parameter table was unreadable
- implicit units: 'Average' — the LLM proposed 'lg/100 ml', whose dimension does not fit Q71; left unset
- implicit units: 'mean differences between clearance rates before and after probenecid were these: estrone' → ml/min (from the paper text: "The text states: 'The mean renal clearances for estrone and estradiol-17,/ were 11.95 and 8.80 ml per minute, respective")
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=estriol
- status held at "Needs review" — not promoted
- population split: 'estriol after' subgroup of BROWN_1964 (paper reports 6 populations: estradiol-17β after, estradiol-17β before, estriol after, estriol before, estrone after, estrone before)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- no TEI final-model table id; trying text-pointer table recovery
- LLM selected parameter table(s) 1
- table BROWN_1964_table_1: units_need_context
- toxin: the located table(s) gave no kinetic value — 14 record(s) read from the paper's prose

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 2 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C2_base_sign_Q22 | fail |  | -5.1 |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['BROWN_1964:prose'] |
| C5_unit_missing_Q71 | fail | [mass] / [length] ** 3 |  | ['BROWN_1964_table_1:row9:col8'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | -5.1 | ['BROWN_1964:prose'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bestriol%5D%20Estriol_BROWN1964_estriol_after&amp;body=Drug%3A%20estriol%0ARecord%3A%20Estriol_BROWN1964_estriol_after%0APaper%3A%20BROWN_1964%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_estriol%2FEstriol_BROWN1964_estriol_after%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-09 23:26 UTC</sub>
