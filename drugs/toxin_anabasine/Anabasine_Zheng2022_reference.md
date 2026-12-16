<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Anabasine&quot;,&quot;href&quot;:&quot;drugs/toxin_anabasine/&quot;},{&quot;label&quot;:&quot;Zheng_2022 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Anabasine — `Anabasine_Zheng2022_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> Only volume was extracted — no clearance.

<div class="pk-model-meta" hidden drug="Anabasine" model-id="Anabasine_Zheng2022_reference" status="needs_review" stale="false" population="rats" measured-compound="Anabasine" parameterization="apparent" topology="1C"></div>

## Citation
Zheng L, Zhou T, Liu H, Zhou Z, Chi M, Li Y et al. Pharmacokinetics Study of Jin-Gu-Lian Prescription and Its Core Drug Pair (Sargentodoxa cuneata (Oliv.) Rehd. et W and Alangium chinense (Lour.) Harms) by UPLC-MS/MS. Molecules (Basel, Switzerland) 27(13) (2022).
  ·  DOI: [10.3390/molecules27134025](https://doi.org/10.3390/molecules27134025)

## Population and dosing

**Population:** rats · condition oral administration of JGL or CDP extracts.

**Dosing:** 149261, 480690 mg, oral, single.

**Dosed compound ≠ measured compound:** dosed Jin-Gu-Lian (JGL) extract and core drug pair (CDP) extract, measured Anabasine.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** CLnorm/F, V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 6 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="tmax_anabasine cmax_anabasine auc_anabasine clnorm_f_anabasine v_f_anabasine mrt_anabasine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Tmax (h) | tmax | 2.83 | h |
| Cmax (ng/mL) | Cmax | 7.76 | ng/mL |
| AUC(0-t) (hr × ng/mL) | AUC | 122.57 | hr × ng/mL |
| CLz/F (L/h/kg) | CLnorm/F | 0.15 | L/h/kg |
| Vz/F (L/kg) | V/F | 3.72 | L/kg |
| MRT(0-t) (h) | MRT | 15.15 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_anabasine/Anabasine_Zheng2022_reference/Anabasine_Zheng2022_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Only volume was extracted — no clearance.**

A model needs both clearance and volume; without the clearance it could only be built on a library default, so it was not. Extracted — anabasine: tmax 2.83 h, Cmax 7.76 ng/mL, AUC 123 hr × ng/mL, CLnorm/F 0.15 L/h/kg, V/F 3.72 L/kg, MRT 15.2 h.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Tmax (h) | `Q56` · tmax | 2.83 | h | 1.019e+04 | s | h | exact (1) | molecules-27-04025-t005:row1:col3 |
| Cmax (ng/mL) | `Q32` · Cmax | 7.76 | ng/mL | 7.76e-06 | kg/m3 | ng/ml | exact (1) | molecules-27-04025-t005:row3:col3 |
| AUC(0-t) (hr × ng/mL) | `Q88` · AUC | 122.57 | hr × ng/mL | 0.4413 | kg*s/m3 | (h·ng)/ml | space_fold (0.95) | molecules-27-04025-t005:row5:col3 |
| CLz/F (L/h/kg) | `Q355` · CLnorm/F | 0.15 | L/h/kg | 2.917e-06 | m3/s | l/(h·kg) | llm (0.6) | molecules-27-04025-t005:row9:col3 |
| Vz/F (L/kg) | `Q76` · V/F | 3.72 | L/kg | 0.2604 | m3 | l/kg | exact (1) | molecules-27-04025-t005:row11:col3 |
| MRT(0-t) (h) | `Q53` · MRT | 15.15 | h | 5.454e+04 | s | h | space_fold (0.95) | molecules-27-04025-t005:row13:col3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'ana' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- table representations disagree for 'Tmax (h)'; source reconciliation required
- table representations disagree for 'CDP'; source reconciliation required
- table representations disagree for 'Cmax (ng/mL)'; source reconciliation required
- table representations disagree for 'AUC(0-t) (hr × ng/mL)'; source reconciliation required
- table representations disagree for 'AUC(0-∞) (hr × ng/mL)'; source reconciliation required
- table representations disagree for 'CLz/F (L/h/kg)'; source reconciliation required
- table representations disagree for 'Vz/F (L/kg)'; source reconciliation required
- table representations disagree for 'MRT(0-t) (h)'; source reconciliation required
- table representations disagree for 'MRT(0-∞) (h)'; source reconciliation required
- dropped unlinked row (NIL): 'CDP' — extend the ontology if this is a real PK parameter (source ['molecules-27-04025-t005:row2:col3', 'molecules-27-04025-t005:row4:col3', 'molecules-27-04025-t005:row6:col3', 'molecules-27-04025-t005:row8:col3', 'molecules-27-04025-t005:row10:col3', 'molecules-27-04025-t005:row12:col3', 'molecules-27-04025-t005:row14:col3', 'molecules-27-04025-t005:row16:col3'])
- dropped duplicate Q88 ('AUC(0-∞) (hr × ng/mL)', value '140.39') — already have one for this compound
- dropped duplicate Q53 ('MRT(0-∞) (h)', value '22.49') — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=Anabasine
- status held at "Needs review" — not promoted
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- table molecules-27-04025-t005: ragged_grid
- table molecules-27-04025-t005: representations disagree; selected evidence retained, not merged
- LLM selected parameter table(s) 5
- LLM region molecules-27-04025-t005:footnote: no JSON records returned

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['molecules-27-04025-t005:row3:col3'] |
| C5_dimension_Q355 | pass | [length] ** 3 / [time] |  | ['molecules-27-04025-t005:row9:col3'] |
| C5_dimension_Q53 | pass | [time] |  | ['molecules-27-04025-t005:row13:col3'] |
| C5_dimension_Q56 | pass | [time] |  | ['molecules-27-04025-t005:row1:col3'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['molecules-27-04025-t005:row11:col3'] |
| C5_dimension_Q88 | pass | [time] * [mass] / [length] ** 3 |  | ['molecules-27-04025-t005:row5:col3'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q76 | pass | volume within physiological range | 260 L | ['molecules-27-04025-t005:row11:col3'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Banabasine%5D%20Anabasine_Zheng2022_reference&amp;body=Drug%3A%20anabasine%0ARecord%3A%20Anabasine_Zheng2022_reference%0APaper%3A%20Zheng_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_anabasine%2FAnabasine_Zheng2022_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 12:07 UTC</sub>
