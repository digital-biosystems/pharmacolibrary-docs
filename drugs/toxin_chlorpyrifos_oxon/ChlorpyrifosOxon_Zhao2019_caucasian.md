<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Chlorpyrifos oxon&quot;,&quot;href&quot;:&quot;drugs/toxin_chlorpyrifos_oxon/&quot;},{&quot;label&quot;:&quot;Zhao_2019 \u00b7 caucasian&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Chlorpyrifos oxon — `ChlorpyrifosOxon_Zhao2019_caucasian`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> Chlorpyrifos oxon parameters Vmax (0.156, 0.234) use unsupported units, and TCPy/DETP lack direct metabolic links from chlorpyrifos oxon, rendering them orphan compartments.

<div class="pk-model-meta" hidden drug="Chlorpyrifos oxon" model-id="ChlorpyrifosOxon_Zhao2019_caucasian" status="rejected" stale="false" population="Caucasian and Chinese population" measured-compound="Chlorpyrifos oxon" parameterization="apparent" topology="general_linear"></div>

## Citation
Zhao S, Kamelia L, Boonpawa R, Wesseling S, Spenkelink B, Rietjens IMCM. Physiologically Based Kinetic Modeling-Facilitated Reverse Dosimetry to Predict In Vivo Red Blood Cell Acetylcholinesterase Inhibition Following Exposure to Chlorpyrifos in the Caucasian and Chinese Population. Toxicological sciences : an official journal of the Society of Toxicology 171(1):69–83 (2019).
  ·  DOI: [10.1093/toxsci/kfz134](https://doi.org/10.1093/toxsci/kfz134)

## Population and dosing

**Population:** Caucasian and Chinese population · condition healthy · age group adult.

**Dosed compound ≠ measured compound:** dosed Chlorpyrifos, measured Chlorpyrifos oxon.

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** Vm/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 7 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="km_chlorpyrifos_oxon vmax_chlorpyrifos_oxon km_tcpy vmax_tcpy kabs_chlorpyrifos_oxon kel_chlorpyrifos_oxon vm_f_chlorpyrifos_oxon"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Km1 (µM) | Km | 28.59 | µM |
| In vitro Vmax1c (nmol / min / mg microsomal protein) | Vmax | 0.156 | nmol / min / mg microsomal protein |
| Km2 (µM) | Km | 4.33 | µM |
| In vitro Vmax2c (nmol / min / mg microsomal protein) | Vmax | 0.234 | nmol / min / mg microsomal protein |
| absorption rate constant (Bouchard et al., 2005) | kabs | 0.46 | /h |
| first-order rate constants (TCPy, Bouchard et al., 2005) | kel | 0.026 | /h |
| Vd for TCPy (initial) | Vm/F | 5.53 | l |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_chlorpyrifos_oxon/ChlorpyrifosOxon_Zhao2019_caucasian/ChlorpyrifosOxon_Zhao2019_caucasian_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.3). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Chlorpyrifos oxon parameters Vmax (0.156, 0.234) use unsupported units, and TCPy/DETP lack direct metabolic links from chlorpyrifos oxon, rendering them orphan compartments.**

The maximum metabolic rates for chlorpyrifos oxon and TCPy are reported in nmol/min/mg, a unit the review could not convert to SI standards, leaving the values unusable. The model structure defines TCPy and DETP as formed directly from chlorpyrifos, but the measured chlorpyrifos oxon lacks direct links to these metabolites, making them unreachable from the dose. Although the second reader proposed links from chlorpyrifos oxon to TCPy, DEP, and DETP, the final record retains the direct chlorpyrifos links, causing the structural mismatch. Extracted — chlorpyrifos oxon: Km 28.6 µM, Vmax 0.156 nmol / min / mg microsomal protein, kabs 0.46 /h, kel 0.026 /h, Vm/F 5.53 l; TCPy: Km 4.33 µM, Vmax 0.234 nmol / min / mg microsomal protein.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the links between molecules: this record has chlorpyrifos → chlorpyrifos oxon (bioactivation); chlorpyrifos → tcpy (detoxification); chlorpyrifos → detp (detoxification) …, the second reading chlorpyrifos → chlorpyrifos oxon (bioactivation); chlorpyrifos oxon → tcpy (detoxification); chlorpyrifos oxon → dep (detoxification) …; it also differs on 13 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Km1 (µM) | `Q1` · Km | 28.59 | µM |  |  | (µM·ol)/l | llm (0.6) | Zhao_2019_table_2:row1:col1 |
| In vitro Vmax1c (nmol / min / mg microsomal protein) | `Q66` · Vmax | 0.156 | nmol / min / mg microsomal protein |  |  | nM/(min·mg·m·icrosomal·protein) | llm (0.6) | Zhao_2019_table_2:row2:col1 |
| Km2 (µM) | `Q1` · Km | 4.33 | µM |  |  | (µM·ol)/l | llm (0.6) | Zhao_2019_table_2:row7:col1 |
| In vitro Vmax2c (nmol / min / mg microsomal protein) | `Q66` · Vmax | 0.234 | nmol / min / mg microsomal protein |  |  | nM/(min·mg·m·icrosomal·protein) | llm (0.6) | Zhao_2019_table_2:row8:col1 |
| absorption rate constant (Bouchard et al., 2005) | `Q49` · kabs | 0.46 | /h | 0.0001278 | 1/s | 1/h | exact (1) | Zhao_2019:prose |
| first-order rate constants (TCPy, Bouchard et al., 2005) | `Q47` · kel | 0.026 | /h | 7.222e-06 | 1/s | 1/h | toxin_unit_relink (0.85) | Zhao_2019:prose |
| Vd for TCPy (initial) | `Q367` · Vm/F | 5.53 | l | 0.00553 | m3 | L | boundary (0.8) | Zhao_2019:prose |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'Km1 (µM)' → Q1 (unit '[substance] / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- unit_dimension_unknown: 'nmol / min / mg microsomal protein' (Vmax)
- dropped unlinked row (NIL): 'In vitro Catalytic efficiency (Vmax1c / Km1 ) ab' — extend the ontology if this is a real PK parameter (source ['Zhao_2019_table_2:row3:col1'])
- dropped duplicate Q66 ('In vivo scaled Vmax1 (µmol / h / kg liver) c', value '300') — already have one for this compound
- dropped unlinked row (NIL): 'In vivo scaled Catalytic efficiency (Vmax1 / Km1 ) d' — extend the ontology if this is a real PK parameter (source ['Zhao_2019_table_2:row5:col1'])
- unit_dimension_mismatch: 'Km2 (µM)' → Q1 (unit '[substance] / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- dropped unlinked row (NIL): 'In vitro Catalytic efficiency (Vmax2c / Km2 ) ab' — extend the ontology if this is a real PK parameter (source ['Zhao_2019_table_2:row9:col1'])
- dropped duplicate Q66 ('In vivo scaled Vmax2 (µmol / h / kg liver) c', value '449') — already have one for this compound
- dropped unlinked row (NIL): 'In vivo scaled Catalytic efficiency (Vmax2 / Km2 ) d' — extend the ontology if this is a real PK parameter (source ['Zhao_2019_table_2:row11:col1'])
- unit_dimension_mismatch: 'Km3 (µM)' → Q1 (unit '[substance] / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- dropped duplicate Q1 ('Km3 (µM)', value '627.90') — already have one for this compound
- dropped duplicate Q66 ('In vitro Vmax3c (nmol / min / mg microsomal protein)', value '37.98') — already have one for this compound
- dropped unlinked row (NIL): 'In vitro Catalytic efficiency (Vmax3c / Km3 ) ab' — extend the ontology if this is a real PK parameter (source ['Zhao_2019_table_2:row15:col1'])
- dropped duplicate Q66 ('In vivo scaled Vmax3 (µmol / h / kg liver) c', value '72922') — already have one for this compound
- dropped unlinked row (NIL): 'In vivo scaled Catalytic efficiency (Vmax3 / Km3 ) d' — extend the ontology if this is a real PK parameter (source ['Zhao_2019_table_2:row17:col1'])
- unit_dimension_mismatch: 'Km4 (µM)' → Q1 (unit '[substance] / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- dropped duplicate Q1 ('Km4 (µM)', value '75') — already have one for this compound
- unit_dimension_unknown: 'µmol / h / kg0.75 body weight' (Vmax)
- dropped duplicate Q66 ('Vmax4c (µmol / h / kg0.75 body weight)', value '4.4') — already have one for this compound
- dropped unlinked row (NIL): 'Catalytic efficiency (Vmax4c / Km4 ) e' — extend the ontology if this is a real PK parameter (source ['Zhao_2019_table_2:row21:col1'])
- unit_dimension_mismatch: 'Vmax4 (µmol / h) f' → Q66 (unit '[substance] / [time]' vs ontology '[mass] / [time]') — route to review
- dropped duplicate Q66 ('Vmax4 (µmol / h) f', value '106.48') — already have one for this compound
- dropped duplicate Q66 ('Catalytic efficiency (Vmax4 / Km4 ) g', value '1.41973') — already have one for this compound
- salvaged Q49 ('absorption rate constant (Bouchard et al., 2005)'=0.46) from results prose — parameter table was unreadable
- salvaged Q47 ('first-order rate constants (TCPy, Bouchard et al., 2005)'=0.026) from results prose — parameter table was unreadable
- salvaged Q61 ('Vd for TCPy (initial)'=5.53) from results prose — parameter table was unreadable
- implicit units: 'In vitro Vmax1c (nmol / min / mg microsomal protein)' — the LLM proposed 'nmol/min/mg', whose dimension does not fit Q66; left unset
- implicit units: 'In vitro Vmax2c (nmol / min / mg microsomal protein)' — the LLM proposed 'nmol/min/mg', whose dimension does not fit Q66; left unset
- metabolite chlorpyrifos oxon: Q61→Q367 — only the metabolite is measured and fm is not identifiable, so its CL/V are apparent (fm-divided)
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=Chlorpyrifos oxon
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: none — pbpk model — not a compartmental parent–metabolite model (site hepatic: 'The formation of CPO from CYP450-mediated conversion of CPF in the liver compartment provided the input of CPO for this ')
- status held at "Needs review" — not promoted
- population split: 'caucasian' subgroup of Zhao_2019 (paper reports 2 populations: caucasian, chinese)
- row roles: 10 row(s) kept on the molecule their table section names, against the LLM's assignment
- row roles (LLM): model_class=pbpk; 20/20 row label(s) assigned, 0 linked by role; re-tagged parent→Chlorpyrifos oxon ×10, parent→TCPy ×30
- skipped review gap-fill of CL: primary's parameterization (rate-constant / ka-only) does not use it
- skipped review gap-fill of V2: primary is GENERAL_LINEAR (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- LLM selected parameter table(s) 2
- toxin: the located table(s) gave no kinetic value — 25 record(s) read from the paper's prose

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.3 (6/20 fields) | 14 |

<details><summary>14 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['chlorpyrifos', 'chlorpyrifos oxon', 'bioactivation'], ['chlorpyrifos', 'tcpy', 'detoxification'], ['chlorpyrifos', 'detp', 'detoxification'], ['chlorpyrifos oxon', 'tcpy', 'detoxification'], ['chlorpyrifos oxon', 'dep', 'detoxification']] | [['chlorpyrifos', 'chlorpyrifos oxon', 'bioactivation'], ['chlorpyrifos oxon', 'tcpy', 'detoxification'], ['chlorpyrifos oxon', 'dep', 'detoxification'], ['chlorpyrifos oxon', 'detp', 'detoxification']] | mismatch |
| `gpt-oss-120b` | `model.parameterization` | apparent | mechanistic | mismatch |
| `gpt-oss-120b` | `parameters[absorption rate constant (first‐order) for cpf gi tract]` |  | 0.46 | only_one_extracted |
| `gpt-oss-120b` | `parameters[absorption rate constant]` | 0.46 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[elimination rate constant (ke) used in model]` |  | 0.026 | only_one_extracted |
| `gpt-oss-120b` | `parameters[first-order rate constants]` | 0.026 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[in vitro catalytic efficiency (vmax1c / km1 ) ab]` |  | 5.5 | only_one_extracted |
| `gpt-oss-120b` | `parameters[in vitro catalytic efficiency (vmax2c / km2 ) ab]` |  | 54.0 | only_one_extracted |
| `gpt-oss-120b` | `parameters[in vitro vmax1c].parameter_id` | Q66 | Q370 | mismatch |
| `gpt-oss-120b` | `parameters[in vitro vmax2c].parameter_id` | Q66 | Q370 | mismatch |
| `gpt-oss-120b` | `parameters[in vitro vmax3c]` |  | 37.98 | only_one_extracted |
| `gpt-oss-120b` | `parameters[in vivo scaled catalytic efficiency (vmax3 / km3 ) d]` |  | 116.1 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vd for tcpy]` | 5.53 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[volume of distribution (vd) - average human blood volume]` |  | 5.53 | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 7 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q1 | fail | [mass] / [length] ** 3 | µM ([substance] / [length] ** 3) | ['Zhao_2019_table_2:row1:col1'] |
| C5_dimension_Q1 | fail | [mass] / [length] ** 3 | µM ([substance] / [length] ** 3) | ['Zhao_2019_table_2:row7:col1'] |
| C5_unit_missing_Q66 | fail | [mass] / [time] | nmol / min / mg microsomal protein | ['Zhao_2019_table_2:row2:col1'] |
| C5_unit_missing_Q66 | fail | [mass] / [time] | nmol / min / mg microsomal protein | ['Zhao_2019_table_2:row8:col1'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | fail | ontology-linked transfer parameter on every edge | ['yes', 'yes', 'yes', 'yes', 'yes'] |  |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bchlorpyrifos_oxon%5D%20ChlorpyrifosOxon_Zhao2019_caucasian&amp;body=Drug%3A%20chlorpyrifos_oxon%0ARecord%3A%20ChlorpyrifosOxon_Zhao2019_caucasian%0APaper%3A%20Zhao_2019%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_chlorpyrifos_oxon%2FChlorpyrifosOxon_Zhao2019_caucasian%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 05:04 UTC</sub>
