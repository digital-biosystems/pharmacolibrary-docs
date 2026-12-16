<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J05A&quot;,&quot;href&quot;:&quot;atc/J05A.md&quot;},{&quot;label&quot;:&quot;baloxavir marboxil&quot;,&quot;href&quot;:&quot;drugs/drug_baloxavir_marboxil/&quot;},{&quot;label&quot;:&quot;Retout_2026 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;BaloxavirMarboxil_Retout2026_nlmixr2lib&quot;,&quot;label&quot;:&quot;Retout_2026_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_baloxavir_marboxil/BaloxavirMarboxil_Retout2026_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;BaloxavirMarboxil_Kim2022_reference&quot;,&quot;label&quot;:&quot;Kim_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_baloxavir_marboxil/BaloxavirMarboxil_Kim2022_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;BaloxavirMarboxil_Koshimichi2020_nlmixr2lib&quot;,&quot;label&quot;:&quot;Koshimichi_2020_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_baloxavir_marboxil/BaloxavirMarboxil_Koshimichi2020_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;BaloxavirMarboxil_Retout2026_reference&quot;,&quot;label&quot;:&quot;Retout_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_baloxavir_marboxil/BaloxavirMarboxil_Retout2026_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# baloxavir marboxil — `BaloxavirMarboxil_Retout2026_reference`

> ## <span class="pk-badge pk-badge--orange" title="nlmixr2lib_parameter_note: parameters in one model only: CL · covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span> <span class="pk-badge pk-badge--green" title="The nlmixr2lib model of the same paper gives the same curve (some parameters differ)">nlmixr2lib agrees</span>

> The model does not reproduce the paper's nlmixr2lib agreement note; the covariate scenarios were not simulated (+2 more).

<div class="pk-model-meta" hidden drug="baloxavir marboxil" model-id="BaloxavirMarboxil_Retout2026_reference" status="needs_review" stale="false" population="patients aged ≥1 year with influenza (treatment and post-exposure prophylaxis)" measured-compound="baloxavir acid" parameterization="apparent" topology="1C"></div>

## Citation
Retout S, De Buck S, Gaudreault J, Jolivet S, Duval V, Cosson V et al. Population Pharmacokinetic and Exposure-Efficacy Analysis of Baloxavir Marboxil for Influenza Treatment and Post-Exposure Prophylaxis in Children. Clinical pharmacology and therapeutics 119(4):1047–1056 (2026).
  ·  DOI: [10.1002/cpt.70204](https://doi.org/10.1002/cpt.70204)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** patients aged ≥1 year with influenza (treatment and post-exposure prophylaxis) · condition influenza · age group mixed · n = 1795.

**Dosing:** 2, 40, 80 mg/kg, mg, oral, single.

**Dosed compound ≠ measured compound:** dosed baloxavir marboxil, measured baloxavir acid.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** CLm/F, Q/F, V1/F, V2/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 6 extracted, plus 5 covariate effects.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_baloxavir_marboxil/BaloxavirMarboxil_Retout2026_reference/BaloxavirMarboxil_Retout2026_reference.svg" alt="BaloxavirMarboxil_Retout2026_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="clm_f_baloxavir_acid v1_f_baloxavir_acid q_f_baloxavir_acid v2_f_baloxavir_acid kabs_baloxavir_acid tlag_baloxavir_acid equation_variable_baloxavir_acid theta_equation_variable_race_baloxavir_acid theta_q76_race_baloxavir_acid theta_equation_variable_race_baloxavir_acid_2 theta_kabs_sex_baloxavir_acid theta_kabs_age_baloxavir_acid"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| CL/F | CLm/F | 11.02 | L/h | 1.87 |
| Vc/F | V1/F | 735 | L | 2.12 |
| Q/F | Q/F | 2.12 | L/h | 5.2 |
| Vp/F | V2/F | 260 | L | 6.68 |
| ka | kabs | 1.39 | 1/h | 14.6 |
| Tlag | tlag | 0.223 | h | 39.6 |
| Effect of BW on CL/F, Q/F | equation variable | 0.467 |  | 5.61 |
| theta_equation_variable_race | theta_equation_variable_race | 0.504 |  | 2.4 |
| theta_q76_race | theta_q76_race | 0.335 |  | 5.28 |
| theta_equation_variable_race | theta_equation_variable_race | 0.391 |  | 7.21 |
| theta_kabs_sex | theta_kabs_sex | 0.205 |  | 36.4 |
| theta_kabs_age | theta_kabs_age | 0.242 |  | 21.4 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_baloxavir_marboxil/BaloxavirMarboxil_Retout2026_reference/BaloxavirMarboxil_Retout2026_reference_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- parameters in one model only: CL
- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

## Compared with the nlmixr2lib model

nlmixr2lib has a published model of the same paper, [`Retout_2026_baloxavir`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Retout_2026_baloxavir.R) (commit `2a61de6bd8`), imported as [`BaloxavirMarboxil_Retout2026_nlmixr2lib`](drugs/drug_baloxavir_marboxil/BaloxavirMarboxil_Retout2026_nlmixr2lib.md). This record's Modelica model is compared with that model solved in rxode2 (same dose and pulse), and the parameters both carry are compared value by value.

**Verdict: Agrees, with caveats** — simulations agree (Cmax ratio 1.000, AUC ratio 1.000); parameters on one side only: CL.  
_Cmax and AUC within 2 %, but a parameter differs, is in one model only, or the templates differ. The record can be "Reproduces with caveats"; the caveat names the parameters._

| | this pipeline | nlmixr2lib | ratio |
|---|---|---|---|
| Cmax (mg/L) | 0.05141 | 0.05141 | 1 |
| AUC (mg·h/L) | 3.311 | 3.312 | 0.9998 |

<sub>Dose 40 mg, over 240 h; pass within 2%, fail beyond 10%.</sub>

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | — | 11.02 L/h | — | nlmixr2lib only |
| V1 | 735 L | 735 L | 1 | ✓ |
| Q | 2.12 L/h | 2.12 L/h | 1 | ✓ |
| V2 | 260 L | 260 L | 1 | ✓ |
| ka | 1.39 1/h | 1.39 1/h | 1 | ✓ |
| tlag | 0.223 h | 0.223 h | 1 | ✓ |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange" title="nlmixr2lib_parameter_note: parameters in one model only: CL · covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.115). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's nlmixr2lib agreement note; the covariate scenarios were not simulated (+2 more).**

Simulated as the paper dosed it, the model's nlmixr2lib agreement note differs from the value the paper reports by more than the tolerance. The base model was simulated, not the covariate effects the record defines. None of the extracted parameters is baloxavir marboxil's own; they describe baloxavir acid. Extracted — baloxavir acid: CLm/F 11 L/h, V1/F 735 L, Q/F 2.12 L/h, V2/F 260 L, kabs 1.39 1/h, tlag 0.223 h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which molecule was measured: this record has baloxavir acid, the second reading baloxavir; it also differs on 22 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| CL/F | `Q351` · CLm/F | 11.02 | L/h | 3.061e-06 | m3/s | L/h | 1.87 | exact (1) | cpt70204-tbl-0001:row2:col2, cpt70204-tbl-0001:row2:col3, cpt70204-tbl-0001:footnote |
| Vc/F | `Q290` · V1/F | 735 | L | 0.735 | m3 | L | 2.12 | exact (1) | cpt70204-tbl-0001:row3:col2, cpt70204-tbl-0001:row3:col3, cpt70204-tbl-0001:footnote |
| Q/F | `Q69` · Q/F | 2.12 | L/h | 5.889e-07 | m3/s | L/h | 5.2 | exact (1) | cpt70204-tbl-0001:row4:col2, cpt70204-tbl-0001:row4:col3, cpt70204-tbl-0001:footnote |
| Vp/F | `Q82` · V2/F | 260 | L | 0.26 | m3 | L | 6.68 | exact (1) | cpt70204-tbl-0001:row5:col2, cpt70204-tbl-0001:row5:col3, cpt70204-tbl-0001:footnote |
| ka | `Q49` · kabs | 1.39 | 1/h | 0.0003861 | 1/s | 1/h | 14.6 | exact (1) | cpt70204-tbl-0001:row6:col1, cpt70204-tbl-0001:row6:col2, cpt70204-tbl-0001:row6:col3, cpt70204-tbl-0001:footnote |
| Tlag | `Q83` · tlag | 0.223 | h | 802.8 | s | h | 39.6 | exact (1) | cpt70204-tbl-0001:row7:col2, cpt70204-tbl-0001:row7:col3 |
| Effect of BW on CL/F, Q/F | `Q900` · equation variable | 0.467 |  |  |  |  | 5.61 | llm_corrected (0.6) | cpt70204-tbl-0001:row26:col2, cpt70204-tbl-0001:row26:col3 |
| theta_equation_variable_race | `Q900` · theta_equation_variable_race | 0.504 |  |  |  |  | 2.4 |  | cpt70204-tbl-0001:row28:col2, cpt70204-tbl-0001:row28:col3 |
| theta_q76_race | `Q900` · theta_q76_race | 0.335 |  |  |  |  | 5.28 |  | cpt70204-tbl-0001:row29:col2, cpt70204-tbl-0001:row29:col3 |
| theta_equation_variable_race | `Q900` · theta_equation_variable_race | 0.391 |  |  |  |  | 7.21 |  | cpt70204-tbl-0001:row30:col2, cpt70204-tbl-0001:row30:col3 |
| theta_kabs_sex | `Q900` · theta_kabs_sex | 0.205 |  |  |  |  | 36.4 |  | cpt70204-tbl-0001:row31:col2, cpt70204-tbl-0001:row31:col3 |
| theta_kabs_age | `Q900` · theta_kabs_age | 0.242 |  |  |  |  | 21.4 |  | cpt70204-tbl-0001:row32:col2, cpt70204-tbl-0001:row32:col3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)
- `topology_from_parameters`: topology 1C but the record's peripheral parameters describe 2 compartment(s) — built as 2C

