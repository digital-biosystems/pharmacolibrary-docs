<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01D&quot;,&quot;href&quot;:&quot;atc/L01D.md&quot;},{&quot;label&quot;:&quot;mitomycin&quot;,&quot;href&quot;:&quot;drugs/drug_mitomycin/&quot;},{&quot;label&quot;:&quot;Kuzuya_1994 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Mitomycin_den1983_reference&quot;,&quot;label&quot;:&quot;den_1983_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_mitomycin/Mitomycin_den1983_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# mitomycin — `Mitomycin_Kuzuya1994_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> Only clearance was extracted — no volume.

<div class="pk-model-meta" hidden drug="mitomycin" model-id="Mitomycin_Kuzuya1994_reference" status="needs_review" stale="false" population="patients with peritoneal malignancies" measured-compound="mitomycin C and 5-fluorouracil" parameterization="mechanistic" topology="1C"></div>

## Citation
Kuzuya T, Yamauchi M, Ito A, Hasegawa M, Hasegawa T, Nabeshima T. Pharmacokinetic characteristics of 5-fluorouracil and mitomycin C in intraperitoneal chemotherapy. The Journal of pharmacy and pharmacology 46(8):685–689 (1994).
  ·  DOI: [10.1111/j.2042-7158.1994.tb03883.x](https://doi.org/10.1111/j.2042-7158.1994.tb03883.x)

## Population and dosing

**Population:** patients with peritoneal malignancies · condition peritoneal malignancies · age group adult.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="auc_ratio_mitomycin_c_and_5_fluorouracil t1_2z_mitomycin_c_and_5_fluorouracil kabs_mitomycin_c_and_5_fluorouracil cl_mitomycin_c_and_5_fluorouracil"></div>

| label | parameter | value | unit |
|---|---|---|---|
| 5-Fluorouracil concentrations in the peritoneal fluid | AUC ratio | 1000 | times those in serum |
| t1/2p | t1/2z | 1.0 | h |
| ka | kabs | 0.71 | h-1 |
| CLp | CL | 1.8 | L/h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_mitomycin/Mitomycin_Kuzuya1994_reference/Mitomycin_Kuzuya1994_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.077), qwen3.8-27b (not confirmed, agreement 0.0). Primary extraction retained.">cross-check: disputed 0/2</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Only clearance was extracted — no volume.**

A model needs both clearance and volume; without the volume it could only be built on a library default, so it was not. Only the abstract was available, so reported summary statistics stand in for a fitted model. None of the extracted parameters is mitomycin's own; they describe mitomycin C and 5-fluorouracil. Extracted — mitomycin C and 5-fluorouracil: AUC ratio 1e+03 times those in serum, t1/2z 1 h, kabs 0.71 h-1, CL 1.8 L/h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has mitomycin C and 5-fluorouracil, the second reading mitomycin C; it also differs on 11 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| 5-Fluorouracil concentrations in the peritoneal fluid | `Q21` · AUC ratio | 1000 | times those in serum |  |  | s·erum·in·those·times | llm (0.6) | Kuzuya_1994:abstract |
| t1/2p | `Q57` · t1/2z | 1.0 | h | 3600 | s | h | llm (0.6) | Kuzuya_1994:abstract, Kuzuya_1994:abstract |
| ka | `Q49` · kabs | 0.71 | h-1 | 0.0001972 | 1/s | 1/h | exact (1) | Kuzuya_1994:abstract, Kuzuya_1994:abstract |
| CLp | `Q22` · CL | 1.8 | L/h | 5e-07 | m3/s | L/h | exact (1) | Kuzuya_1994:abstract, Kuzuya_1994:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_unknown: 'times those in serum' (AUC ratio)
- dropped unlinked row (NIL): 'mitomycin C concentrations' — extend the ontology if this is a real PK parameter (source ['Kuzuya_1994:abstract'])
- dropped duplicate Q21 ('ratio of peritoneal fluid AUC to serum AUC', value 1400) — already have one for this compound
- dropped unlinked row (NIL): 'Vds/F' — extend the ontology if this is a real PK parameter (source ['Kuzuya_1994:abstract', 'Kuzuya_1994:abstract'])
- unit_dimension_unknown: 'L h-1 m-2' (CL)
- implicit units: 'CLp' → L/h (from the popPK convention: 'No unit is provided in the text or table. In population PK, total clearance (CL) is conventionally reported in L/h. The ')
- apparent-by-design (ADVISORY, codes unchanged): extravascular dosing with no identifiable F, so these reported disposition parameters are likely apparent unless the model puts first-pass in its structure — Q22 (CLp)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=mitomycin C and 5-fluorouracil
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- molar mass: no plausible PubChem entry for 'mitomycin C and 5-fluorouracil' ('no full name in the paper') — left in mass units
- molar mass: none found for 'mitomycin C and 5-fluorouracil' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Kuzuya_1994_metadata.yaml (12 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  ·  0 of 2 readers agree  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.077 (1/13 fields) | 12 |
| `qwen3.8-27b` | not confirmed | 0.0 (0/10 fields) | 10 |

<details><summary>22 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.parameterization` | mechanistic | apparent | mismatch |
| `gpt-oss-120b` | `parameters[5-fluorouracil concentrations in the peritoneal fluid]` | 1000 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[clp]` |  | 1.8 | only_one_extracted |
| `gpt-oss-120b` | `parameters[clp]` | 1.8 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[ka]` |  | 0.71 | only_one_extracted |
| `gpt-oss-120b` | `parameters[ka]` | 0.71 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[peritoneal fluid auc / serum auc]` |  | 1400 | only_one_extracted |
| `gpt-oss-120b` | `parameters[t1/2p]` |  | 1.0 | only_one_extracted |
| `gpt-oss-120b` | `parameters[t1/2p]` | 1.0 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vds/f]` |  | 78 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | mitomycin C and 5-fluorouracil | mitomycin C | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | mitomycin C and 5-fluorouracil | mitomycin C | mismatch |
| `qwen3.8-27b` | `model.links` | [] | [['mitomycin c', '5-fluorouracil', 'interconversion']] | mismatch |
| `qwen3.8-27b` | `model.parameterization` | mechanistic | apparent | mismatch |
| `qwen3.8-27b` | `parameters[5-fluorouracil concentrations in the peritoneal fluid]` |  | 1000 | only_one_extracted |
| `qwen3.8-27b` | `parameters[5-fluorouracil concentrations in the peritoneal fluid]` | 1000 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[clearance in the peritoneal cavity]` |  | 1.8 | only_one_extracted |
| `qwen3.8-27b` | `parameters[the apparent volume of distribution]` |  | 78 | only_one_extracted |
| `qwen3.8-27b` | `parameters[the rate constant from the peritoneal fluid to the systemic circulation]` |  | 0.71 | only_one_extracted |
| `qwen3.8-27b` | `parameters[the ratio of peritoneal fluid auc to serum auc]` |  | 1400 | only_one_extracted |
| `qwen3.8-27b` | `screen.dose_compound` | mitomycin C | 5-fluorouracil and mitomycin C | mismatch |
| `qwen3.8-27b` | `screen.primary_analyte` | mitomycin C | 5-fluorouracil and mitomycin C | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Kuzuya_1994:abstract', 'Kuzuya_1994:abstract'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Kuzuya_1994:abstract', 'Kuzuya_1994:abstract'] |
| C5_dimension_Q57 | pass | [time] |  | ['Kuzuya_1994:abstract', 'Kuzuya_1994:abstract'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 1.8 | ['Kuzuya_1994:abstract', 'Kuzuya_1994:abstract'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 1.8 L/h | ['Kuzuya_1994:abstract', 'Kuzuya_1994:abstract'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmitomycin%5D%20Mitomycin_Kuzuya1994_reference&amp;body=Drug%3A%20mitomycin%0ARecord%3A%20Mitomycin_Kuzuya1994_reference%0APaper%3A%20Kuzuya_1994%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_mitomycin%2FMitomycin_Kuzuya1994_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-24 01:50 UTC</sub>
