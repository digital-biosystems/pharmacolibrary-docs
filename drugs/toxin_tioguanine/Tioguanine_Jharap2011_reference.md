<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Tioguanine&quot;,&quot;href&quot;:&quot;drugs/toxin_tioguanine/&quot;},{&quot;label&quot;:&quot;Jharap_2011 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Tioguanine_Liliemark1991_reference&quot;,&quot;label&quot;:&quot;Liliemark_1991_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_tioguanine/Tioguanine_Liliemark1991_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Tioguanine_Wiersma2022_reference&quot;,&quot;label&quot;:&quot;Wiersma_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_tioguanine/Tioguanine_Wiersma2022_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Tioguanine_Derijks2006_reference&quot;,&quot;label&quot;:&quot;Derijks_2006_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_tioguanine/Tioguanine_Derijks2006_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Tioguanine_Maybaum1987_reference&quot;,&quot;label&quot;:&quot;Maybaum_1987_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_tioguanine/Tioguanine_Maybaum1987_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Tioguanine — `Tioguanine_Jharap2011_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> This paper's disposition core is incomplete; aUC/dose has no unit.

<div class="pk-model-meta" hidden drug="Tioguanine" model-id="Tioguanine_Jharap2011_reference" status="needs_review" stale="false" population="IBD patients" measured-compound="6-thioguanine nucleotides (6-TGN)" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Jharap B, de Boer N, Vos R, Smid K, Zwiers A, Peters G et al. Biotransformation of 6-thioguanine in inflammatory bowel disease patients: a comparison of oral and intravenous administration of 6-thioguanine. British journal of pharmacology 163(4):722–731 (2011).
  ·  DOI: [10.1111/j.1476-5381.2011.01265.x](https://doi.org/10.1111/j.1476-5381.2011.01265.x)

## Population and dosing

**Population:** IBD patients · condition inflammatory bowel disease · age group adult · n = 12.

**Dosed compound ≠ measured compound:** dosed 6-thioguanine, measured 6-thioguanine nucleotides (6-TGN).

## Model

**Structure:** 1-compartment general linear model (non-mammillary edges) — template `PK_General_Linear`.  
**Parameterization:** mechanistic.  
**Parameters:** 3 extracted.  
**Availability:** Model available in **Models**; browser simulation unavailable.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="auc_dose_6_thioguanine_nucleotides_6_tgn cl_6_thioguanine_nucleotides_6_tgn v_6_thioguanine_nucleotides_6_tgn"></div>

| label | parameter | value | unit |
|---|---|---|---|
| median AUC per mg 6-TG (p.o.) | AUC/dose | 1068 | pmol·h (8 × 10(8) RBC)(-1) |
| clearance | CL | 0.608 | L/d |
| volume of distribution | V | 18.2 | L |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_tioguanine/Tioguanine_Jharap2011_reference/Tioguanine_Jharap2011_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss:120b (not confirmed, agreement 0.333). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**This paper's disposition core is incomplete; aUC/dose has no unit.**

A volume and a clearance/elimination estimate from this paper are needed to build its model. Review values from other papers (Wiersma_2022) cannot stand in for this paper's evidence. Without a unit the value cannot be converted, so the model cannot use it. Only the abstract was available, so reported summary statistics stand in for a fitted model. None of the extracted parameters is tioguanine's own; they describe 6-thioguanine nucleotides (6-TGN). Extracted — 6-thioguanine nucleotides (6-TGN): AUC/dose 1.07e+03 pmol·h (8 × 10(8) RBC)(-1), CL 0.608 L/d, V 18.2 L.

A second, independent reading of the paper (`gpt-oss:120b`) disagrees on which molecule was measured: this record has 6-thioguanine nucleotides (6-TGN), the second reading 6-thioguanine nucleotides; it also differs on 3 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| median AUC per mg 6-TG (p.o.) | `Q189` · AUC/dose | 1068 | pmol·h (8 × 10(8) RBC)(-1) |  |  | h·pM·8·108rbc | llm_corrected (0.6) | Jharap_2011:abstract |
| clearance | `Q22` · CL | 0.608 | L/d | 7.037e-09 | m3/s | L/h | review_gapfill (0.7) | Wiersma_2022:review |
| volume of distribution | `Q61` · V | 18.2 | L | 0.0182 | m3 | L | review_gapfill (0.7) | Wiersma_2022:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_unknown: 'pmol·h (8 × 10(8) RBC)(-1)' (AUC/dose)
- dropped duplicate Q189 ('median AUC per mg 6-TG (i.v.)', value 7184) — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=6-thioguanine nucleotides (6-TGN)
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: 1 first-order transfer(s) across 2 compounds → general_linear
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=noncompartmental; 0/2 row label(s) assigned, 0 linked by role
- molar mass: none found for '6-thioguanine nucleotides (6-TGN)' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- gap-filled Q22 (CL) from Wiersma_2022's review values (primary lacked it)
- gap-filled Q61 (V) from Wiersma_2022's review values (primary lacked it)
- skipped review gap-fill of V2: primary is GENERAL_LINEAR (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is GENERAL_LINEAR (peripheral family needs ≥2C)
- engineer: built from a record validation left at "Needs review" (toxins) — not yet confirmed by a reviewer (disposition incomplete — no disposition parameter from this paper; review-gap-filled from other paper(s): Wiersma_2022 — borrowed values do not complete its disposition core; C5 dimensioned parameter(s) without a unit: Q189 — no SI value to build from)

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Jharap_2011_metadata.yaml (2 record(s)); values are summary statistics, not a fitted model
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss:120b` | not confirmed | 0.333 (2/6 fields) | 4 |

<details><summary>4 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss:120b` | `model.links` | [['6-thioguanine', '6-thioguanine nucleotides (6-tgn)', 'metabolite']] | [] | mismatch |
| `gpt-oss:120b` | `parameters[median auc per mg 6-tg]` |  | 1068 | only_one_extracted |
| `gpt-oss:120b` | `parameters[median auc per mg 6-tg]` | 1068 |  | only_one_extracted |
| `gpt-oss:120b` | `screen.primary_analyte` | 6-thioguanine nucleotides (6-TGN) | 6-thioguanine nucleotides | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 1 |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Wiersma_2022:review'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Wiersma_2022:review'] |
| C5_unit_missing_Q189 | fail | [mass] * [time] / [length] ** 3 | pmol·h (8 × 10(8) RBC)(-1) | ['Jharap_2011:abstract'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.608 | ['Wiersma_2022:review'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.0253 L/h | ['Wiersma_2022:review'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 18.2 L | ['Wiersma_2022:review'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_tioguanine/Tioguanine_Jharap2011_reference/Tioguanine_Jharap2011_reference_modelica.zip" download>Tioguanine_Jharap2011_reference_modelica.zip</a> <span class="pk-size">(4.7 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td><code>.fmu</code> + fmpy driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_tioguanine/Tioguanine_Jharap2011_reference/Tioguanine_Jharap2011_reference_matlab.zip" download>Tioguanine_Jharap2011_reference_matlab.zip</a> <span class="pk-size">(3.3 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/toxin_tioguanine/Tioguanine_Jharap2011_reference/Tioguanine_Jharap2011_reference_matlab_simbio.zip" download>Tioguanine_Jharap2011_reference_matlab_simbio.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_tioguanine/Tioguanine_Jharap2011_reference/Tioguanine_Jharap2011_reference_sbml.zip" download>Tioguanine_Jharap2011_reference_sbml.zip</a> <span class="pk-size">(2.4 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_tioguanine/Tioguanine_Jharap2011_reference/Tioguanine_Jharap2011_reference_cellml.zip" download>Tioguanine_Jharap2011_reference_cellml.zip</a> <span class="pk-size">(2.9 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## How to cite

**Source paper** (the parameters are its): Jharap B, de Boer N, Vos R, Smid K, Zwiers A, Peters G et al. Biotransformation of 6-thioguanine in inflammatory bowel disease patients: a comparison of oral and intravenous administration of 6-thioguanine. British journal of pharmacology 163(4):722–731 (2011). [doi:10.1111/j.1476-5381.2011.01265.x](https://doi.org/10.1111/j.1476-5381.2011.01265.x)

**This record:** Pharmacolibrary, model `Tioguanine_Jharap2011_reference`. <https://pharmacolibrary.github.io/#/drugs/toxin_tioguanine/Tioguanine_Jharap2011_reference>

```bibtex
@misc{pharmacolibrary_TioguanineJharap2011reference,
  title  = {{Pharmacolibrary model Tioguanine_Jharap2011_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_tioguanine/Tioguanine_Jharap2011_reference},
  note   = {Parameters from doi:10.1111/j.1476-5381.2011.01265.x},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no shared WebAssembly template. The **Models** tab provides the record-specific FMI archive._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btioguanine%5D%20Tioguanine_Jharap2011_reference&amp;body=Drug%3A%20tioguanine%0ARecord%3A%20Tioguanine_Jharap2011_reference%0APaper%3A%20Jharap_2011%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_tioguanine%2FTioguanine_Jharap2011_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-13 04:15 UTC</sub>