**Interpretation flags:**
- column 'unit' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped duplicate Q900 ('Effect of BW on Vc/F, Vp/F', value '0.887') — already have one for this compound
- covariate effect for Q76 has no base parameter row (kept as unattached equation-variable)
- implicit units: 'CL/F' → L/h (from the paper text: "Text states oral drug clearance values '10.8 L/h versus 11.0 L/h, respectively', matching CL/F = 11.02 in Table 1.")
- implicit units: 'Vc/F' → L (from the popPK convention: 'No unit stated for Vc/F; central volumes of distribution are conventionally in L, consistent with value 735.')
- implicit units: 'Q/F' → L/h (from the popPK convention: 'No unit stated for Q/F; intercompartmental clearances are conventionally in L/h, consistent with value 2.12.')
- implicit units: 'Vp/F' → L (from the popPK convention: 'No unit stated for Vp/F; peripheral volumes of distribution are conventionally in L, consistent with value 260.')
- implicit units: 'ka' → 1/h (from the popPK convention: 'No unit stated for ka; first-order absorption rate constants are conventionally in 1/h, consistent with value 1.39.')
- implicit units: 'Tlag' → h (from the popPK convention: 'No unit stated for Tlag; absorption lag times are conventionally in h, consistent with value 0.223.')
- metabolite baloxavir acid: Q27→Q351 — only the metabolite is measured and fm is not identifiable, so its CL/V are apparent (fm-divided)
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=baloxavir acid
- template fit: none — only the metabolite is modelled — no parent compartment
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- row roles (LLM): model_class=compartmental; 25/25 row label(s) assigned, 24 linked by role
- review gap-fill skipped: this record measures 'baloxavir acid', not baloxavir_marboxil — the review values are the parent's

