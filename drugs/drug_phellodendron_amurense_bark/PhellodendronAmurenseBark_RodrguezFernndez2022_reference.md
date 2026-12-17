<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Phellodendron amurense bark&quot;,&quot;href&quot;:&quot;drugs/drug_phellodendron_amurense_bark/&quot;},{&quot;label&quot;:&quot;Rodr\u00edguez-Fern\u00e1ndez_2022 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Phellodendron amurense bark — `PhellodendronAmurenseBark_RodrguezFernndez2022_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Phellodendron amurense bark" model-id="PhellodendronAmurenseBark_RodrguezFernndez2022_reference" status="rejected" stale="false" population="adults with psoriasis" measured-compound="phellodendron amurense bark" parameterization="apparent" topology="3C"></div>

## Citation
Rodríguez-Fernández K, Mangas-Sanjuán V, Merino-Sanjuán M, Martorell-Calatayud A, Mateu-Puchades A, Climente-Martí M et al. Impact of Pharmacokinetic and Pharmacodynamic Properties of Monoclonal Antibodies in the Management of Psoriasis. Pharmaceutics 14(3) (2022).
  ·  DOI: [10.3390/pharmaceutics14030654](https://doi.org/10.3390/pharmaceutics14030654)

## Population and dosing

**Population:** adults with psoriasis · condition psoriasis · age group adult.

## Model

**Structure:** 3-compartment; no model was built for this record.  
**Parameterization:** CL/F, V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 6 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_f_phellodendron_amurense_bark v_f_phellodendron_amurense_bark kabs_phellodendron_amurense_bark cl_phellodendron_amurense_bark v1_phellodendron_amurense_bark v2_phellodendron_amurense_bark"></div>

| label | parameter | value | unit |
|---|---|---|---|
| CL/F | CL/F | 1.38 | L/d |
| V/F | V/F | 24.9 | L |
| ka | kabs | 0.908 | day−1 |
| CL | CL | 0.19 | L/day |
| VC | V1 | 3.61 | L |
| VP | V2 | 2.87 | L |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_phellodendron_amurense_bark/PhellodendronAmurenseBark_RodrguezFernndez2022_reference/PhellodendronAmurenseBark_RodrguezFernndez2022_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.455). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has phellodendron amurense bark, the second reading unknown; it also differs on 5 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| CL/F | `Q27` · CL/F | 1.38 | L/d | 1.597e-08 | m3/s | L/h | exact (1) | Rodríguez-Fernández_2022:other_prose |
| V/F | `Q76` · V/F | 24.9 | L | 0.0249 | m3 | L | exact (1) | Rodríguez-Fernández_2022:other_prose |
| ka | `Q49` · kabs | 0.908 | day−1 | 1.051e-05 | 1/s | 1/h | exact (1) | Rodríguez-Fernández_2022:other_prose |
| CL | `Q22` · CL | 0.19 | L/day | 2.199e-09 | m3/s | L/h | exact (1) | Rodríguez-Fernández_2022:other_prose |
| VC | `Q63` · V1 | 3.61 | L | 0.00361 | m3 | L | exact (1) | Rodríguez-Fernández_2022:other_prose |
| VP | `Q64` · V2 | 2.87 | L | 0.00287 | m3 | L | exact (1) | Rodríguez-Fernández_2022:other_prose |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section iiv: 'Adalimumab [70]' routed out of structural estimates ('PK Parameters / CL IIV, %CV (%RSE)')
- table section iiv: 'Adalimumab [70]' routed out of structural estimates ('PK Parameters / VC IIV, %CV (%RSE)')
- table section iiv: 'Golimumab [71]' routed out of structural estimates ('PK Parameters / CL IIV, %CV (%RSE)')
- table section iiv: 'Golimumab [71]' routed out of structural estimates ('PK Parameters / VC IIV, %CV (%RSE)')
- table section iiv: 'Ustekinumab [74,75]' routed out of structural estimates ('PK Parameters / ka IIV, %CV (%RSE)')
- table section iiv: 'Ustekinumab [74,75]' routed out of structural estimates ('PK Parameters / CL IIV, %CV (%RSE)')
- table section iiv: 'Ustekinumab [74,75]' routed out of structural estimates ('PK Parameters / VC IIV, %CV (%RSE)')
- table section iiv: 'Ustekinumab [77]' routed out of structural estimates ('PK Parameters / CL IIV, %CV (%RSE)')
- table section iiv: 'Ustekinumab [77]' routed out of structural estimates ('PK Parameters / VC IIV, %CV (%RSE)')
- table section iiv: 'Secukinumab [81]' routed out of structural estimates ('PK Parameters / ka IIV, %CV (%RSE)')
- table section iiv: 'Secukinumab [81]' routed out of structural estimates ('PK Parameters / CL IIV, %CV (%RSE)')
- table section iiv: 'Secukinumab [81]' routed out of structural estimates ('PK Parameters / VC IIV, %CV (%RSE)')
- table section iiv: 'Secukinumab [81]' routed out of structural estimates ('PK Parameters / VP IIV, %CV (%RSE)')
- table section iiv: 'Brodalumab [92]' routed out of structural estimates ('PK Parameters / ka IIV, %CV (%RSE)')
- table section iiv: 'Brodalumab [92]' routed out of structural estimates ('PK Parameters / VC IIV, %CV (%RSE)')
- table section iiv: 'Brodalumab [92]' routed out of structural estimates ('PK Parameters / Vmax, IIV, %CV (%RSE)')
- table section iiv: 'Brodalumab [92]' routed out of structural estimates ('PK Parameters / CL IIV, %CV (%RSE)')
- table section iiv: 'Brodalumab [92]' routed out of structural estimates ('PK Parameters / Q IIV % (%RSE)')
- table section iiv: 'Brodalumab [92]' routed out of structural estimates ('PK Parameters / VP IIV, %CV (%RSE)')
- table section iiv: 'Brodalumab [91]' routed out of structural estimates ('PK Parameters / ka IIV, %CV (%RSE)')
- table section iiv: 'Brodalumab [91]' routed out of structural estimates ('PK Parameters / CL IIV, %CV (%RSE)')
- table section iiv: 'Brodalumab [91]' routed out of structural estimates ('PK Parameters / VC IIV, %CV (%RSE)')
- table section iiv: 'Brodalumab [91]' routed out of structural estimates ('PK Parameters / Q IIV % (%RSE)')
- table section iiv: 'Brodalumab [91]' routed out of structural estimates ('PK Parameters / VP IIV, %CV (%RSE)')
- table section iiv: 'Guselkumab [94]' routed out of structural estimates ('PK Parameters / CL IIV, %CV (%RSE)')
- table section iiv: 'Guselkumab [94]' routed out of structural estimates ('PK Parameters / VC IIV, %CV (%RSE)')
- table section iiv: 'Guselkumab [97]' routed out of structural estimates ('PK Parameters / ka IIV, %CV (%RSE)')
- table section iiv: 'Guselkumab [97]' routed out of structural estimates ('PK Parameters / CL IIV, %CV (%RSE)')
- table section iiv: 'Guselkumab [97]' routed out of structural estimates ('PK Parameters / VC IIV, %CV (%RSE)')
- table section iiv: 'Tildrakizumab [99]' routed out of structural estimates ('PK Parameters / ka IIV, %CV (%RSE)')
- table section iiv: 'Tildrakizumab [99]' routed out of structural estimates ('PK Parameters / CL IIV, %CV (%RSE)')
- table section iiv: 'Tildrakizumab [99]' routed out of structural estimates ('PK Parameters / VC IIV, %CV (%RSE)')
- table section iiv: 'Risankizumab [105]' routed out of structural estimates ('PK Parameters / ka IIV, %CV (%RSE)')
- table section iiv: 'Risankizumab [105]' routed out of structural estimates ('PK Parameters / CL IIV, %CV (%RSE)')
- table section iiv: 'Risankizumab [105]' routed out of structural estimates ('PK Parameters / VC IIV, %CV (%RSE)')
- table section iiv: 'Risankizumab [109]' routed out of structural estimates ('PK Parameters / ka IIV, %CV (%RSE)')
- table section iiv: 'Risankizumab [109]' routed out of structural estimates ('PK Parameters / CL IIV, %CV (%RSE)')
- table section iiv: 'Risankizumab [109]' routed out of structural estimates ('PK Parameters / VC IIV, %CV (%RSE)')
- column 'dosing regimen' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped unlinked row (NIL): 'Infliximab' — extend the ontology if this is a real PK parameter (source ['Rodríguez-Fernández_2022_table_1:row2:col4'])
- salvaged Q27 ('CL/F'=1.38) from results prose — parameter table was unreadable
- salvaged Q76 ('V/F'=24.9) from results prose — parameter table was unreadable
- salvaged Q49 ('ka'=0.908) from results prose — parameter table was unreadable
- salvaged Q22 ('CL'=0.19) from results prose — parameter table was unreadable
- salvaged Q63 ('VC'=3.61) from results prose — parameter table was unreadable
- salvaged Q64 ('VP'=2.87) from results prose — parameter table was unreadable
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=phellodendron amurense bark
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- structure disagreement: deterministic 3C vs LLM 2C — review compartment count
- status held at "Needs review" — not promoted
- molar mass: none found for 'phellodendron_amurense_bark' — its concentrations stay mass-only
- molar mass: none found for 'phellodendron amurense bark' — its concentrations stay mass-only

**Extraction notes:**
- table pharmaceutics-14-00654-t003: ambiguous_uncertainty_binding
- table pharmaceutics-14-00654-t003: ragged_grid
- table pharmaceutics-14-00654-t003: unparsed_numeric_cell
- table pharmaceutics-14-00654-t003: representations disagree; selected evidence retained, not merged
- table Rodríguez-Fernández_2022_table_1: unparsed_numeric_cell
- companion parameter table 1 transcribed (1 record(s))

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.455 (5/11 fields) | 6 |

<details><summary>6 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[cl]` | 0.19 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[clearance values of mabs for psoriasis]` |  | 90 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vc]` | 3.61 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vp]` | 2.87 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | phellodendron amurense bark | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | phellodendron amurense bark | unknown | mismatch |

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
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | fail |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.00792 L/h | ['Rodríguez-Fernández_2022:other_prose'] |
| C9_phys_window_Q27 | pass | clearance within physiological range | 0.0575 L/h | ['Rodríguez-Fernández_2022:other_prose'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 3.61 L | ['Rodríguez-Fernández_2022:other_prose'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 2.87 L | ['Rodríguez-Fernández_2022:other_prose'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 24.9 L | ['Rodríguez-Fernández_2022:other_prose'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bphellodendron_amurense_bark%5D%20PhellodendronAmurenseBark_RodrguezFernndez2022_reference&amp;body=Drug%3A%20phellodendron_amurense_bark%0ARecord%3A%20PhellodendronAmurenseBark_RodrguezFernndez2022_reference%0APaper%3A%20Rodr%C3%ADguez-Fern%C3%A1ndez_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_phellodendron_amurense_bark%2FPhellodendronAmurenseBark_RodrguezFernndez2022_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-14 17:03 UTC</sub>
