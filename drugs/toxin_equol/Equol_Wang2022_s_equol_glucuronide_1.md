<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Animal toxins&quot;,&quot;href&quot;:&quot;toxins/ANIM.md&quot;},{&quot;label&quot;:&quot;Equol&quot;,&quot;href&quot;:&quot;drugs/toxin_equol/&quot;},{&quot;label&quot;:&quot;Wang_2022 \u00b7 s_equol_glucuronide_1&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Equol_Setchell2009_reference&quot;,&quot;label&quot;:&quot;Setchell_2009_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_equol/Equol_Setchell2009_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Equol_Kim2022_reference&quot;,&quot;label&quot;:&quot;Kim_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_equol/Equol_Kim2022_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Equol — `Equol_Wang2022_s_equol_glucuronide_1`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.40).">human + animal</span>

> Vmax and CLint for S-equol have units of min mg, which are dimensionally invalid for metabolic rate and clearance parameters.

<div class="pk-model-meta" hidden drug="Equol" model-id="Equol_Wang2022_s_equol_glucuronide_1" status="rejected" stale="false" population="Humans (S-equol producers and nonproducers)" measured-compound="Daidzein" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
Wang Q, Spenkelink B, Boonpawa R, Rietjens IMCM. Use of Physiologically Based Pharmacokinetic Modeling to Predict Human Gut Microbial Conversion of Daidzein to S-Equol. Journal of agricultural and food chemistry 70(1):343–352 (2022).
  ·  DOI: [10.1021/acs.jafc.1c03950](https://doi.org/10.1021/acs.jafc.1c03950)

## Population and dosing

**Population:** Humans (S-equol producers and nonproducers) · condition dietary exposure · age group adult · n = 25.

> **Species: human + animal.** The paper reports both human and animal data; check which group this record describes before reading it as human pharmacology (read from the LLM relevance screen, p(non-human) 0.40).

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="vmax_s_equol km_s_equol clint_s_equol kel_daidzein"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Vmaxa (nmol/(min mg) S9 protein) | Vmax | 4.62 | min mg |
| Kma (μM) | Km | 20.28 | μM |
| catalytic efficiencyb (mL/(min mg) S9 protein) | CLint | 0.23 | min mg |
| rate constant | kel | 4.56 | /h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_equol/Equol_Wang2022_s_equol_glucuronide_1/Equol_Wang2022_s_equol_glucuronide_1_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.40).">human + animal</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Vmax and CLint for S-equol have units of min mg, which are dimensionally invalid for metabolic rate and clearance parameters.**

The record lists Vmax for S-equol as 4.62 min mg and CLint as 0.23 min mg. These units combine time and mass multiplicatively rather than as a ratio, conflicting with the required dimensions of rate and clearance. Consequently, the model was rejected due to dimensional inconsistencies in the structural parameters. Extracted — equol: Vmax 4.62 min mg, Km 20.3 μM, CLint 0.23 min mg; Daidzein: kel 4.56 /h.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Vmaxa (nmol/(min mg) S9 protein) | `Q66` · Vmax | 4.62 | min mg |  |  | min·mg | llm (0.6) | tbl3:row1:col1 |
| Kma (μM) | `Q1` · Km | 20.28 | μM |  |  | µM | llm (0.6) | tbl3:row2:col1 |
| catalytic efficiencyb (mL/(min mg) S9 protein) | `Q3` · CLint | 0.23 | min mg |  |  | min·mg | llm (0.6) | tbl3:row3:col1 |
| rate constant | `Q47` · kel | 4.56 | /h | 0.001267 | 1/s | 1/h | toxin_unit_relink (0.85) | Wang_2022:prose |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 's-equol glucuronide-1' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- unit_dimension_mismatch: 'Vmaxa (nmol/(min mg) S9 protein)' → Q66 (unit '[time] * [mass]' vs ontology '[mass] / [time]') — route to review
- unit_dimension_mismatch: 'Kma (μM)' → Q1 (unit '[length]' vs ontology '[mass] / [length] ** 3') — route to review
- unit_dimension_mismatch: 'catalytic efficiencyb (mL/(min mg) S9 protein)' → Q3 (unit '[time] * [mass]' vs ontology '[length] ** 3 / [mass] / [time]') — route to review
- unit_dimension_mismatch: 'scaled Vmaxc (μmol/(h kg) bw)' → Q66 (unit '[time] * [mass]' vs ontology '[mass] / [time]') — route to review
- dropped duplicate Q66 ('scaled Vmaxc (μmol/(h kg) bw)', value '1018.74') — already have one for this compound
- unit_dimension_mismatch: 'scaled catalytic efficiencyd (L/(h kg) bw)' → Q66 (unit '[time] * [mass]' vs ontology '[mass] / [time]') — route to review
- dropped duplicate Q66 ('scaled catalytic efficiencyd (L/(h kg) bw)', value '50.23') — already have one for this compound
- salvaged Q47 ('rate constant'=4.56) from results prose — parameter table was unreadable
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Daidzein
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: prose indicates saturable/MM/TMDD/time-varying kinetics — manual_model_class
- template fit: none — nonlinear / manual model class
- status held at "Needs review" — not promoted
- population split: 's-equol glucuronide-1' subgroup of Wang_2022 (paper reports 11 populations: dhd, o-dma, s-equol, s-equol glucuronide-1, s-equol glucuronide-2, s-equol nonproducers / dhd, s-equol nonproducers / o-dma, s-equol producers / dhd, s-equol producers / o-dma, s-equol producers / s-equol, s-equol sulfate)
- row roles (LLM): model_class=pbpk; 7/7 row label(s) assigned, 0 linked by role; re-tagged Daidzein→S-equol ×48
- review gap-fill skipped: this record measures 'Daidzein', not equol — the review values are the parent's

**Extraction notes:**
- companion parameter table 2 transcribed (15 record(s))
- table Wang_2022_table_5: unknown_column_role
- companion parameter table 5 transcribed (24 record(s))
- no LLM table selection; kept 3 deterministically-scored parameter table(s)
- toxin: the located table(s) gave no kinetic value — 6 record(s) read from the paper's prose

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q1 | fail | [mass] / [length] ** 3 | μM ([length]) | ['tbl3:row2:col1'] |
| C5_dimension_Q3 | fail | [length] ** 3 / [mass] / [time] | min mg ([time] * [mass]) | ['tbl3:row3:col1'] |
| C5_dimension_Q66 | fail | [mass] / [time] | min mg ([time] * [mass]) | ['tbl3:row1:col1'] |
| C8_topology | fail |  |  |  |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bequol%5D%20Equol_Wang2022_s_equol_glucuronide_1&amp;body=Drug%3A%20equol%0ARecord%3A%20Equol_Wang2022_s_equol_glucuronide_1%0APaper%3A%20Wang_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_equol%2FEquol_Wang2022_s_equol_glucuronide_1%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-10 05:08 UTC</sub>