**Extraction notes:**
- unparsed cell cpt70204-tbl-0001:row9:col2 = '45.60%'
- unparsed cell cpt70204-tbl-0001:row9:col3 = '4.23b'
- unparsed cell cpt70204-tbl-0001:row10:col2 = '45.70%'
- unparsed cell cpt70204-tbl-0001:row10:col3 = '5.55b'
- unparsed cell cpt70204-tbl-0001:row11:col2 = '48.60%'
- unparsed cell cpt70204-tbl-0001:row11:col3 = '23.0b'
- unparsed cell cpt70204-tbl-0001:row12:col2 = '15% (Fixed)'
- unparsed cell cpt70204-tbl-0001:row13:col2 = '113%'
- unparsed cell cpt70204-tbl-0001:row13:col3 = '8.91b'
- unparsed cell cpt70204-tbl-0001:row14:col2 = '62.60%'
- unparsed cell cpt70204-tbl-0001:row14:col3 = '80.4b'
- unparsed cell cpt70204-tbl-0001:row15:col3 = '1.38c'
- unparsed cell cpt70204-tbl-0001:row16:col3 = '6.79c'
- unparsed cell cpt70204-tbl-0001:row17:col3 = '25.9c'
- unparsed cell cpt70204-tbl-0001:row18:col3 = '13.6c'
- unparsed cell cpt70204-tbl-0001:row19:col3 = '27.9c'
- unparsed cell cpt70204-tbl-0001:row20:col3 = '30.9c'
- unparsed cell cpt70204-tbl-0001:row21:col3 = '16.5c'
- unparsed cell cpt70204-tbl-0001:row22:col3 = '316c'
- unparsed cell cpt70204-tbl-0001:row23:col3 = '159c'
- unparsed cell cpt70204-tbl-0001:row24:col3 = '124c'
- LLM selected parameter table(s) 1

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `glm-5.3-flash`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.115 (3/26 fields) | 23 |

