<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;P01B&quot;,&quot;href&quot;:&quot;atc/P01B.md&quot;},{&quot;label&quot;:&quot;mefloquine&quot;,&quot;href&quot;:&quot;drugs/drug_mefloquine/&quot;},{&quot;label&quot;:&quot;Saeheng_2023 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Mefloquine_Guidi2019_nlmixr2lib&quot;,&quot;label&quot;:&quot;Guidi_2019_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_mefloquine/Mefloquine_Guidi2019_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Mefloquine_Jullien2014_nlmixr2lib&quot;,&quot;label&quot;:&quot;Jullien_2014_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_mefloquine/Mefloquine_Jullien2014_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Mefloquine_Rattanapunya2015_reference&quot;,&quot;label&quot;:&quot;Rattanapunya_2015_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_mefloquine/Mefloquine_Rattanapunya2015_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Mefloquine_Rufener2018_reference&quot;,&quot;label&quot;:&quot;Rufener_2018_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_mefloquine/Mefloquine_Rufener2018_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Mefloquine_Woloch2011_reference&quot;,&quot;label&quot;:&quot;Woloch_2011_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_mefloquine/Mefloquine_Woloch2011_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Romano_2019_PAGE_parasite_count_arm_1&quot;,&quot;label&quot;:&quot;Romano_2019_PAGE \u00b7 parasite count&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_mefloquine/pd_Romano_2019_PAGE_parasite_count_arm_1.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Romano_2019_PAGE_parasite_count_arm_2&quot;,&quot;label&quot;:&quot;Romano_2019_PAGE \u00b7 parasite count&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_mefloquine/pd_Romano_2019_PAGE_parasite_count_arm_2.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# mefloquine — `Mefloquine_Saeheng2023_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> Kabs, V and kel have no unit.

<div class="pk-model-meta" hidden drug="mefloquine" model-id="Mefloquine_Saeheng2023_reference" status="needs_review" stale="false" population="adults with uncomplicated P. falciparum malaria" measured-compound="mefloquine" parameterization="mechanistic" topology="parent_metabolite"></div>

## Citation
Saeheng T, Na-Bangchang K. Prediction of improved antimalarial chemotherapy of artesunate-mefloquine in combination with mefloquine sensitive and resistant Plasmodium falciparum malaria. PloS one 18(2):e0282099 (2023).
  ·  DOI: [10.1371/journal.pone.0282099](https://doi.org/10.1371/journal.pone.0282099)

## Population and dosing

**Population:** adults with uncomplicated P. falciparum malaria · condition uncomplicated falciparum malaria · age group adult · n = 124.

**Dosing:** 200, 500, 750 mg, oral, multiple, every 24 h.

## Model

**Structure:** parent + metabolite; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 3 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kabs_mefloquine v_mefloquine kel_mefloquine equation_variable_mefloquine"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| Tk_pop | kabs | 6.05 |  | 18.8 |
| V_pop | V | 155915.5 |  | 12.9 |
| K_pop | kel | 0.0028 |  | 17.8 |
| A | equation variable | 46.21 |  | 45.4 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_mefloquine/Mefloquine_Saeheng2023_reference/Mefloquine_Saeheng2023_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.667). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Kabs, V and kel have no unit.**

Without a unit the value cannot be converted, so the model cannot use it. Extracted — mefloquine: kabs 6.05, V 1.56e+05, kel 0.0028.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of aparasite: this record has none, the second reading 192000; it also differs on 4 more fields. That field does not shape the model.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | RSE% | link | source |
|---|---|---|---|---|---|---|---|
| Tk_pop | `Q49` · kabs | 6.05 |  |  | 18.8 | exact (1) | Saeheng_2023_table_p6_1:row1:col1, Saeheng_2023_table_p6_1:row1:col2, Saeheng_2023_table_p6_1:row1:col3, Saeheng_2023_table_p6_1:row1:col4, Saeheng_2023_table_p6_1:row1:col5, Saeheng_2023_table_p6_1:row1:col6 |
| V_pop | `Q61` · V | 155915.5 |  |  | 12.9 | llm (0.6) | Saeheng_2023_table_p6_1:row2:col1, Saeheng_2023_table_p6_1:row2:col2, Saeheng_2023_table_p6_1:row2:col3, Saeheng_2023_table_p6_1:row2:col4, Saeheng_2023_table_p6_1:row2:col5, Saeheng_2023_table_p6_1:row2:col6 |
| K_pop | `Q47` · kel | 0.0028 |  |  | 17.8 | exact (1) | Saeheng_2023_table_p6_1:row3:col1, Saeheng_2023_table_p6_1:row3:col2, Saeheng_2023_table_p6_1:row3:col3, Saeheng_2023_table_p6_1:row3:col4, Saeheng_2023_table_p6_1:row3:col5, Saeheng_2023_table_p6_1:row3:col6 |
| A | `Q900` · equation variable | 46.21 |  | 46.21 | 45.4 | llm (0.6) | Saeheng_2023_table_p6_1:row8:col1, Saeheng_2023_table_p6_1:row8:col2, Saeheng_2023_table_p6_1:row8:col3, Saeheng_2023_table_p6_1:row8:col4, Saeheng_2023_table_p6_1:row8:col5, Saeheng_2023_table_p6_1:row8:col6 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- linked 'Tk_pop' as 'ka' → Q49 (kabs) for  — compound marker removed
- linked 'K_pop' as 'kel' → Q47 (kel) for  — compound marker removed
- dropped unlinked row (NIL): 'Ro_pop' — extend the ontology if this is a real PK parameter (source ['Saeheng_2023_table_p6_1:row4:col1', 'Saeheng_2023_table_p6_1:row4:col2', 'Saeheng_2023_table_p6_1:row4:col3', 'Saeheng_2023_table_p6_1:row4:col4', 'Saeheng_2023_table_p6_1:row4:col5', 'Saeheng_2023_table_p6_1:row4:col6'])
- dropped PD-category row 'Kout_pop' → Q328 (kout, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Saeheng_2023_table_p6_1:row5:col1', 'Saeheng_2023_table_p6_1:row5:col2', 'Saeheng_2023_table_p6_1:row5:col3', 'Saeheng_2023_table_p6_1:row5:col4', 'Saeheng_2023_table_p6_1:row5:col5', 'Saeheng_2023_table_p6_1:row5:col6'])
- dropped PD-category row 'IC50_pop' → Q322 (IC50, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Saeheng_2023_table_p6_1:row6:col1', 'Saeheng_2023_table_p6_1:row6:col2', 'Saeheng_2023_table_p6_1:row6:col3', 'Saeheng_2023_table_p6_1:row6:col4', 'Saeheng_2023_table_p6_1:row6:col5', 'Saeheng_2023_table_p6_1:row6:col6'])
- dropped duplicate Q900 ('B', value '0.13') — already have one for this compound
- dropped duplicate Q900 ('aParasite', value '102394.71') — already have one for this compound
- dropped duplicate Q900 ('bParasite', value '0.39') — already have one for this compound
- apparent-by-design (ADVISORY, codes unchanged): extravascular dosing with no identifiable F, so these reported disposition parameters are likely apparent unless the model puts first-pass in its structure — Q61 (V_pop)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=mefloquine
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: none — turnover model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=turnover; 10/10 row label(s) assigned, 18 linked by role
- skipped review gap-fill of CL: primary's parameterization (rate-constant / ka-only) does not use it
- skipped review gap-fill of V2: primary is PARENT_METABOLITE (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- no TEI final-model table id; trying text-pointer table recovery

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `glm-5.3-flash`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.667 (10/15 fields) | 5 |

<details><summary>5 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[absorption rate constant]` | 0.28 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[aparasite]` |  | 192000 | only_one_extracted |
| `gpt-oss-120b` | `parameters[ro_pop]` | 10600000 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[t lag,1]` | 0.147 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[tk_pop]` | 9.83 |  | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 3 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_unit_missing_Q47 | fail | 1 / [time] |  | ['Saeheng_2023_table_p6_1:row3:col1', 'Saeheng_2023_table_p6_1:row3:col2', 'Saeheng_2023_table_p6_1:row3:col3', 'Saeheng_2023_table_p6_1:row3:col4', 'Saeheng_2023_table_p6_1:row3:col5', 'Saeheng_2023_table_p6_1:row3:col6'] |
| C5_unit_missing_Q49 | fail | 1 / [time] |  | ['Saeheng_2023_table_p6_1:row1:col1', 'Saeheng_2023_table_p6_1:row1:col2', 'Saeheng_2023_table_p6_1:row1:col3', 'Saeheng_2023_table_p6_1:row1:col4', 'Saeheng_2023_table_p6_1:row1:col5', 'Saeheng_2023_table_p6_1:row1:col6'] |
| C5_unit_missing_Q61 | fail | [length] ** 3 |  | ['Saeheng_2023_table_p6_1:row2:col1', 'Saeheng_2023_table_p6_1:row2:col2', 'Saeheng_2023_table_p6_1:row2:col3', 'Saeheng_2023_table_p6_1:row2:col4', 'Saeheng_2023_table_p6_1:row2:col5', 'Saeheng_2023_table_p6_1:row2:col6'] |
| C8_topology | pass |  |  |  |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmefloquine%5D%20Mefloquine_Saeheng2023_reference&amp;body=Drug%3A%20mefloquine%0ARecord%3A%20Mefloquine_Saeheng2023_reference%0APaper%3A%20Saeheng_2023%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_mefloquine%2FMefloquine_Saeheng2023_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 07:25 UTC</sub>
