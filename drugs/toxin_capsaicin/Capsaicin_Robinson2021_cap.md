<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Capsaicin&quot;,&quot;href&quot;:&quot;drugs/toxin_capsaicin/&quot;},{&quot;label&quot;:&quot;Robinson_2021 \u00b7 cap&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Capsaicin_Robinson2021_po_cap&quot;,&quot;label&quot;:&quot;Robinson_2021_po_cap&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_capsaicin/Capsaicin_Robinson2021_po_cap.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Capsaicin_Robinson2021_top_cap&quot;,&quot;label&quot;:&quot;Robinson_2021_top_cap&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_capsaicin/Capsaicin_Robinson2021_top_cap.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Capsaicin — `Capsaicin_Robinson2021_cap`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (horse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">horse</span>

> The paper reports none of the model's key parameters.

<div class="pk-model-meta" hidden drug="Capsaicin" model-id="Capsaicin_Robinson2021_cap" status="rejected" stale="false" population="horses" measured-compound="capsaicin" parameterization="mechanistic" topology="1C"></div>

## Citation
Robinson MA, Stefanovski D, You Y, Boston RC, Soma LR. Bayesian-based withdrawal estimates using pharmacokinetic parameters for two capsaicinoid-containing products administered to horses. Journal of veterinary pharmacology and therapeutics 44(3):349–358 (2021).
  ·  DOI: [10.1111/jvp.12939](https://doi.org/10.1111/jvp.12939)

## Population and dosing

**Population:** horses.

**Dosed compound ≠ measured compound:** dosed capsaicin-containing products (capsaicin and dihydrocapsaicin), measured capsaicin.

> **Species: horse.** This record comes from an animal study (horse), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 0 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

_No resolved parameters._

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (horse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">horse</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The paper reports none of the model's key parameters.**

No clearance, volume or rate constant of the model is reported in it. No parameter values were extracted.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- column 'cap' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- table representations disagree for '0.02'; source reconciliation required
- table representations disagree for '0.03'; source reconciliation required
- table representations disagree for '0.08'; source reconciliation required
- table representations disagree for '0.25'; source reconciliation required
- table representations disagree for '0.50'; source reconciliation required
- table representations disagree for '0.75'; source reconciliation required
- table representations disagree for '1.00'; source reconciliation required
- table representations disagree for '2.00'; source reconciliation required
- table representations disagree for '3.00'; source reconciliation required
- table representations disagree for '4.00'; source reconciliation required
- table representations disagree for '6.00'; source reconciliation required
- table representations disagree for '8.00'; source reconciliation required
- table representations disagree for '10.00'; source reconciliation required
- table representations disagree for '12.00'; source reconciliation required
- table representations disagree for '16.00'; source reconciliation required
- table representations disagree for '20.00'; source reconciliation required
- dropped unlinked row (NIL): '0.02' — extend the ontology if this is a real PK parameter (source ['Robinson_2021_table_2:row0:col1'])
- dropped unlinked row (NIL): '0.03' — extend the ontology if this is a real PK parameter (source ['Robinson_2021_table_2:row1:col1'])
- dropped unlinked row (NIL): '0.08' — extend the ontology if this is a real PK parameter (source ['Robinson_2021_table_2:row2:col1'])
- dropped unlinked row (NIL): '0.25' — extend the ontology if this is a real PK parameter (source ['Robinson_2021_table_2:row3:col1', 'Robinson_2021_table_2:row3:col3', 'Robinson_2021_table_2:row3:col5'])
- dropped unlinked row (NIL): '0.50' — extend the ontology if this is a real PK parameter (source ['Robinson_2021_table_2:row4:col1', 'Robinson_2021_table_2:row4:col3', 'Robinson_2021_table_2:row4:col5'])
- dropped unlinked row (NIL): '0.75' — extend the ontology if this is a real PK parameter (source ['Robinson_2021_table_2:row5:col1', 'Robinson_2021_table_2:row5:col5'])
- dropped unlinked row (NIL): '1.00' — extend the ontology if this is a real PK parameter (source ['Robinson_2021_table_2:row6:col1', 'Robinson_2021_table_2:row6:col5'])
- dropped unlinked row (NIL): '2.00' — extend the ontology if this is a real PK parameter (source ['Robinson_2021_table_2:row7:col1', 'Robinson_2021_table_2:row7:col5'])
- dropped unlinked row (NIL): '3.00' — extend the ontology if this is a real PK parameter (source ['Robinson_2021_table_2:row8:col1', 'Robinson_2021_table_2:row8:col5'])
- dropped unlinked row (NIL): '4.00' — extend the ontology if this is a real PK parameter (source ['Robinson_2021_table_2:row9:col1', 'Robinson_2021_table_2:row9:col5'])
- dropped unlinked row (NIL): '6.00' — extend the ontology if this is a real PK parameter (source ['Robinson_2021_table_2:row10:col1', 'Robinson_2021_table_2:row10:col5'])
- dropped unlinked row (NIL): '8.00' — extend the ontology if this is a real PK parameter (source ['Robinson_2021_table_2:row11:col5'])
- dropped unlinked row (NIL): '10.00' — extend the ontology if this is a real PK parameter (source ['Robinson_2021_table_2:row12:col5'])
- dropped unlinked row (NIL): '12.00' — extend the ontology if this is a real PK parameter (source ['Robinson_2021_table_2:row13:col5'])
- dropped unlinked row (NIL): '16.00' — extend the ontology if this is a real PK parameter (source ['Robinson_2021_table_2:row14:col5'])
- dropped unlinked row (NIL): '20.00' — extend the ontology if this is a real PK parameter (source ['Robinson_2021_table_2:row15:col5'])
- NIL: refused to back-fill base 'NIL' from footnote/prose loose number 48.3 (source ['tab_0:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'NIL' from footnote/prose loose number 27.0 (source ['tab_0:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'NIL' from footnote/prose loose number 7.5 (source ['tab_0:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'NIL' from footnote/prose loose number 31 (source ['tab_0:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'NIL' from footnote/prose loose number 21 (source ['tab_0:footnote']); the table cell was unparseable — needs review
- table mostly unlinked (16/16 table-cell rows NIL) — likely the wrong table was located, not 0 genuinely-missing ontology parameter(s); "Needs review" instead of building a model from the residual linked cell(s)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=capsaicin
- status held at "Needs review" — not promoted
- population split: 'cap' subgroup of Robinson_2021 (paper reports 3 populations: cap, po cap, top cap)
- review gap-fill skipped: this record carries no value of its own, and a model assembled entirely from other papers is not this paper's model

**Extraction notes:**
- table Robinson_2021_table_2: units_need_context
- table tab_0: representations disagree; selected evidence retained, not merged
- table Robinson_2021_table_3: unparsed_numeric_cell
- companion parameter table 3 transcribed (33 record(s))
- LLM selected parameter table(s) 3
- toxin: the located table(s) gave no kinetic value — 4 record(s) read from the paper's prose

## Validation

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcapsaicin%5D%20Capsaicin_Robinson2021_cap&amp;body=Drug%3A%20capsaicin%0ARecord%3A%20Capsaicin_Robinson2021_cap%0APaper%3A%20Robinson_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_capsaicin%2FCapsaicin_Robinson2021_cap%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 19:37 UTC</sub>