<details><summary>23 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[cl/f]` |  | 11.02 | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl/f]` | 11.02 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[effect of bw on cl/f, q/f]` | 0.467 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[ka]` |  | 1.39 | only_one_extracted |
| `gpt-oss-120b` | `parameters[ka]` | 1.39 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[q/f]` |  | 2.12 | only_one_extracted |
| `gpt-oss-120b` | `parameters[q/f]` | 2.12 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_cl_f_race]` |  | 0.504 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_equation_variable_race]` | 0.504 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_kabs_age]` |  | 0.242 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_kabs_age]` | 0.242 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_kabs_sex]` |  | 0.205 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_kabs_sex]` | 0.205 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q76_race]` |  | 0.335 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q76_race]` | 0.335 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q_f_race]` |  | 0.391 | only_one_extracted |
| `gpt-oss-120b` | `parameters[tlag]` |  | 0.223 | only_one_extracted |
| `gpt-oss-120b` | `parameters[tlag]` | 0.223 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vc/f]` |  | 735 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vc/f]` | 735 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vp/f]` |  | 260 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vp/f]` | 260 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.primary_analyte` | baloxavir acid | baloxavir | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C2_reference | pass |  |  |  |
| C5_dimension_Q290 | pass | [length] ** 3 |  | ['cpt70204-tbl-0001:row3:col2', 'cpt70204-tbl-0001:row3:col3', 'cpt70204-tbl-0001:footnote'] |
| C5_dimension_Q351 | pass | [length] ** 3 / [time] |  | ['cpt70204-tbl-0001:row2:col2', 'cpt70204-tbl-0001:row2:col3', 'cpt70204-tbl-0001:footnote'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['cpt70204-tbl-0001:row6:col1', 'cpt70204-tbl-0001:row6:col2', 'cpt70204-tbl-0001:row6:col3', 'cpt70204-tbl-0001:footnote'] |
| C5_dimension_Q69 | pass | [length] ** 3 / [time] |  | ['cpt70204-tbl-0001:row4:col2', 'cpt70204-tbl-0001:row4:col3', 'cpt70204-tbl-0001:footnote'] |
| C5_dimension_Q82 | pass | [length] ** 3 |  | ['cpt70204-tbl-0001:row5:col2', 'cpt70204-tbl-0001:row5:col3', 'cpt70204-tbl-0001:footnote'] |
| C5_dimension_Q83 | pass | [time] |  | ['cpt70204-tbl-0001:row7:col2', 'cpt70204-tbl-0001:row7:col3'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q290 | pass | volume within physiological range | 735 L | ['cpt70204-tbl-0001:row3:col2', 'cpt70204-tbl-0001:row3:col3', 'cpt70204-tbl-0001:footnote'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 260 L | ['cpt70204-tbl-0001:row5:col2', 'cpt70204-tbl-0001:row5:col3', 'cpt70204-tbl-0001:footnote'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T1_nlmixr2lib_agreement_note |  | fail |  |  |  | parameters in one model only: CL |
| T3_apparent_invariant |  | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_output_variable |  | pass | C_central (measured=baloxavir acid) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 5 scholar param(s) emitted or defaulted | 5 covered |  | all structural parameters accounted for |
| T3_topology_template |  | fail | 1C → PK_1C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | fail | no second reader contradicts | verdict disputed; agreement 0.115 (3 of 26 compared fields agree, 22 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.115 | cross-check contradicted by a second reader: verdict disputed; agreement 0.115 (3 of 26 compared fields agree, 22 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |
| T1_cmax | reference | skipped |  | 5.141e-05 |  | the transcribed record carries no number for this value |
| T1_nlmixr2lib_agreement_auc | reference | pass | 3.312 | 3.311 | 0.9998 | this record's Modelica model vs the nlmixr2lib model of the same paper (Retout_2026_baloxavir) solved in rxode2, same dose 40 mg; pass within 2%, fail beyond 10% |
| T1_nlmixr2lib_agreement_cmax | reference | pass | 0.05141 | 0.05141 | 1 | this record's Modelica model vs the nlmixr2lib model of the same paper (Retout_2026_baloxavir) solved in rxode2, same dose 40 mg; pass within 2%, fail beyond 10% |
| T1_t_half_terminal | reference | skipped |  | 69.59 |  | the transcribed record carries no number for this value |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_baloxavir_marboxil/BaloxavirMarboxil_Retout2026_reference/BaloxavirMarboxil_Retout2026_reference_modelica.zip" download>BaloxavirMarboxil_Retout2026_reference_modelica.zip</a> <span class="pk-size">(5.7 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_baloxavir_marboxil/BaloxavirMarboxil_Retout2026_reference/BaloxavirMarboxil_Retout2026_reference_fmi.zip" download>BaloxavirMarboxil_Retout2026_reference_fmi.zip</a> <span class="pk-size">(4.4 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_baloxavir_marboxil/BaloxavirMarboxil_Retout2026_reference/BaloxavirMarboxil_Retout2026_reference_matlab.zip" download>BaloxavirMarboxil_Retout2026_reference_matlab.zip</a> <span class="pk-size">(4.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_baloxavir_marboxil/BaloxavirMarboxil_Retout2026_reference/BaloxavirMarboxil_Retout2026_reference_matlab_simbio.zip" download>BaloxavirMarboxil_Retout2026_reference_matlab_simbio.zip</a> <span class="pk-size">(3.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_baloxavir_marboxil/BaloxavirMarboxil_Retout2026_reference/BaloxavirMarboxil_Retout2026_reference_sbml.zip" download>BaloxavirMarboxil_Retout2026_reference_sbml.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_baloxavir_marboxil/BaloxavirMarboxil_Retout2026_reference/BaloxavirMarboxil_Retout2026_reference_cellml.zip" download>BaloxavirMarboxil_Retout2026_reference_cellml.zip</a> <span class="pk-size">(3.7 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_baloxavir_marboxil/BaloxavirMarboxil_Retout2026_reference/BaloxavirMarboxil_Retout2026_reference_nlmixr2.zip" download>BaloxavirMarboxil_Retout2026_reference_nlmixr2.zip</a> <span class="pk-size">(2.5 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.4835 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 802.8 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 4e-05 | kg |
| input | model | `Cl` | 3.061e-06 | m3/s |
| input | model | `VdPerKg` | 0.0105 | m3/kg |
| input | model | `VdpPerKg` | 0.003714 | m3/kg |
| input | model | `k12` | 5.889e-07 | m3/s |
| input | model | `k21` | 5.889e-07 | m3/s |
| input | model | `ka` | 0.0003861 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Retout S, De Buck S, Gaudreault J, Jolivet S, Duval V, Cosson V et al. Population Pharmacokinetic and Exposure-Efficacy Analysis of Baloxavir Marboxil for Influenza Treatment and Post-Exposure Prophylaxis in Children. Clinical pharmacology and therapeutics 119(4):1047–1056 (2026). [doi:10.1002/cpt.70204](https://doi.org/10.1002/cpt.70204)

**This record:** Pharmacolibrary, model `BaloxavirMarboxil_Retout2026_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_baloxavir_marboxil/BaloxavirMarboxil_Retout2026_reference>

