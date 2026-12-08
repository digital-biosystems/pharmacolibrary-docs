<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Airborne pollutants&quot;,&quot;href&quot;:&quot;toxins/AIR.md&quot;},{&quot;label&quot;:&quot;Plutonium&quot;,&quot;href&quot;:&quot;drugs/toxin_plutonium/&quot;},{&quot;label&quot;:&quot;Mussalo-Rauhamaa_1984 \u00b7 inhalation_intake_southern_finns&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Plutonium_Dumit2025_reference&quot;,&quot;label&quot;:&quot;Dumit_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_plutonium/Plutonium_Dumit2025_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Plutonium — `Plutonium_MussaloRauhamaa1984_inhalation_intake_southern_fin`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The paper reports none of the model's key parameters.

<div class="pk-model-meta" hidden drug="Plutonium" model-id="Plutonium_MussaloRauhamaa1984_inhalation_intake_southern_fin" status="rejected" stale="false" population="Finnish Lapps and southern Finns" measured-compound="Plutonium" parameterization="mechanistic" topology="1C"></div>

## Citation
Mussalo-Rauhamaa H, Jaakkola T, Miettinen JK, Laiho K. Plutonium in Finnish Lapps--an estimate of the gastrointestinal absorption of plutonium by man based on a comparison of the plutonium content of Lapps and southern Finns. Health physics 46(3):549–559 (1984).
  ·  DOI: [10.1097/00004032-198403000-00006](https://doi.org/10.1097/00004032-198403000-00006)

## Population and dosing

**Population:** Finnish Lapps and southern Finns · condition chronic dietary exposure · age group adult.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 0 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="equation_variable_plutonium"></div>

| label | parameter | value | unit |
|---|---|---|---|
| 1965 | equation variable | 0.74 | pCi |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_plutonium/Plutonium_MussaloRauhamaa1984_inhalation_intake_southern_fin/Plutonium_MussaloRauhamaa1984_inhalation_intake_southern_fin_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The paper reports none of the model's key parameters.**

No clearance, volume or rate constant of the model is reported in it. A reported unit could not be converted (equation variable), so that value has no SI equivalent. No parameter values were extracted.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | unit_canonical | link | source |
|---|---|---|---|---|---|---|
| 1965 | `Q900` · equation variable | 0.74 | pCi | pci | llm (0.6) | Mussalo-Rauhamaa_1984_table_6:row11:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'inhalation intake: southern finns' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped unlinked row (NIL): '1954*' — extend the ontology if this is a real PK parameter (source ['Mussalo-Rauhamaa_1984_table_6:row0:col1'])
- dropped unlinked row (NIL): '1955' — extend the ontology if this is a real PK parameter (source ['Mussalo-Rauhamaa_1984_table_6:row1:col1'])
- dropped unlinked row (NIL): '1956' — extend the ontology if this is a real PK parameter (source ['Mussalo-Rauhamaa_1984_table_6:row2:col1'])
- dropped unlinked row (NIL): '1957' — extend the ontology if this is a real PK parameter (source ['Mussalo-Rauhamaa_1984_table_6:row3:col1'])
- dropped unlinked row (NIL): '1958' — extend the ontology if this is a real PK parameter (source ['Mussalo-Rauhamaa_1984_table_6:row4:col1'])
- dropped unlinked row (NIL): '1959' — extend the ontology if this is a real PK parameter (source ['Mussalo-Rauhamaa_1984_table_6:row5:col1'])
- dropped unlinked row (NIL): '1960' — extend the ontology if this is a real PK parameter (source ['Mussalo-Rauhamaa_1984_table_6:row6:col1'])
- dropped unlinked row (NIL): '1961' — extend the ontology if this is a real PK parameter (source ['Mussalo-Rauhamaa_1984_table_6:row7:col1'])
- dropped unlinked row (NIL): '1962' — extend the ontology if this is a real PK parameter (source ['Mussalo-Rauhamaa_1984_table_6:row8:col1'])
- dropped unlinked row (NIL): '1963' — extend the ontology if this is a real PK parameter (source ['Mussalo-Rauhamaa_1984_table_6:row9:col1'])
- dropped unlinked row (NIL): '1964' — extend the ontology if this is a real PK parameter (source ['Mussalo-Rauhamaa_1984_table_6:row10:col1'])
- unit_dimension_unknown: 'pCi' (equation variable)
- dropped unlinked row (NIL): '1966' — extend the ontology if this is a real PK parameter (source ['Mussalo-Rauhamaa_1984_table_6:row12:col1'])
- dropped unlinked row (NIL): '1967' — extend the ontology if this is a real PK parameter (source ['Mussalo-Rauhamaa_1984_table_6:row13:col1'])
- dropped unlinked row (NIL): '1968' — extend the ontology if this is a real PK parameter (source ['Mussalo-Rauhamaa_1984_table_6:row14:col1'])
- dropped unlinked row (NIL): '1969' — extend the ontology if this is a real PK parameter (source ['Mussalo-Rauhamaa_1984_table_6:row15:col1'])
- dropped unlinked row (NIL): '1970' — extend the ontology if this is a real PK parameter (source ['Mussalo-Rauhamaa_1984_table_6:row16:col1'])
- dropped unlinked row (NIL): '1971' — extend the ontology if this is a real PK parameter (source ['Mussalo-Rauhamaa_1984_table_6:row17:col1'])
- dropped unlinked row (NIL): '1972' — extend the ontology if this is a real PK parameter (source ['Mussalo-Rauhamaa_1984_table_6:row18:col1'])
- dropped unlinked row (NIL): '1973' — extend the ontology if this is a real PK parameter (source ['Mussalo-Rauhamaa_1984_table_6:row19:col1'])
- dropped unlinked row (NIL): '1974' — extend the ontology if this is a real PK parameter (source ['Mussalo-Rauhamaa_1984_table_6:row20:col1'])
- dropped unlinked row (NIL): '1975' — extend the ontology if this is a real PK parameter (source ['Mussalo-Rauhamaa_1984_table_6:row21:col1'])
- dropped unlinked row (NIL): '1976' — extend the ontology if this is a real PK parameter (source ['Mussalo-Rauhamaa_1984_table_6:row22:col1'])
- dropped unlinked row (NIL): '1977' — extend the ontology if this is a real PK parameter (source ['Mussalo-Rauhamaa_1984_table_6:row23:col1'])
- dropped unlinked row (NIL): '1978' — extend the ontology if this is a real PK parameter (source ['Mussalo-Rauhamaa_1984_table_6:row24:col1'])
- table mostly unlinked (24/25 table-cell rows NIL) — likely the wrong table was located, not 1 genuinely-missing ontology parameter(s); "Needs review" instead of building a model from the residual linked cell(s)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Plutonium
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- population split: 'inhalation intake: southern finns' subgroup of Mussalo-Rauhamaa_1984 (paper reports 4 populations: dietary intake: lapps, dietary intake: southern finns, inhalation intake: lapps, inhalation intake: southern finns)
- review gap-fill skipped: this record carries no value of its own, and a model assembled entirely from other papers is not this paper's model

**Extraction notes:**
- no LLM table selection; kept 2 deterministically-scored parameter table(s)
- table Mussalo-Rauhamaa_1984_table_1: no_numeric_grid
- table Mussalo-Rauhamaa_1984_table_1: unparsed_numeric_cell
- table Mussalo-Rauhamaa_1984_table_6: missing_label
- toxin: the located table(s) gave no kinetic value — 16 record(s) read from the paper's prose

## Validation

**Scholar closed-form checks:**

| check | status | obtained | source |
|---|---|---|---|
| C0_has_structural_params | fail | 0 |  |
| C0b_disposition_core | fail |  |  |
| C5_dimension_Q900 | pass | pCi | ['Mussalo-Rauhamaa_1984_table_6:row11:col1'] |
| C8_topology | pass |  |  |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bplutonium%5D%20Plutonium_MussaloRauhamaa1984_inhalation_intake_southern_fin&amp;body=Drug%3A%20plutonium%0ARecord%3A%20Plutonium_MussaloRauhamaa1984_inhalation_intake_southern_fin%0APaper%3A%20Mussalo-Rauhamaa_1984%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_plutonium%2FPlutonium_MussaloRauhamaa1984_inhalation_intake_southern_fin%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-09 08:04 UTC</sub>
