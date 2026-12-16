<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Industrial and workplace toxins&quot;,&quot;href&quot;:&quot;toxins/IND.md&quot;},{&quot;label&quot;:&quot;4-(Methylnitrosamino)-1-(3-pyridyl)-1-butanol&quot;,&quot;href&quot;:&quot;drugs/toxin_4_methylnitrosamino_1_3_pyridyl_1_butanol/&quot;},{&quot;label&quot;:&quot;Hecht_2002_2 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;D_4Methylnitrosamino13Pyridyl1Butanol_Adams1985_reference&quot;,&quot;label&quot;:&quot;Adams_1985_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_4_methylnitrosamino_1_3_pyridyl_1_butanol/D_4Methylnitrosamino13Pyridyl1Butanol_Adams1985_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;D_4Methylnitrosamino13Pyridyl1Butanol_Goniewicz2009_referenc&quot;,&quot;label&quot;:&quot;Goniewicz_2009_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_4_methylnitrosamino_1_3_pyridyl_1_butanol/D_4Methylnitrosamino13Pyridyl1Butanol_Goniewicz2009_referenc.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# 4-(Methylnitrosamino)-1-(3-pyridyl)-1-butanol — `D_4Methylnitrosamino13Pyridyl1Butanol_Hecht2002v2_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The NNAL-Gluc metabolite lacks defined parent-compartment links and retention coefficients, as it is reported only via abstract half-lives without fitted kinetics.

<div class="pk-model-meta" hidden drug="4-(Methylnitrosamino)-1-(3-pyridyl)-1-butanol" model-id="D_4Methylnitrosamino13Pyridyl1Butanol_Hecht2002v2_reference" status="needs_review" stale="false" population="male nonsmokers, snuff dippers and tobacco chewers" measured-compound="4-(Methylnitrosamino)-1-(3-pyridyl)-1-butanol" parameterization="mechanistic" topology="retention"></div>

## Citation
Hecht SS, Carmella SG, Ye M, Le KA, Jensen JA, Zimmerman CL et al. Quantitation of metabolites of 4-(methylnitrosamino)-1-(3-pyridyl)-1-butanone after cessation of smokeless tobacco use. Cancer research 62(1):129–134 (2002).

## Population and dosing

**Population:** male nonsmokers, snuff dippers and tobacco chewers · condition cessation of smokeless tobacco use · age group adult · n = 13.

**Dosed compound ≠ measured compound:** dosed 4-(Methylnitrosamino)-1-(3-pyridyl)-1-butanone, measured 4-(Methylnitrosamino)-1-(3-pyridyl)-1-butanol.

## Model

**Structure:** whole-body retention function, 2 exponential pools (burden and retained fraction; no volume) — template `TK_Retention`.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2_4_methylnitrosamino_1_3_pyridyl_1_butanol t1_2_nnal_gluc t1_2_4_methylnitrosamino_1_3_pyridyl_1_butanol_2 t1_2_nnal_gluc_2"></div>

| label | parameter | value | unit |
|---|---|---|---|
| t(1/2alpha) of NNAL | t1/2α | 1.32 | days |
| t(1/2alpha) of NNAL-Gluc | t1/2α | 1.53 | days |
| t(1/2beta) of NNAL | t1/2β | 26.3 | days |
| t(1/2beta) of NNAL-Gluc | t1/2β | 26.1 | days |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_4_methylnitrosamino_1_3_pyridyl_1_butanol/D_4Methylnitrosamino13Pyridyl1Butanol_Hecht2002v2_reference/D_4Methylnitrosamino13Pyridyl1Butanol_Hecht2002v2_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The NNAL-Gluc metabolite lacks defined parent-compartment links and retention coefficients, as it is reported only via abstract half-lives without fitted kinetics.**

The model structure is incomplete because the retention function for the NNAL-Gluc metabolite is missing the required input amounts A1 and A2. Consequently, the system cannot compute the elimination or distribution rates for the glucuronide, despite having reported terminal half-lives of 26.1 days for NNAL-Gluc and 26.3 days for the parent NNAL. The record relies on abstract-only summary statistics rather than a fitted model, preventing the derivation of the necessary structural parameters from the provided half-life data. Extracted — 4 methylnitrosamino 1 3 pyridyl 1 butanol: t1/2α 1.32 days, t1/2β 26.3 days; NNAL-Gluc: t1/2α 1.53 days, t1/2β 26.1 days.

<sub>reviewed by qwen3.8-flash-next</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| t(1/2alpha) of NNAL | `Q59` · t1/2α | 1.32 | days | 1.14e+05 | s | d | llm (0.6) | Hecht_2002_2:abstract, Hecht_2002_2:abstract |
| t(1/2alpha) of NNAL-Gluc | `Q59` · t1/2α | 1.53 | days | 1.322e+05 | s | d | llm (0.6) | Hecht_2002_2:abstract, Hecht_2002_2:abstract |
| t(1/2beta) of NNAL | `Q60` · t1/2β | 26.3 | days | 2.272e+06 | s | d | llm (0.6) | Hecht_2002_2:abstract, Hecht_2002_2:abstract |
| t(1/2beta) of NNAL-Gluc | `Q60` · t1/2β | 26.1 | days | 2.255e+06 | s | d | llm (0.6) | Hecht_2002_2:abstract, Hecht_2002_2:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=4-(Methylnitrosamino)-1-(3-pyridyl)-1-butanol
- toxin: 2 screen link(s) set aside — the record holds only half-lives / rate constants, a retention function
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- row roles (LLM): model_class=noncompartmental; 4/4 row label(s) assigned, 0 linked by role; re-tagged 4-(Methylnitrosamino)-1-(3-pyridyl)-1-butanol→NNAL-Gluc ×4
- molar mass: no plausible PubChem entry for 'NNAL-Gluc' ('no full name in the paper') — left in mass units
- molar mass: none found for 'NNAL-Gluc' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- skipped review gap-fill of V2: primary is RETENTION (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is RETENTION (peripheral family needs ≥2C)

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Hecht_2002_2_metadata.yaml (8 record(s)); values are summary statistics, not a fitted model
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q59 | pass | [time] |  | ['Hecht_2002_2:abstract', 'Hecht_2002_2:abstract'] |
| C5_dimension_Q59 | pass | [time] |  | ['Hecht_2002_2:abstract', 'Hecht_2002_2:abstract'] |
| C5_dimension_Q60 | pass | [time] |  | ['Hecht_2002_2:abstract', 'Hecht_2002_2:abstract'] |
| C5_dimension_Q60 | pass | [time] |  | ['Hecht_2002_2:abstract', 'Hecht_2002_2:abstract'] |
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
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_4_methylnitrosamino_1_3_pyridyl_1_butanol/D_4Methylnitrosamino13Pyridyl1Butanol_Hecht2002v2_reference/D_4Methylnitrosamino13Pyridyl1Butanol_Hecht2002v2_reference_matlab.zip" download>D_4Methylnitrosamino13Pyridyl1Butanol_Hecht2002v2_reference_matlab.zip</a> <span class="pk-size">(3.8 kB)</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_4_methylnitrosamino_1_3_pyridyl_1_butanol/D_4Methylnitrosamino13Pyridyl1Butanol_Hecht2002v2_reference/D_4Methylnitrosamino13Pyridyl1Butanol_Hecht2002v2_reference_sbml.zip" download>D_4Methylnitrosamino13Pyridyl1Butanol_Hecht2002v2_reference_sbml.zip</a> <span class="pk-size">(3.2 kB)</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_4_methylnitrosamino_1_3_pyridyl_1_butanol/D_4Methylnitrosamino13Pyridyl1Butanol_Hecht2002v2_reference/D_4Methylnitrosamino13Pyridyl1Butanol_Hecht2002v2_reference_cellml.zip" download>D_4Methylnitrosamino13Pyridyl1Butanol_Hecht2002v2_reference_cellml.zip</a> <span class="pk-size">(3.4 kB)</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
</div></div>

## How to cite

**Source paper** (the parameters are its): Hecht SS, Carmella SG, Ye M, Le KA, Jensen JA, Zimmerman CL et al. Quantitation of metabolites of 4-(methylnitrosamino)-1-(3-pyridyl)-1-butanone after cessation of smokeless tobacco use. Cancer research 62(1):129–134 (2002).

**This record:** Pharmacolibrary, model `D_4Methylnitrosamino13Pyridyl1Butanol_Hecht2002v2_reference`. <https://pharmacolibrary.github.io/#/drugs/toxin_4_methylnitrosamino_1_3_pyridyl_1_butanol/D_4Methylnitrosamino13Pyridyl1Butanol_Hecht2002v2_reference>

```bibtex
@misc{pharmacolibrary_D4Methylnitrosamino13Pyridyl1ButanolHecht2002v2reference,
  title  = {{Pharmacolibrary model D_4Methylnitrosamino13Pyridyl1Butanol_Hecht2002v2_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_4_methylnitrosamino_1_3_pyridyl_1_butanol/D_4Methylnitrosamino13Pyridyl1Butanol_Hecht2002v2_reference},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5B4_methylnitrosamino_1_3_pyridyl_1_butanol%5D%20D_4Methylnitrosamino13Pyridyl1Butanol_Hecht2002v2_reference&amp;body=Drug%3A%204_methylnitrosamino_1_3_pyridyl_1_butanol%0ARecord%3A%20D_4Methylnitrosamino13Pyridyl1Butanol_Hecht2002v2_reference%0APaper%3A%20Hecht_2002_2%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_4_methylnitrosamino_1_3_pyridyl_1_butanol%2FD_4Methylnitrosamino13Pyridyl1Butanol_Hecht2002v2_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-19 18:26 UTC</sub>
