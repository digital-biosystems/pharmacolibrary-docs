<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Fungal toxins&quot;,&quot;href&quot;:&quot;toxins/FUNG.md&quot;},{&quot;label&quot;:&quot;Penitrem A&quot;,&quot;href&quot;:&quot;drugs/toxin_penitrem_a/&quot;},{&quot;label&quot;:&quot;Uhlig_2020 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Penitrem A — `PenitremA_Uhlig2020_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (dog), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">dog</span>

> Penitrem A's Km, CLint, and CLb have incompatible units: µM for a Michaelis constant and h*kg for clearances, with h*kg being unconvertible to SI.

<div class="pk-model-meta" hidden drug="Penitrem A" model-id="PenitremA_Uhlig2020_reference" status="rejected" stale="false" population="Dogs" measured-compound="Penitrem A" parameterization="mechanistic" topology="1C"></div>

## Citation
Uhlig S, Ivanova L, Voorspoels P, Fæste CK. In Vitro Toxicokinetics and Phase I Biotransformation of the Mycotoxin Penitrem A in Dogs. Toxins 12(5) (2020).
  ·  DOI: [10.3390/toxins12050293](https://doi.org/10.3390/toxins12050293)

## Population and dosing

**Population:** Dogs · condition suspected poisoning / in vitro extrapolation.

> **Species: dog.** This record comes from an animal study (dog), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kel_penitrem_a t1_2z_penitrem_a km_penitrem_a clint_penitrem_a clb_penitrem_a fm_penitrem_a"></div>

| label | parameter | value | unit |
|---|---|---|---|
| ke (min−1) | kel | 0.03 | min−1 |
| t1/2,assay (min) | t1/2z | 23.1 | min |
| KM,assay (µM) | Km | 12 | µM |
| CLint (L/(h*kg)) | CLint | 1.6 | h*kg |
| CLb (L/(h*kg)) | CLb | 0.9 | h*kg |
| fmax (%) | fm | 57 | % |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_penitrem_a/PenitremA_Uhlig2020_reference/PenitremA_Uhlig2020_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (dog), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">dog</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Penitrem A's Km, CLint, and CLb have incompatible units: µM for a Michaelis constant and h*kg for clearances, with h*kg being unconvertible to SI.**

The Michaelis constant Km is recorded in µM, a concentration unit, which conflicts with the mass-per-volume dimension required for its structural definition. The intrinsic and blood clearances (CLint, CLb) are assigned the unit h*kg, representing time multiplied by mass instead of the required volume per time per mass. This h*kg unit cannot be transformed into standard SI units, preventing valid parameter estimation. Extracted — penitrem a: kel 0.03 min−1, t1/2z 23.1 min, Km 12 µM, CLint 1.6 h*kg, CLb 0.9 h*kg, fm 57 %.

<sub>reviewed by qwen3.8-flash-next</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| ke (min−1) | `Q47` · kel | 0.03 | min−1 | 0.0005 | 1/s | 1/min | exact (1) | toxins-12-00293-t003:row1:col1 |
| t1/2,assay (min) | `Q57` · t1/2z | 23.1 | min | 1386 | s | min | llm_confirmed (0.6) | toxins-12-00293-t003:row2:col1 |
| KM,assay (µM) | `Q1` · Km | 12 | µM |  |  | µM | llm_confirmed (0.6) | toxins-12-00293-t003:row3:col1 |
| CLint (L/(h*kg)) | `Q3` · CLint | 1.6 | h*kg |  |  | h·kg | llm_confirmed (0.6) | toxins-12-00293-t003:row5:col1 |
| CLb (L/(h*kg)) | `Q23` · CLb | 0.9 | h*kg |  |  | h·kg | llm_confirmed (0.6) | toxins-12-00293-t003:row6:col1 |
| fmax (%) | `Q45` · fm | 57 | % | 0.57 |  | % | llm (0.6) | toxins-12-00293-t003:row7:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'KM,assay (µM)' → Q1 (unit '[length]' vs ontology '[mass] / [length] ** 3') — route to review
- unit_dimension_mismatch: 'CLint (L/(h*kg))' → Q3 (unit '[time] * [mass]' vs ontology '[length] ** 3 / [mass] / [time]') — route to review
- unit_dimension_mismatch: 'CLb (L/(h*kg))' → Q23 (unit '[time] * [mass]' vs ontology '[length] ** 3 / [time]') — route to review
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Penitrem A
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- table toxins-12-00293-t003: unparsed_numeric_cell
- LLM selected parameter table(s) 3

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q1 | fail | [mass] / [length] ** 3 | µM ([length]) | ['toxins-12-00293-t003:row3:col1'] |
| C5_dimension_Q23 | fail | [length] ** 3 / [time] | h*kg ([time] * [mass]) | ['toxins-12-00293-t003:row6:col1'] |
| C5_dimension_Q3 | fail | [length] ** 3 / [mass] / [time] | h*kg ([time] * [mass]) | ['toxins-12-00293-t003:row5:col1'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['toxins-12-00293-t003:row1:col1'] |
| C5_dimension_Q57 | pass | [time] |  | ['toxins-12-00293-t003:row2:col1'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.9 | ['toxins-12-00293-t003:row6:col1'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpenitrem_a%5D%20PenitremA_Uhlig2020_reference&amp;body=Drug%3A%20penitrem_a%0ARecord%3A%20PenitremA_Uhlig2020_reference%0APaper%3A%20Uhlig_2020%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_penitrem_a%2FPenitremA_Uhlig2020_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-18 20:02 UTC</sub>
