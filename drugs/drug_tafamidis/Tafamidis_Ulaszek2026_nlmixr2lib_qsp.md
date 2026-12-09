<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N07X&quot;,&quot;href&quot;:&quot;atc/N07X.md&quot;},{&quot;label&quot;:&quot;tafamidis&quot;,&quot;href&quot;:&quot;drugs/drug_tafamidis/&quot;},{&quot;label&quot;:&quot;Ulaszek_2026 \u00b7 nlmixr2lib_qsp&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# tafamidis — `Tafamidis_Ulaszek2026_nlmixr2lib_qsp`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The paper reports none of the model's key parameters; nlmixr2lib_structure_unsupported: states complex_ttr1, complex_ttr2, ttr_free, ttr_monomer, complex_albumin, albumin (+2 more).

<div class="pk-model-meta" hidden drug="tafamidis" model-id="Tafamidis_Ulaszek2026_nlmixr2lib_qsp" status="needs_review" stale="false" population="virtual healthy male subjects aged 30-40 years" measured-compound="tafamidis" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
Ulaszek S, Lisowski B, Wiśniowska B, Polak S. Exploring Tafamidis Effects Through PBPK-QSP Modelling. Pharmaceutics 18(3) (2026).
  ·  DOI: [10.3390/pharmaceutics18030367](https://doi.org/10.3390/pharmaceutics18030367)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Ulaszek_2026_tafamidis_qsp`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Ulaszek_2026_tafamidis_qsp.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at ALB = 4.2, CP_TAFAMIDIS_UM = None, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve.

## Population and dosing

**Population:** Healthy volunteers (virtual). The tafamidis PBPK component was evaluated against three phase I studies in healthy volunteers: the thorough-QT study NCT01775761 (n = 42, single 400 mg), the food-effect study B3461054 (n = 16, single 80 mg fasted and fed) and the bioequivalence study B3461056 (n = 30 · condition Healthy volunteers (virtual). The tafamidis PBPK component was evaluated against three phase I studies in healthy volunteers: the thorough-QT study NCT01775761 (n = 42, single 400 mg), the food-effect study B3461054 (n = 16, single 80 mg fasted and fed) and the bioequivalence study B3461056 (n = 30 · n = 30.

**Dosing:** iv.

**Dosed compound ≠ measured compound:** dosed tafamidis meglumine, measured tafamidis.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 0 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

_No resolved parameters._

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The paper reports none of the model's key parameters; nlmixr2lib_structure_unsupported: states complex_ttr1, complex_ttr2, ttr_free, ttr_monomer, complex_albumin, albumin (+2 more).**

No clearance, volume or rate constant of the model is reported in it. No model template covers this structure. No parameter values were extracted.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Ulaszek_2026_tafamidis_qsp (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

**Extraction notes:**
- unparsed cell pharmaceutics-18-00367-t002:row2:col2 = '171,000 (125,000–258,000)'
- unparsed cell pharmaceutics-18-00367-t002:row2:col3 = '179,721 (127,744–254,519)'
- unparsed cell pharmaceutics-18-00367-t002:row5:col2 = '8950 (6580–14,600)'
- unparsed cell pharmaceutics-18-00367-t002:row5:col3 = '9085 (6819.28–12,840.15)'
- unparsed cell pharmaceutics-18-00367-t002:row7:col2 = '2.0 (0.5–6.0)'
- unparsed cell pharmaceutics-18-00367-t002:row7:col3 = '1.90 (1.18–3.84)'
- unparsed cell pharmaceutics-18-00367-t002:row10:col3 = '1.5 (0.5–4.05)'
- unparsed cell pharmaceutics-18-00367-t002:row10:col4 = '2.26 (1.33–4.53)'
- unparsed cell pharmaceutics-18-00367-t002:row15:col3 = '2.0 (1–6)'
- unparsed cell pharmaceutics-18-00367-t002:row15:col4 = '2.3 (1.37–5.07)'
- unparsed cell Ulaszek_2026_table_2:row1:col3 = 'Based on Ingenbleek et al. dataset, as explained in “Population-level sampling of TTR concentrations” section [9,14,42].'
- unparsed cell Ulaszek_2026_table_2:row2:col3 = '[8]'
- unparsed cell Ulaszek_2026_table_2:row3:col2 = '1μM3·h'
- unparsed cell Ulaszek_2026_table_2:row3:col3 = '[46]'
- unparsed cell Ulaszek_2026_table_2:row4:col3 = 'There are no data on this parameter available in the literature. We assume that for healthy volunteers it is the same as the average degradation rate of TTR [14].'
- unparsed cell Ulaszek_2026_table_2:row5:col2 = '1μM·h'
- unparsed cell Ulaszek_2026_table_2:row5:col3 = '[37]'
- unparsed cell Ulaszek_2026_table_2:row6:col1 = '50.2OR28.8'
- unparsed cell Ulaszek_2026_table_2:row6:col3 = 'Two alternative values presented: one fitted using KD from Nelson et al. (2020) combined with kon from Corazza et al. (2019); the other directly using koff from Corazza et al. (2019) [37,39].'
- unparsed cell Ulaszek_2026_table_2:row7:col2 = '1μM·h'
- unparsed cell Ulaszek_2026_table_2:row7:col3 = '[37]'
- unparsed cell Ulaszek_2026_table_2:row8:col1 = '2998.8OR216'
- unparsed cell Ulaszek_2026_table_2:row8:col3 = 'Two alternative values presented: one fitted using KD from Nelson et al. (2020) combined with kon from Corazza et al. (2019); the other directly using koff from Corazza et al. (2019) [37,39].'
- unparsed cell Ulaszek_2026_table_2:row9:col2 = '1μM·h'
- unparsed cell Ulaszek_2026_table_2:row12:col1 = 'Tdeg × 0.75'
- unparsed cell Ulaszek_2026_table_2:row12:col3 = 'Analytically solved for ~33% increase in total TTR concentration.'
- companion parameter table 2 transcribed (17 record(s))
- LLM selected parameter table(s) 2, 4

## Validation

**Scholar closed-form checks:**

| check | status | obtained |
|---|---|---|
| C0_has_structural_params | fail | 0 |
| C0b_disposition_core | fail |  |
| C8_topology | fail |  |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btafamidis%5D%20Tafamidis_Ulaszek2026_nlmixr2lib_qsp&amp;body=Drug%3A%20tafamidis%0ARecord%3A%20Tafamidis_Ulaszek2026_nlmixr2lib_qsp%0APaper%3A%20Ulaszek_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tafamidis%2FTafamidis_Ulaszek2026_nlmixr2lib_qsp%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 04:51 UTC</sub>
