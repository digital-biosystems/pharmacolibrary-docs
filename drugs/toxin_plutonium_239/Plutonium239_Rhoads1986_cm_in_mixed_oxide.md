<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Airborne pollutants&quot;,&quot;href&quot;:&quot;toxins/AIR.md&quot;},{&quot;label&quot;:&quot;Plutonium-239&quot;,&quot;href&quot;:&quot;drugs/toxin_plutonium_239/&quot;},{&quot;label&quot;:&quot;Rhoads_1986 \u00b7 cm_in_mixed_oxide&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Plutonium239_Harrison1980_239pu&quot;,&quot;label&quot;:&quot;Harrison_1980_239pu&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_plutonium_239/Plutonium239_Harrison1980_239pu.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Plutonium239_Watts1975_burro&quot;,&quot;label&quot;:&quot;Watts_1975_burro&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_plutonium_239/Plutonium239_Watts1975_burro.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Plutonium239_Watts1975_dog&quot;,&quot;label&quot;:&quot;Watts_1975_dog&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_plutonium_239/Plutonium239_Watts1975_dog.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Plutonium239_Harrison1980_241am&quot;,&quot;label&quot;:&quot;Harrison_1980_241am&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_plutonium_239/Plutonium239_Harrison1980_241am.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Plutonium239_Taylor1985_a&quot;,&quot;label&quot;:&quot;Taylor_1985_a&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_plutonium_239/Plutonium239_Taylor1985_a.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Plutonium239_Taylor1985_tb_days&quot;,&quot;label&quot;:&quot;Taylor_1985_tb_days&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_plutonium_239/Plutonium239_Taylor1985_tb_days.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Plutonium239_Watts1975_man&quot;,&quot;label&quot;:&quot;Watts_1975_man&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_plutonium_239/Plutonium239_Watts1975_man.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Plutonium239_Watts1975_sheep&quot;,&quot;label&quot;:&quot;Watts_1975_sheep&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_plutonium_239/Plutonium239_Watts1975_sheep.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Plutonium-239 — `Plutonium239_Rhoads1986_cm_in_mixed_oxide`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> Λ3 has no unit; disposition incomplete — retention function missing A3, λ1 or its half-life, λ2 or its half-life, λ3 or its half-life — TK_Retention cannot be filled.

<div class="pk-model-meta" hidden drug="Plutonium-239" model-id="Plutonium239_Rhoads1986_cm_in_mixed_oxide" status="needs_review" stale="false" population="Wistar rats" measured-compound="239Pu" parameterization="mechanistic" topology="retention"></div>

## Citation
Rhoads K, Killand BW, Mahaffey JA, Sanders CL. Lung clearance and translocation of 239Pu and 244Cm in rats following inhalation individually or as a mixed oxide. Health physics 51(5):633–640 (1986).
  ·  DOI: [10.1097/00004032-198611000-00006](https://doi.org/10.1097/00004032-198611000-00006)

## Population and dosing

**Population:** Wistar rats · condition acute inhalation exposure · age group adult.

**Dosed compound ≠ measured compound:** dosed Pu-239 oxide (239PuO2) and mixed Pu-Cm oxide, measured 239Pu.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** whole-body retention function, 3 exponential pools (burden and retained fraction; no volume) — template `TK_Retention`.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="a1_239pu a2_239pu 3_239pu kabs_239pu"></div>

| label | parameter | value | unit |
|---|---|---|---|
| 1 COMPARTMENT MODEL T1 | A1 | 12 | in Gy |
| 2 COMPARTMENT MODEL F2 | A2 | 32 | in Gy |
| 2 COMPARTMENT MODEL T2 | λ3 | 76 | in Gy |
| absorption rate | kabs | 2.0 | day -1 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_plutonium_239/Plutonium239_Rhoads1986_cm_in_mixed_oxide/Plutonium239_Rhoads1986_cm_in_mixed_oxide_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Λ3 has no unit; disposition incomplete — retention function missing A3, λ1 or its half-life, λ2 or its half-life, λ3 or its half-life — TK_Retention cannot be filled.**

Without a unit the value cannot be converted, so the model cannot use it. A reported unit could not be converted (A1, A2 and λ3), so that value has no SI equivalent. Extracted — plutonium 239: A1 12 in Gy, A2 32 in Gy, λ3 76 in Gy, kabs 2 day -1.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| 1 COMPARTMENT MODEL T1 | `Q415` · A1 | 12 | in Gy |  |  | g·in·y | llm (0.6) | Rhoads_1986_table_3:row3:col2 |
| 2 COMPARTMENT MODEL F2 | `Q416` · A2 | 32 | in Gy |  |  | g·in·y | llm (0.6) | Rhoads_1986_table_3:row3:col7 |
| 2 COMPARTMENT MODEL T2 | `Q418` · λ3 | 76 | in Gy |  |  | g·in·y | llm (0.6) | Rhoads_1986_table_3:row3:col8 |
| absorption rate | `Q49` · kabs | 2.0 | day -1 | 2.315e-05 | 1/s | 1/h | review_gapfill (0.7) | Birchall_2010:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): '1 COMPARTMENT MODEL F1' — extend the ontology if this is a real PK parameter (source ['Rhoads_1986_table_3:row3:col1'])
- unit_dimension_unknown: 'in Gy' (A1)
- dropped unlinked row (NIL): '1 COMPARTMENT MODEL AREA' — extend the ontology if this is a real PK parameter (source ['Rhoads_1986_table_3:row3:col3'])
- dropped unlinked row (NIL): '1 COMPARTMENT MODEL DOSE' — extend the ontology if this is a real PK parameter (source ['Rhoads_1986_table_3:row3:col4'])
- dropped unlinked row (NIL): '2 COMPARTMENT MODEL F1' — extend the ontology if this is a real PK parameter (source ['Rhoads_1986_table_3:row3:col5'])
- dropped unlinked row (NIL): '2 COMPARTMENT MODEL T1' — extend the ontology if this is a real PK parameter (source ['Rhoads_1986_table_3:row3:col6'])
- unit_dimension_unknown: 'in Gy' (A2)
- unit_dimension_unknown: 'in Gy' (λ3)
- dropped unlinked row (NIL): '2 COMPARTMENT MODEL DOSE' — extend the ontology if this is a real PK parameter (source ['Rhoads_1986_table_3:row3:col9'])
- implicit units: '2 COMPARTMENT MODEL T2' — the LLM proposed 'd', whose dimension does not fit Q418; left unset
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=239Pu
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- status held at "Needs review" — not promoted
- population split: 'cm in mixed oxide' subgroup of Rhoads_1986 (paper reports 3 populations: cm in mixed oxide, pu in mixed oxide, pu only)
- skipped review gap-fill of V2: primary is RETENTION (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is RETENTION (peripheral family needs ≥2C)
- gap-filled Q49 (kabs) from Birchall_2010's review values (primary lacked it)

**Extraction notes:**
- LLM selected parameter table(s) 3
- transposed table Rhoads_1986_table_3: logical view retains original source coordinates

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 3 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Birchall_2010:review'] |
| C5_unit_missing_Q418 | fail | 1 / [time] | in Gy | ['Rhoads_1986_table_3:row3:col8'] |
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
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_plutonium_239/Plutonium239_Rhoads1986_cm_in_mixed_oxide/Plutonium239_Rhoads1986_cm_in_mixed_oxide_matlab.zip" download>Plutonium239_Rhoads1986_cm_in_mixed_oxide_matlab.zip</a> <span class="pk-size">(3.6 kB)</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_plutonium_239/Plutonium239_Rhoads1986_cm_in_mixed_oxide/Plutonium239_Rhoads1986_cm_in_mixed_oxide_sbml.zip" download>Plutonium239_Rhoads1986_cm_in_mixed_oxide_sbml.zip</a> <span class="pk-size">(3.1 kB)</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_plutonium_239/Plutonium239_Rhoads1986_cm_in_mixed_oxide/Plutonium239_Rhoads1986_cm_in_mixed_oxide_cellml.zip" download>Plutonium239_Rhoads1986_cm_in_mixed_oxide_cellml.zip</a> <span class="pk-size">(3.3 kB)</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
</div></div>

## How to cite

**Source paper** (the parameters are its): Rhoads K, Killand BW, Mahaffey JA, Sanders CL. Lung clearance and translocation of 239Pu and 244Cm in rats following inhalation individually or as a mixed oxide. Health physics 51(5):633–640 (1986). [doi:10.1097/00004032-198611000-00006](https://doi.org/10.1097/00004032-198611000-00006)

**This record:** Pharmacolibrary, model `Plutonium239_Rhoads1986_cm_in_mixed_oxide`. <https://pharmacolibrary.github.io/#/drugs/toxin_plutonium_239/Plutonium239_Rhoads1986_cm_in_mixed_oxide>

```bibtex
@misc{pharmacolibrary_Plutonium239Rhoads1986cminmixedoxide,
  title  = {{Pharmacolibrary model Plutonium239_Rhoads1986_cm_in_mixed_oxide}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_plutonium_239/Plutonium239_Rhoads1986_cm_in_mixed_oxide},
  note   = {Parameters from doi:10.1097/00004032-198611000-00006},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bplutonium_239%5D%20Plutonium239_Rhoads1986_cm_in_mixed_oxide&amp;body=Drug%3A%20plutonium_239%0ARecord%3A%20Plutonium239_Rhoads1986_cm_in_mixed_oxide%0APaper%3A%20Rhoads_1986%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_plutonium_239%2FPlutonium239_Rhoads1986_cm_in_mixed_oxide%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-09 08:52 UTC</sub>
