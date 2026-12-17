<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Human interferon beta&quot;,&quot;href&quot;:&quot;drugs/drug_human_interferon_beta/&quot;},{&quot;label&quot;:&quot;Prybylski_2026 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Human interferon beta — `HumanInterferonBeta_Prybylski2026_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Human interferon beta" model-id="HumanInterferonBeta_Prybylski2026_reference" status="rejected" stale="false" population="adults with dermatomyositis" measured-compound="dazukibart" parameterization="mechanistic" topology="1C"></div>

## Citation
Prybylski JP, Zhu J', Banfield C, Mukherjee A, Purohit V. Early exposure-response modeling of an interferon-beta monoclonal antibody (dazukibart) in adults with dermatomyositis. Journal of pharmacokinetics and pharmacodynamics 53(3) (2026).
  ·  DOI: [10.1007/s10928-026-10022-1](https://doi.org/10.1007/s10928-026-10022-1)

## Population and dosing

**Population:** adults with dermatomyositis · condition dermatomyositis · age group adult.

**Dosing:** 150, 600 mg, iv, multiple, every 28 h.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 0 extracted, plus 1 covariate effect.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="theta_q328_category_dazukibart"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| theta_q328_category | theta_q328_category | 0.246 |  | 6.66 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_human_interferon_beta/HumanInterferonBeta_Prybylski2026_reference/HumanInterferonBeta_Prybylski2026_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--green" title="re-read by gpt-oss-120b (confirmed, agreement 1.0). Primary extraction retained.">cross-checked ✓</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

Independently confirmed by `gpt-oss-120b`.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | RSE% | source |
|---|---|---|---|---|---|
| theta_q328_category | `Q900` · theta_q328_category | 0.246 |  | 6.66 | Prybylski_2026_table_p7_1:row2:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section iiv: 'IIV on Emax, norm, ω2 IIVEMAXNORM' routed out of structural estimates ('Interindividual Variability')
- table section iiv: 'IIV on Epla, ω2 IIVPBO' routed out of structural estimates ('Interindividual Variability')
- table section iiv: 'IIV on baseline CDASI-D, ω2 IIVCDASID' routed out of structural estimates ('Interindividual Variability')
- table section iiv: 'IIV on baseline CDASI-A, ω2 IIVCDASIA' routed out of structural estimates ('Interindividual Variability')
- column 'shr' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped unlinked row (NIL): 'Objective Function Value' — extend the ontology if this is a real PK parameter (source ['Prybylski_2026_table_p7_1:row0:col1'])
- dropped unlinked row (NIL): 'Condition Number' — extend the ontology if this is a real PK parameter (source ['Prybylski_2026_table_p7_1:row1:col1'])
- dropped PD-category row 'Emax, norm, θ EMAXNORM (%)' → Q320 (Emax, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Prybylski_2026_table_p7_1:row3:col1'])
- dropped PD-category row 'Placebo non-steady state (Epla), θ PBO (%)' → Q341 (placebo_Emax, category G13) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Prybylski_2026_table_p7_1:row4:col1'])
- dropped unlinked row (NIL): 'MPDM on Epla, θ COVS3ALLPBO (%)' — extend the ontology if this is a real PK parameter (source ['Prybylski_2026_table_p7_1:row5:col1'])
- dropped PD-category row 'CDASI-D baseline, θ CDASIDBASE' → Q324 (E0, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Prybylski_2026_table_p7_1:row7:col1'])
- dropped PD-category row 'CDASI-A baseline, θ CDASIABASE' → Q324 (E0, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Prybylski_2026_table_p7_1:row8:col1'])
- dropped PD-category row 'MPDM on baseline CDASI-A, θ COVS3CDASIA (%)' → Q324 (E0, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Prybylski_2026_table_p7_1:row9:col1'])
- dropped PD-category row 'SF-36 PFD baseline, θ SF36PFDABASE' → Q324 (E0, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Prybylski_2026_table_p7_1:row10:col1'])
- dropped PD-category row 'MPDM on baseline SF-36 PFD, θ COVS3PFD (%)' → Q324 (E0, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Prybylski_2026_table_p7_1:row11:col1'])
- dropped unlinked row (NIL): 'SF-36 MCS baseline, θ SF36MCSBASE' — extend the ontology if this is a real PK parameter (source ['Prybylski_2026_table_p7_1:row12:col1'])
- dropped PD-category row 'PhGA baseline, θ PhGABASE' → Q324 (E0, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Prybylski_2026_table_p7_1:row13:col1'])
- dropped PD-category row 'PtGA baseline, θ PtGABASE' → Q324 (E0, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Prybylski_2026_table_p7_1:row14:col1'])
- dropped PD-category row 'Enzymes baseline, θ EnzymeBASE (xULN)' → Q324 (E0, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Prybylski_2026_table_p7_1:row15:col1'])
- dropped PD-category row 'ExGA baseline, θ ExGABASE' → Q324 (E0, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Prybylski_2026_table_p7_1:row16:col1'])
- dropped PD-category row 'HAQ baseline, θ HAQBASE' → Q324 (E0, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Prybylski_2026_table_p7_1:row17:col1'])
- dropped PD-category row 'MMT8 baseline, θ MMT8BASE' → Q324 (E0, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Prybylski_2026_table_p7_1:row18:col1'])
- dropped PD-category row 'TIS PhGA baseline, θ TISPhGABASE' → Q324 (E0, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Prybylski_2026_table_p7_1:row19:col1'])
- dropped PD-category row 'Emax on CDASI-D, θ CDASIDEMAX (%)' → Q320 (Emax, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Prybylski_2026_table_p7_1:row21:col1'])
- dropped PD-category row 'Emax on CDASI-A, θ CDASIEMAX (%)' → Q320 (Emax, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Prybylski_2026_table_p7_1:row22:col1'])
- dropped PD-category row 'Emax on SF-36 PFD, θ SF36PFEDEMAX (%)' → Q320 (Emax, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Prybylski_2026_table_p7_1:row23:col1'])
- dropped PD-category row 'Emax on SF-36 MCS, θ SF36MCSEMAX (%)' → Q320 (Emax, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Prybylski_2026_table_p7_1:row24:col1'])
- dropped PD-category row 'Emax on PhGA, θ PhGAEMAX (%)' → Q320 (Emax, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Prybylski_2026_table_p7_1:row25:col1'])
- dropped PD-category row 'Emax on PtGA, θ PtGAEMAX (%)' → Q320 (Emax, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Prybylski_2026_table_p7_1:row26:col1'])
- dropped PD-category row 'Emax on Enzymes, θ EnzymeEMAX (%)' → Q320 (Emax, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Prybylski_2026_table_p7_1:row27:col1'])
- dropped PD-category row 'Emax on ExGA, θ ExGAEMAX (%)' → Q320 (Emax, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Prybylski_2026_table_p7_1:row28:col1'])
- dropped PD-category row 'Emax on HAQ, θ HAQEMAX (%)' → Q320 (Emax, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Prybylski_2026_table_p7_1:row29:col1'])
- dropped PD-category row 'Emax on MMT8, θ MMT8EMAX (%)' → Q320 (Emax, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Prybylski_2026_table_p7_1:row30:col1'])
- dropped PD-category row 'Emax on TIS PhGA, θ TISPhGAEMAX (%)' → Q320 (Emax, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Prybylski_2026_table_p7_1:row31:col1'])
- covariate effect for Q328 has no base parameter row (kept as unattached equation-variable)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=dazukibart
- molar mass: no plausible PubChem entry for 'dazukibart' ('dazukibart') — left in mass units
- molar mass: none found for 'human_interferon_beta' — its concentrations stay mass-only
- molar mass: none found for 'dazukibart' — its concentrations stay mass-only
- review gap-fill skipped: this record measures 'dazukibart', not human_interferon_beta — the review values are the parent's

**Extraction notes:**
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--green">cross-checked ✓</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | confirmed | 1.0 (6/6 fields) | none |

_All readers agree on the compared fields of this record._

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | obtained |
|---|---|---|
| C0_has_structural_params | fail | 0 |
| C0b_disposition_core | fail |  |
| C8_topology | pass |  |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bhuman_interferon_beta%5D%20HumanInterferonBeta_Prybylski2026_reference&amp;body=Drug%3A%20human_interferon_beta%0ARecord%3A%20HumanInterferonBeta_Prybylski2026_reference%0APaper%3A%20Prybylski_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_human_interferon_beta%2FHumanInterferonBeta_Prybylski2026_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-14 23:14 UTC</sub>