```bibtex
@misc{pharmacolibrary_BaloxavirMarboxilRetout2026reference,
  title  = {{Pharmacolibrary model BaloxavirMarboxil_Retout2026_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_baloxavir_marboxil/BaloxavirMarboxil_Retout2026_reference},
  note   = {Parameters from doi:10.1002/cpt.70204},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 40 mg, single dose, first-order absorption (ka 1.39 /h, lag 13.4 min, F 1). _The paper's dose was not captured; the default is the WHO ATC DDD 40 mg oral (J05AX25) (defined daily dose)._

<dbs-fmusim paramsurl="drugs/drug_baloxavir_marboxil/BaloxavirMarboxil_Retout2026_reference/BaloxavirMarboxil_Retout2026_reference_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/drug_baloxavir_marboxil/BaloxavirMarboxil_Retout2026_reference/BaloxavirMarboxil_Retout2026_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `BaloxavirMarboxil_Retout2026_reference_params.json` · controls `BaloxavirMarboxil_Retout2026_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbaloxavir_marboxil%5D%20BaloxavirMarboxil_Retout2026_reference&amp;body=Drug%3A%20baloxavir_marboxil%0ARecord%3A%20BaloxavirMarboxil_Retout2026_reference%0APaper%3A%20Retout_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_baloxavir_marboxil%2FBaloxavirMarboxil_Retout2026_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 15:33 UTC</sub>
