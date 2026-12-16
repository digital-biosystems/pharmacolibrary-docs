<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J01D&quot;,&quot;href&quot;:&quot;atc/J01D.md&quot;},{&quot;label&quot;:&quot;Relebactam&quot;,&quot;href&quot;:&quot;drugs/drug_relebactam/&quot;},{&quot;label&quot;:&quot;Patel_2022 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Relebactam_Bhagunde2019_nlmixr2lib&quot;,&quot;label&quot;:&quot;Bhagunde_2019_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_relebactam/Relebactam_Bhagunde2019_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Relebactam_Patel2022_nlmixr2lib&quot;,&quot;label&quot;:&quot;Patel_2022_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_relebactam/Relebactam_Patel2022_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Relebactam_Patel2022_reference&quot;,&quot;label&quot;:&quot;Patel_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_relebactam/Relebactam_Patel2022_reference.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Relebactam_Rizk2018_nlmixr2lib&quot;,&quot;label&quot;:&quot;Rizk_2018_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_relebactam/Relebactam_Rizk2018_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Relebactam_Fratoni2022_reference&quot;,&quot;label&quot;:&quot;Fratoni_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_relebactam/Relebactam_Fratoni2022_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Relebactam — `Relebactam_Patel2022_reference`

> ## <span class="pk-badge pk-badge--green" title="cross_check_disputed_outweighed_by_nlmixr2lib: see the reviewer checks below">Reproduces with caveats</span> <span class="pk-badge pk-badge--green" title="The nlmixr2lib model of the same paper gives the same curve and parameters">nlmixr2lib agrees</span>

<div class="pk-model-meta" hidden drug="Relebactam" model-id="Relebactam_Patel2022_reference" status="accepted_with_caveats" stale="false" population="adults with hospital-acquired/ventilator-associated bacterial pneumonia" measured-compound="relebactam" parameterization="mechanistic" topology="2C"></div>

## Citation
Patel M, Bellanti F, Daryani NM, Noormohamed N, Hilbert DW, Young K et al. Population pharmacokinetic/pharmacodynamic assessment of imipenem/cilastatin/relebactam in patients with hospital-acquired/ventilator-associated bacterial pneumonia. Clinical and translational science 15(2):396–408 (2022).
  ·  DOI: [10.1111/cts.13158](https://doi.org/10.1111/cts.13158)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** adults with hospital-acquired/ventilator-associated bacterial pneumonia · condition hospital-acquired/ventilator-associated bacterial pneumonia · age group adult.

**Dosing:** 250, 500 mg, iv, multiple, every 6 h.

**Dosed compound ≠ measured compound:** dosed imipenem/cilastatin/relebactam, measured relebactam.

## Model

**Structure:** 2-compartment, IV mammillary model — template `PK_2C`.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_relebactam/Relebactam_Patel2022_reference/Relebactam_Patel2022_reference.svg" alt="Relebactam_Patel2022_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
<div class="pk-prov-rows" hidden data-keys="cl_relebactam v1_relebactam v2_relebactam q_relebactam"></div>

| label | parameter | value | unit |
|---|---|---|---|
| CL (L/h) | CL | 7.23 | L/h |
| V1 (L) | V1 | 11.2 | L |
| V2 (L) | V2 | 6.15 | L |
| Q (L/h) | Q | 10.9 | L/h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_relebactam/Relebactam_Patel2022_reference/Relebactam_Patel2022_reference_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- see the reviewer checks below

## Compared with the nlmixr2lib model

nlmixr2lib has a published model of the same paper, [`Patel_2022_relebactam`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Patel_2022_relebactam.R) (commit `2a61de6bd8`), imported as [`Relebactam_Patel2022_nlmixr2lib`](drugs/drug_relebactam/Relebactam_Patel2022_nlmixr2lib.md). This record's Modelica model is compared with that model solved in rxode2 (same dose and pulse), and the parameters both carry are compared value by value.

**Verdict: Agrees** — simulations agree (Cmax ratio 1.001, AUC ratio 1.000); 4 shared parameter(s) agree.  
_Cmax and AUC within 2 % of the nlmixr2lib model's solve, the same template, and every parameter both carry within 5 %. The reviewer counts this as a replication: the record can be "Reproduces"._

| | this pipeline | nlmixr2lib | ratio |
|---|---|---|---|
| Cmax (mg/L) | 19.71 | 19.69 | 1.001 |
| AUC (mg·h/L) | 34.58 | 34.59 | 0.9996 |

<sub>Dose 250 mg, over 24 h; pass within 2%, fail beyond 10%.</sub>

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | 7.23 L/h | 7.23 L/h | 1 | ✓ |
| V1 | 11.2 L | 11.21 L | 0.9991 | ✓ |
| Q | 10.9 L/h | 10.93 L/h | 0.9973 | ✓ |
| V2 | 6.15 L | 6.15 L | 1 | ✓ |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--green" title="cross_check_disputed_outweighed_by_nlmixr2lib: see the reviewer checks below">Reproduces with caveats</span> <span class="pk-badge pk-badge--red" title="re-read by kimi-k3.1-pro (not confirmed, agreement 0.5), gpt-oss-120b (not confirmed, agreement 0.4). Primary extraction retained.">cross-check: disputed 0/2</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Reproduces with caveats; x1_cross_check (advisory).**

Extracted — relebactam: CL 7.23 L/h, V1 11.2 L, V2 6.15 L, Q 10.9 L/h.

A second, independent reading of the paper (`kimi-k3.1-pro`) disagrees on which compound was dosed: this record has imipenem/cilastatin/relebactam, the second reading relebactam; it also differs on 6 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| CL (L/h) | `Q22` · CL | 7.23 | L/h | 2.008e-06 | m3/s | l/h | exact (1) | cts13158-tbl-0003:row3:col5, cts13158-tbl-0003:row3:col7 |
| V1 (L) | `Q63` · V1 | 11.2 | L | 0.0112 | m3 | l | exact (1) | cts13158-tbl-0003:row4:col5, cts13158-tbl-0003:row4:col7 |
| V2 (L) | `Q64` · V2 | 6.15 | L | 0.00615 | m3 | l | exact (1) | cts13158-tbl-0003:row5:col5, cts13158-tbl-0003:row5:col7 |
| Q (L/h) | `Q30` · Q | 10.9 | L/h | 3.028e-06 | m3/s | l/h | exact (1) | cts13158-tbl-0003:row6:col5, cts13158-tbl-0003:row6:col7 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'CrCl (power)' — extend the ontology if this is a real PK parameter (source ['cts13158-tbl-0003:row8:col5', 'cts13158-tbl-0003:row8:col7'])
- dropped unlinked row (NIL): 'Pneumonia f' — extend the ontology if this is a real PK parameter (source ['cts13158-tbl-0003:row10:col5', 'cts13158-tbl-0003:row10:col7', 'cts13158-tbl-0003:row13:col5', 'cts13158-tbl-0003:row13:col7'])
- dropped unlinked row (NIL): 'WT (power)' — extend the ontology if this is a real PK parameter (source ['cts13158-tbl-0003:row12:col5', 'cts13158-tbl-0003:row12:col7'])
- dropped unlinked row (NIL): 'Ventilation g' — extend the ontology if this is a real PK parameter (source ['cts13158-tbl-0003:row14:col5', 'cts13158-tbl-0003:row14:col7'])
- NIL: refused to back-fill base 'CL' from footnote/prose loose number None (source ['cts13158-tbl-0003:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'V1' from footnote/prose loose number None (source ['cts13158-tbl-0003:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'V2' from footnote/prose loose number None (source ['cts13158-tbl-0003:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'Q' from footnote/prose loose number 10.93 (source ['cts13158-tbl-0003:footnote']); the table cell was unparseable — needs review
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=relebactam

**Extraction notes:**
- unparsed cell cts13158-tbl-0003:row3:col2 = '12.3 to 13.1'
- unparsed cell cts13158-tbl-0003:row3:col4 = '12.3 to 13.1'
- unparsed cell cts13158-tbl-0003:row3:col6 = '7.00 to 7.47'
- unparsed cell cts13158-tbl-0003:row3:col8 = '7.03 to 7.45'
- unparsed cell cts13158-tbl-0003:row4:col2 = '10.5 to 12.3'
- unparsed cell cts13158-tbl-0003:row4:col4 = '10.3 to 12.7'
- unparsed cell cts13158-tbl-0003:row4:col6 = '10.6 to 11.8'
- unparsed cell cts13158-tbl-0003:row4:col8 = '10.6 to 11.9'
- unparsed cell cts13158-tbl-0003:row5:col2 = '6.90 to 8.68'
- unparsed cell cts13158-tbl-0003:row5:col4 = '6.58 to 8.74'
- unparsed cell cts13158-tbl-0003:row5:col6 = '5.68 to 6.62'
- unparsed cell cts13158-tbl-0003:row5:col8 = '5.66 to 6.69'
- unparsed cell cts13158-tbl-0003:row6:col2 = '18.0 to 28.1'
- unparsed cell cts13158-tbl-0003:row6:col4 = '16.2 to 29.8'
- unparsed cell cts13158-tbl-0003:row6:col6 = '9.22 to 12.6'
- unparsed cell cts13158-tbl-0003:row6:col8 = '8.82 to 13.1'
- unparsed cell cts13158-tbl-0003:row8:col2 = '0.44 to 0.52'
- unparsed cell cts13158-tbl-0003:row8:col4 = '0.44 to 0.52'
- unparsed cell cts13158-tbl-0003:row8:col6 = '0.68 to 0.81'
- unparsed cell cts13158-tbl-0003:row8:col8 = '0.68 to 0.81'
- unparsed cell cts13158-tbl-0003:row9:col2 = '0.19 to 0.39'
- unparsed cell cts13158-tbl-0003:row9:col4 = '0.13 to 0.43'
- unparsed cell cts13158-tbl-0003:row10:col2 = '–0.44 to –0.32'
- unparsed cell cts13158-tbl-0003:row10:col4 = '–0.44 to–0.32'
- unparsed cell cts13158-tbl-0003:row10:col6 = '–0.48 to–0.39'
- unparsed cell cts13158-tbl-0003:row10:col8 = '–0.47 to–0.39'
- unparsed cell cts13158-tbl-0003:row12:col2 = '0.83 to 1.23'
- unparsed cell cts13158-tbl-0003:row12:col4 = '0.75 to 1.31'
- unparsed cell cts13158-tbl-0003:row12:col6 = '0.51 to 0.79'
- unparsed cell cts13158-tbl-0003:row12:col8 = '0.49 to 0.83'
- unparsed cell cts13158-tbl-0003:row13:col2 = '–0.52 to–0.27'
- unparsed cell cts13158-tbl-0003:row13:col4 = '–0.50 to–0.25'
- unparsed cell cts13158-tbl-0003:row13:col6 = '–0.38 to–0.19'
- unparsed cell cts13158-tbl-0003:row13:col8 = '–0.38 to–0.18'
- unparsed cell cts13158-tbl-0003:row14:col2 = '0.02 to 0.45'
- unparsed cell cts13158-tbl-0003:row14:col4 = '0.02 to 0.48'
- unparsed cell cts13158-tbl-0003:row14:col6 = '0.13 to 0.58'
- unparsed cell cts13158-tbl-0003:row14:col8 = '0.15 to 0.58'
- LLM selected parameter table(s) 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  ·  0 of 2 readers agree  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `kimi-k3.1-pro` | not confirmed | 0.5 (7/14 fields) | 7 |
| `gpt-oss-120b` | not confirmed | 0.4 (6/15 fields) | 9 |

<details><summary>16 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[cl].covariate_forms` | [] | ['power'] | mismatch |
| `gpt-oss-120b` | `parameters[cl].rse_percent` |  | 1.6 | mismatch |
| `gpt-oss-120b` | `parameters[q].rse_percent` |  | 7.8 | mismatch |
| `gpt-oss-120b` | `parameters[theta_cl_wt_power]` |  | 0.65 | only_one_extracted |
| `gpt-oss-120b` | `parameters[v1].rse_percent` |  | 2.7 | mismatch |
| `gpt-oss-120b` | `parameters[v2].rse_percent` |  | 3.8 | mismatch |
| `gpt-oss-120b` | `parameters[ventilation g]` |  | 0.36 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | imipenem/cilastatin/relebactam | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | relebactam | unknown | mismatch |
| `kimi-k3.1-pro` | `parameters[cl].rse_percent` |  | 1.6 | mismatch |
| `kimi-k3.1-pro` | `parameters[q].rse_percent` |  | 7.8 | mismatch |
| `kimi-k3.1-pro` | `parameters[theta_q26_crcl_power]` |  | 0.75 | only_one_extracted |
| `kimi-k3.1-pro` | `parameters[theta_q319_wt_power]` |  | 0.65 | only_one_extracted |
| `kimi-k3.1-pro` | `parameters[v1].rse_percent` |  | 2.7 | mismatch |
| `kimi-k3.1-pro` | `parameters[v2].rse_percent` |  | 3.8 | mismatch |
| `kimi-k3.1-pro` | `screen.dose_compound` | imipenem/cilastatin/relebactam | relebactam | mismatch |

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
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['cts13158-tbl-0003:row3:col5', 'cts13158-tbl-0003:row3:col7'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['cts13158-tbl-0003:row6:col5', 'cts13158-tbl-0003:row6:col7'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['cts13158-tbl-0003:row4:col5', 'cts13158-tbl-0003:row4:col7'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['cts13158-tbl-0003:row5:col5', 'cts13158-tbl-0003:row5:col7'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 7.23 | ['cts13158-tbl-0003:row3:col5', 'cts13158-tbl-0003:row3:col7'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 7.23 L/h | ['cts13158-tbl-0003:row3:col5', 'cts13158-tbl-0003:row3:col7'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 11.2 L | ['cts13158-tbl-0003:row4:col5', 'cts13158-tbl-0003:row4:col7'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 6.15 L | ['cts13158-tbl-0003:row5:col5', 'cts13158-tbl-0003:row5:col7'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T1_nlmixr2lib_agreement_note |  | pass |  |  |  | 4 of 4 shared parameters agree with the nlmixr2lib model |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_output_variable |  | pass | C_central (measured=relebactam) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 4 scholar param(s) emitted or defaulted | 4 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 2C → PK_2C* | PK_2C |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  |  |  | no engineer deviations to adjudicate |
| X1_cross_check |  | fail | no second reader contradicts | verdict disputed; agreement 0.4 (13 of 29 compared fields agree, 4 extracted by one reader only); 0 of 2 reader(s) without a contradiction (gpt-oss-120b, kimi-k3.1-pro) | 0.4 | cross-check contradicted by a second reader: verdict disputed; agreement 0.4 (13 of 29 compared fields agree, 4 extracted by one reader only); 0 of 2 reader(s) without a contradiction (gpt-oss-120b, kimi-k3.1-pro) |
| T1_nlmixr2lib_agreement_auc | reference | pass | 34.59 | 34.58 | 0.9996 | this record's Modelica model vs the nlmixr2lib model of the same paper (Patel_2022_relebactam) solved in rxode2, same dose 250 mg; pass within 2%, fail beyond 10% |
| T1_nlmixr2lib_agreement_cmax | reference | pass | 19.69 | 19.71 | 1.001 | this record's Modelica model vs the nlmixr2lib model of the same paper (Patel_2022_relebactam) solved in rxode2, same dose 250 mg; pass within 2%, fail beyond 10% |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_relebactam/Relebactam_Patel2022_reference/Relebactam_Patel2022_reference_modelica.zip" download>Relebactam_Patel2022_reference_modelica.zip</a> <span class="pk-size">(4.0 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_relebactam/Relebactam_Patel2022_reference/Relebactam_Patel2022_reference_fmi.zip" download>Relebactam_Patel2022_reference_fmi.zip</a> <span class="pk-size">(4.1 kB)</span><br><a href="models/fmu/PK_2C.fmu" download>PK_2C.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_relebactam/Relebactam_Patel2022_reference/Relebactam_Patel2022_reference_matlab.zip" download>Relebactam_Patel2022_reference_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_relebactam/Relebactam_Patel2022_reference/Relebactam_Patel2022_reference_matlab_simbio.zip" download>Relebactam_Patel2022_reference_matlab_simbio.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_relebactam/Relebactam_Patel2022_reference/Relebactam_Patel2022_reference_sbml.zip" download>Relebactam_Patel2022_reference_sbml.zip</a> <span class="pk-size">(2.7 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_relebactam/Relebactam_Patel2022_reference/Relebactam_Patel2022_reference_cellml.zip" download>Relebactam_Patel2022_reference_cellml.zip</a> <span class="pk-size">(3.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_relebactam/Relebactam_Patel2022_reference/Relebactam_Patel2022_reference_nlmixr2.zip" download>Relebactam_Patel2022_reference_nlmixr2.zip</a> <span class="pk-size">(2.2 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.3484 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.00025 | kg |
| input | model | `Cl` | 2.008e-06 | m3/s |
| input | model | `VdPerKg` | 0.00016 | m3/kg |
| input | model | `VdpPerKg` | 8.786e-05 | m3/kg |
| input | model | `k12` | 3.028e-06 | m3/s |
| input | model | `k21` | 3.028e-06 | m3/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Patel M, Bellanti F, Daryani NM, Noormohamed N, Hilbert DW, Young K et al. Population pharmacokinetic/pharmacodynamic assessment of imipenem/cilastatin/relebactam in patients with hospital-acquired/ventilator-associated bacterial pneumonia. Clinical and translational science 15(2):396–408 (2022). [doi:10.1111/cts.13158](https://doi.org/10.1111/cts.13158)

**This record:** Pharmacolibrary, model `Relebactam_Patel2022_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_relebactam/Relebactam_Patel2022_reference>

```bibtex
@misc{pharmacolibrary_RelebactamPatel2022reference,
  title  = {{Pharmacolibrary model Relebactam_Patel2022_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_relebactam/Relebactam_Patel2022_reference},
  note   = {Parameters from doi:10.1111/cts.13158},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: intravenous** — 250 mg infusion over 10 min, single dose. Doses in the paper: 250, 500 mg.

<dbs-fmusim paramsurl="drugs/drug_relebactam/Relebactam_Patel2022_reference/Relebactam_Patel2022_reference_params.json" metaurl="assets/fmu/PK_2C.vr.json" wasmurl="assets/fmu/PK_2C.js" controlsurl="drugs/drug_relebactam/Relebactam_Patel2022_reference/Relebactam_Patel2022_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C` · parameters `Relebactam_Patel2022_reference_params.json` · controls `Relebactam_Patel2022_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Brelebactam%5D%20Relebactam_Patel2022_reference&amp;body=Drug%3A%20relebactam%0ARecord%3A%20Relebactam_Patel2022_reference%0APaper%3A%20Patel_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_relebactam%2FRelebactam_Patel2022_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 11:44 UTC</sub>
