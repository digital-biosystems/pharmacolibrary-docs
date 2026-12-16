<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Fungal toxins&quot;,&quot;href&quot;:&quot;toxins/FUNG.md&quot;},{&quot;label&quot;:&quot;Alternariol methyl ether&quot;,&quot;href&quot;:&quot;drugs/toxin_alternariol_methyl_ether/&quot;},{&quot;label&quot;:&quot;Borsos_2026 \u00b7 in_silico&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;AlternariolMethylEther_den2025_reference&quot;,&quot;label&quot;:&quot;den_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_alternariol_methyl_ether/AlternariolMethylEther_den2025_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Alternariol methyl ether — `AlternariolMethylEther_Borsos2026_in_silico`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span>

> Only clearance was extracted — no volume; cL has no unit.

<div class="pk-model-meta" hidden drug="Alternariol methyl ether" model-id="AlternariolMethylEther_Borsos2026_in_silico" status="needs_review" stale="false" population="adult male, adult female, male child and male toddler humans; Sprague-Dawley rats and mice for model evaluation" measured-compound="Alternariol methyl ether (AME) and alternariol (AOH)" parameterization="mechanistic" topology="1C"></div>

## Citation
Borsos E, Descamps B, Hetzschold N, Varga E, Marko D, Aichinger G. Human internal exposures to alternariol and its monomethyl ether are predicted below thresholds of in vitro toxicity by physiologically based kinetic modeling. Archives of toxicology 100(11):5009–5025 (2026).
  ·  DOI: [10.1007/s00204-026-04485-x](https://doi.org/10.1007/s00204-026-04485-x)

## Population and dosing

**Population:** adult male, adult female, male child and male toddler humans; Sprague-Dawley rats and mice for model evaluation · condition chronic dietary exposure (foodborne mycotoxins) · age group mixed.

> **Species: human + animal.** The paper reports both human and animal data; check which group this record describes before reading it as human pharmacology (read from the LLM relevance screen, p(non-human) 0.50).

## Model

**Structure:** 1-compartment, IV mammillary model — template `PK_1C`.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_alternariol_methyl_ether_ame_and_alternariol_aoh tmax_alternariol_methyl_ether_ame_and_alternariol_aoh auc_alternariol_methyl_ether_ame_and_alternariol_aoh cl_alternariol_methyl_ether_ame_and_alternariol_aoh"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Cmax in serum (ng/mL) | Cmax | 58.69 | ng/mL |
| Tmax (h) | tmax | 0.89 | h |
| AUC (ng.h/mL) | AUC | 159.27 | ng.h/mL |
| rat intrinsic clearance value | CL | 19.49 | L/min/kg body weight |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_alternariol_methyl_ether/AlternariolMethylEther_Borsos2026_in_silico/AlternariolMethylEther_Borsos2026_in_silico_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss:120b (not confirmed, agreement 0.556). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Only clearance was extracted — no volume; cL has no unit.**

A model needs both clearance and volume; without the volume it could only be built on a library default, so it was not. Without a unit the value cannot be converted, so the model cannot use it. A reported unit could not be converted (CL), so that value has no SI equivalent. Extracted — alternariol methyl ether: Cmax 58.7 ng/mL, tmax 0.89 h, AUC 159 ng.h/mL; Alternariol methyl ether (AME) and alternariol (AOH): CL 19.5 L/min/kg body weight.

A second, independent reading of the paper (`gpt-oss:120b`) disagrees on which compound was dosed: this record has Alternariol methyl ether (AME) and alternariol (AOH), the second reading Alternariol monomethyl ether (AME); it also differs on 3 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Cmax in serum (ng/mL) | `Q32` · Cmax | 58.69 | ng/mL | 5.869e-05 | kg/m3 | ng/ml | llm_confirmed (0.6) | Borsos_2026_table_3:row1:col1 |
| Tmax (h) | `Q56` · tmax | 0.89 | h | 3204 | s | h | exact (1) | Borsos_2026_table_3:row1:col2 |
| AUC (ng.h/mL) | `Q88` · AUC | 159.27 | ng.h/mL | 0.5734 | kg*s/m3 | (h·ng)/ml | exact (1) | Borsos_2026_table_3:row1:col3 |
| rat intrinsic clearance value | `Q22` · CL | 19.49 | L/min/kg body weight |  |  | L/min/kg body weight | boundary (0.8) | Borsos_2026:other_prose |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped value-less row: 'Table 2. Kinetic parameters for the glucuronidation of AOH and AME in incubations with UDPGA-fortified rat and human population scaled S9 fractions'
- salvaged Q22 ('rat intrinsic clearance value'=19.49) from results prose — parameter table was unreadable
- implicit units: LLM call failed (JSONDecodeError: Extra data: line 1 column 149 (char 148)) — units left missing
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Alternariol methyl ether (AME) and alternariol (AOH)
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- toxin: 2 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- template fit: none — pbpk model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- population split: 'in silico' subgroup of Borsos_2026 (paper reports 7 populations: alternariol monomethyl ether (ame), female, in silico, in vivo, male, male child, maletoddler)
- row roles (LLM): model_class=pbpk; 0/10 row label(s) assigned, 0 linked by role
- molar mass: LLM call failed (JSONDecodeError) — metabolites left in mass units
- molar mass: none found for 'Alternariol (AOH)' — its concentrations stay mass-only
- molar mass: none found for 'AOH-glucuronide' — its concentrations stay mass-only
- molar mass: none found for 'AME-glucuronide' — its concentrations stay mass-only
- molar mass: none found for 'Alternariol methyl ether (AME) and alternariol (AOH)' — its concentrations stay mass-only
- skipped review gap-fill of V from Fraeyman_2017: its label names a different analyte ('enn') — 'Vd of ENN B1'
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- table Tab2: ragged_grid
- transposed table Tab2: logical view retains original source coordinates
- table Tab2: representations disagree; selected evidence retained, not merged
- transposed table Borsos_2026_table_3: logical view retains original source coordinates
- companion parameter table 3 transcribed (6 record(s))
- LLM selected parameter table(s) 2, 3
- dropped sensitivity-analysis table(s) 4 from the LLM selection — perturbations of a model, not a model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss:120b` | not confirmed | 0.556 (5/9 fields) | 4 |

<details><summary>4 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss:120b` | `parameters[rat intrinsic clearance value]` | 19.49 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[rat intrinsic clearance value]` |  | 19.49 | only_one_extracted |
| `gpt-oss:120b` | `screen.dose_compound` | Alternariol methyl ether (AME) and alternariol (AOH) | Alternariol monomethyl ether (AME) | mismatch |
| `gpt-oss:120b` | `screen.primary_analyte` | Alternariol methyl ether (AME) and alternariol (AOH) | Alternariol monomethyl ether (AME) | mismatch |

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
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Borsos_2026_table_3:row1:col1'] |
| C5_dimension_Q56 | pass | [time] |  | ['Borsos_2026_table_3:row1:col2'] |
| C5_dimension_Q88 | pass | [mass] * [time] / [length] ** 3 |  | ['Borsos_2026_table_3:row1:col3'] |
| C5_unit_missing_Q22 | fail | [length] ** 3 / [time] | L/min/kg body weight | ['Borsos_2026:other_prose'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 19.49 | ['Borsos_2026:other_prose'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Balternariol_methyl_ether%5D%20AlternariolMethylEther_Borsos2026_in_silico&amp;body=Drug%3A%20alternariol_methyl_ether%0ARecord%3A%20AlternariolMethylEther_Borsos2026_in_silico%0APaper%3A%20Borsos_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_alternariol_methyl_ether%2FAlternariolMethylEther_Borsos2026_in_silico%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-15 14:36 UTC</sub>
