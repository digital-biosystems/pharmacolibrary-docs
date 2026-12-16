<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N07X&quot;,&quot;href&quot;:&quot;atc/N07X.md&quot;},{&quot;label&quot;:&quot;trofinetide&quot;,&quot;href&quot;:&quot;drugs/drug_trofinetide/&quot;},{&quot;label&quot;:&quot;Darwish_2025 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Trofinetide_Darwish2025_nlmixr2lib_darwish_2025a&quot;,&quot;label&quot;:&quot;Darwish_2025_nlmixr2lib_darwish_2025a&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_trofinetide/Trofinetide_Darwish2025_nlmixr2lib_darwish_2025a.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Trofinetide_Darwish2025v2_nlmixr2lib_darwish_2025b&quot;,&quot;label&quot;:&quot;Darwish_2025_2_nlmixr2lib_darwish_2025b&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_trofinetide/Trofinetide_Darwish2025v2_nlmixr2lib_darwish_2025b.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Trofinetide_Darwish2025_reference&quot;,&quot;label&quot;:&quot;Darwish_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_trofinetide/Trofinetide_Darwish2025_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Trofinetide_Darwish2025v2_reference&quot;,&quot;label&quot;:&quot;Darwish_2025_2_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_trofinetide/Trofinetide_Darwish2025v2_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Darwish_2024_CSBS_DP_IT&quot;,&quot;label&quot;:&quot;Darwish_2024 \u00b7 CSBS-DP-IT&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_trofinetide/pd_Darwish_2024_CSBS_DP_IT.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Darwish_2024_RSBQ&quot;,&quot;label&quot;:&quot;Darwish_2024 \u00b7 RSBQ&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_trofinetide/pd_Darwish_2024_RSBQ.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# trofinetide — `Trofinetide_Darwish2025_reference`

> ## <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span>

> F use library defaults, not estimates from this paper; the covariate scenarios were not simulated (+1 more).

<div class="pk-model-meta" hidden drug="trofinetide" model-id="Trofinetide_Darwish2025_reference" status="needs_review" stale="false" population="healthy volunteers and patients with Rett syndrome, fragile X syndrome, or traumatic brain injury (age 5-64 years)" measured-compound="trofinetide" parameterization="mechanistic" topology="2C"></div>

## Citation
Darwish M, Passarell J, Maxwell K, Youakim JM, Bradley H, Bishop KM. Population Pharmacokinetic Modeling to Support Trofinetide Dosing for the Treatment of Rett Syndrome. Advances in therapy 42(2):1026–1043 (2025).
  ·  DOI: [10.1007/s12325-024-03056-9](https://doi.org/10.1007/s12325-024-03056-9)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** healthy volunteers and patients with Rett syndrome, fragile X syndrome, or traumatic brain injury (age 5-64 years) · condition Rett syndrome (also FXS and TBI; healthy volunteers) · age group mixed · n = 442.

**Dosing:** 6000, 8000, 10000, 12000 mg, oral, multiple, every 12 h.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted, plus 11 covariate effects.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_trofinetide/Trofinetide_Darwish2025_reference/Trofinetide_Darwish2025_reference.svg" alt="Trofinetide_Darwish2025_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_trofinetide v1_trofinetide q_trofinetide v2_trofinetide kabs_trofinetide fab_trofinetide theta_fab_category_trofinetide theta_fab_category_trofinetide_2 theta_q319_weight_power_trofinetide theta_cl_category_trofinetide theta_q319_gfr_power_trofinetide theta_q319_age_power_trofinetide theta_q290_category_trofinetide theta_v2_category_trofinetide theta_kabs_fed_trofinetide theta_q319_fed_trofinetide theta_fab_category_trofinetide_3"></div>

| label | parameter | value | unit | IIV |
|---|---|---|---|---|
| CL | CL | 11.8 | L/h | 17.4 (None% RSE) |
| Vc | V1 | 24.9 | L | 12.8 (None% RSE) |
| Q | Q | 1.44 | L/h | 18.5 (None% RSE) |
| Vp | V2 | 35.3 | L | 14.6 (None% RSE) |
| ka | kabs | 0.391 | 1/h |  |
| F1 | Fab | 0.828 |  | 15.7 (None% RSE) |
| theta_fab_category | theta_fab_category | 5.66 |  |  |
| theta_fab_category | theta_fab_category | 21.0 |  |  |
| theta_q319_weight_power | theta_q319_weight_power | 8.97 |  |  |
| theta_cl_category | theta_cl_category | 25.6 |  |  |
| theta_q319_gfr_power | theta_q319_gfr_power | 20.2 |  |  |
| theta_q319_age_power | theta_q319_age_power | 8.84 |  |  |
| theta_q290_category | theta_q290_category | 19.9 |  |  |
| theta_v2_category | theta_v2_category | 35.8 |  |  |
| theta_kabs_fed | theta_kabs_fed | 24.1 |  |  |
| theta_q319_fed | theta_q319_fed | 7.28 |  |  |
| theta_fab_category | theta_fab_category | 19.9 |  |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_trofinetide/Trofinetide_Darwish2025_reference/Trofinetide_Darwish2025_reference_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

## Compared with the nlmixr2lib model

nlmixr2lib has a published model of the same paper, [`Darwish_2025a_trofinetide`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Darwish_2025a_trofinetide.R) (commit `2a61de6bd8`), imported as [`Trofinetide_Darwish2025_nlmixr2lib_darwish_2025a`](drugs/drug_trofinetide/Trofinetide_Darwish2025_nlmixr2lib_darwish_2025a.md). This record's Modelica model is compared with that model solved in rxode2 (same dose and pulse), and the parameters both carry are compared value by value.

**Verdict: Not comparable** — different typical body weight: the pipeline's model 70 kg, the nlmixr2lib typical subject 58 kg (Cmax ratio 1.087, AUC ratio 1.087).  
_No comparison of the curves: the pipeline's record has no simulated model, the import kept no rxode2 curve, the routes or the typical subjects' body weights differ, or the paper's DOI does not match._

| | this pipeline | nlmixr2lib | ratio |
|---|---|---|---|
| Cmax (mg/L) | 68.02 | 62.57 | 1.087 |
| AUC (mg·h/L) | 430.9 | 396.5 | 1.087 |

<sub>Dose 6000 mg, over 24 h; pass within 2%, fail beyond 10%.</sub>

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | 11.8 L/h | 11.8 L/h | 1 | ✓ |
| V1 | 24.9 L | 24.9 L | 1 | ✓ |
| Q | 1.44 L/h | 1.44 L/h | 1 | ✓ |
| V2 | 35.3 L | 35.3 L | 1 | ✓ |
| ka | 0.391 1/h | 0.391 1/h | 1 | ✓ |
| F | 0.828 | 0.828 | 1 | ✓ |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

Values of the two built Modelica models that differ (SI units):

| model parameter | this pipeline | nlmixr2lib | ratio |
|---|---|---|---|
| F | 0.9 | 0.828 | 1.087 |

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.667). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**F use library defaults, not estimates from this paper; the covariate scenarios were not simulated (+1 more).**

These values affect the simulated profile but are not supported by this paper; they need to be extracted or explicitly justified as conventions. The base model was simulated, not the covariate effects the record defines. Extracted — trofinetide: CL 11.8 L/h, V1 24.9 L, Q 1.44 L/h, V2 35.3 L, kabs 0.391 1/h, Fab 0.828.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has trofinetide, the second reading unknown; it also differs on 8 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|
| CL | `Q22` · CL | 11.8 | L/h | 3.278e-06 | m3/s | L/h | exact (1) | Tab2:row2:col2, Tab2:row2:col3 | 17.4 (None% RSE) |
| Vc | `Q63` · V1 | 24.9 | L | 0.0249 | m3 | L | exact (1) | Tab2:row7:col2, Tab2:row7:col3 | 12.8 (None% RSE) |
| Q | `Q30` · Q | 1.44 | L/h | 4e-07 | m3/s | L/h | exact (1) | Tab2:row10:col2, Tab2:row10:col3 | 18.5 (None% RSE) |
| Vp | `Q64` · V2 | 35.3 | L | 0.0353 | m3 | L | exact (1) | Tab2:row11:col2, Tab2:row11:col3 | 14.6 (None% RSE) |
| ka | `Q49` · kabs | 0.391 | 1/h | 0.0001086 | 1/s | 1/h | exact (1) | Tab2:row14:col1, Tab2:row14:col2, Tab2:row14:col3 |  |
| F1 | `Q40` · Fab | 0.828 |  | 0.828 |  |  | exact (1) | Tab2:row16:col2, Tab2:row16:col3 | 15.7 (None% RSE) |
| theta_fab_category | `Q900` · theta_fab_category | 5.66 |  |  |  |  |  | Tab2:row19:col2 |  |
| theta_fab_category | `Q900` · theta_fab_category | 21.0 |  |  |  |  |  | Tab2:row20:col2 |  |
| theta_q319_weight_power | `Q900` · theta_q319_weight_power | 8.97 |  |  |  |  |  | Tab2:row3:col1, Tab2:row3:col2 |  |
| theta_cl_category | `Q900` · theta_cl_category | 25.6 |  |  |  |  |  | Tab2:row4:col2 |  |
| theta_q319_gfr_power | `Q900` · theta_q319_gfr_power | 20.2 |  |  |  |  |  | Tab2:row6:col1, Tab2:row6:col2 |  |
| theta_q319_age_power | `Q900` · theta_q319_age_power | 8.84 |  |  |  |  |  | Tab2:row8:col1, Tab2:row8:col2 |  |
| theta_q290_category | `Q900` · theta_q290_category | 19.9 |  |  |  |  |  | Tab2:row9:col1, Tab2:row9:col2 |  |
| theta_v2_category | `Q900` · theta_v2_category | 35.8 |  |  |  |  |  | Tab2:row12:col1, Tab2:row12:col2 |  |
| theta_kabs_fed | `Q900` · theta_kabs_fed | 24.1 |  |  |  |  |  | Tab2:row15:col2 |  |
| theta_q319_fed | `Q900` · theta_q319_fed | 7.28 |  |  |  |  |  | Tab2:row17:col2 |  |
| theta_fab_category | `Q900` · theta_fab_category | 19.9 |  |  |  |  |  | Tab2:row18:col2 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['F', 'Tlag']

**Interpretation flags:**
- table section iiv: 'CL' routed out of structural estimates ('Magnitude of interindividual variability')
- table section iiv: 'Vc' routed out of structural estimates ('Magnitude of interindividual variability')
- table section iiv: 'Q' routed out of structural estimates ('Magnitude of interindividual variability')
- table section iiv: 'Vp' routed out of structural estimates ('Magnitude of interindividual variability')
- table section iiv: 'F1' routed out of structural estimates ('Magnitude of interindividual variability')
- table section iiv: 'Minimum value of the objective function = 25,101.786' routed out of structural estimates ('Magnitude of interindividual variability')
- column 'parameter' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- covariate level 'Shift in F1 for 24-g dose' → Q900:theta_fab_category = 5.66 (additive_shift on Q40)
- covariate level 'Shift in F1 for Diarrhea' → Q900:theta_fab_category = 21.0 (additive_shift on Q40)
- dropped unlinked row (NIL): 'Minimum value of the objective function = 25,101.786' — extend the ontology if this is a real PK parameter (source ['Tab2:row23:col1', 'Tab2:row23:col2', 'Tab2:row23:col3'])
- NIL: refused to back-fill base 'NIL' from footnote/prose loose number 22.4 (source ['Tab2:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'NIL' from footnote/prose loose number 124 (source ['Tab2:footnote']); the table cell was unparseable — needs review
- NIL: refused to back-fill base 'NIL' from footnote/prose loose number 58 (source ['Tab2:footnote']); the table cell was unparseable — needs review
- covariate effect for Q319 has no base parameter row (kept as unattached equation-variable)
- dropped duplicate covariate effect 'category'/'' on Q22 — ambiguous identity (two shifts cannot share one category)
- covariate effect for Q290 has no base parameter row (kept as unattached equation-variable)
- dropped duplicate covariate effect 'category'/'' on Q64 — ambiguous identity (two shifts cannot share one category)
- implicit units: 'CL' → L/h (from the paper text: "Table 2 lists 'CLCentral clearance (L/h)'")
- implicit units: 'Vc' → L (from the paper text: "Table 2 lists 'VcCentral volume of distribution (L)'")
- implicit units: 'Q' → L/h (from the popPK convention: 'Intercompartmental clearance is typically expressed in L/h, consistent with the central clearance unit.')
- implicit units: 'Vp' → L (from the popPK convention: 'Peripheral volume of distribution is typically expressed in L, consistent with the central volume unit.')
- implicit units: 'ka' → 1/h (from the popPK convention: 'Absorption rate constant is a first-order rate constant, typically expressed in 1/h.')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=trofinetide
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- unparsed cell Tab2:row2:col4 = '13.6%CV'
- unparsed cell Tab2:row4:col1 = '− 0.169'
- unparsed cell Tab2:row7:col4 = '30.8%CV'
- unparsed cell Tab2:row10:col4 = '64.4%CV'
- unparsed cell Tab2:row11:col4 = '28.2%CV'
- unparsed cell Tab2:row13:col1 = '− 0.752'
- unparsed cell Tab2:row15:col1 = '− 0.0949'
- unparsed cell Tab2:row16:col4 = '20.8%CV'
- unparsed cell Tab2:row17:col1 = '− 0.133'
- unparsed cell Tab2:row18:col1 = '− 0.132'
- unparsed cell Tab2:row19:col1 = '− 0.284'
- unparsed cell Tab2:row20:col1 = '− 0.148'
- unparsed cell Tab2:row21:col4 = '28.1%CV'
- unparsed cell Tab2:row22:col4 = '37.0%CV'
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `glm-5.3-flash`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.667 (18/27 fields) | 9 |

<details><summary>9 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[f1].covariate_forms` | ['additive_shift', 'additive_shift'] | ['additive_shift'] | mismatch |
| `gpt-oss-120b` | `parameters[theta_fab_fed]` | 7.28 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q319_age_power]` | 8.84 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q87_category]` |  | 21.0 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q87_fed]` |  | 7.28 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_v1_age_power]` |  | 8.84 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vc].covariate_forms` | ['additive_shift'] | ['additive_shift', 'power'] | mismatch |
| `gpt-oss-120b` | `screen.dose_compound` | trofinetide | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | trofinetide | unknown | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | ratio | tol | source |
|---|---|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |  |  |
| C0b_disposition_core | pass |  |  |  |  |  |
| C0c_disposition_complete | pass |  |  |  |  |  |
| C2_base_Q22 | fail | 11.8 | 2.51e+04 | 2127 | 0.05 | footnote reference category |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  |  |  | ['Tab2:row2:col2', 'Tab2:row2:col3'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  |  |  | ['Tab2:row10:col2', 'Tab2:row10:col3'] |
| C5_dimension_Q49 | pass | 1 / [time] |  |  |  | ['Tab2:row14:col1', 'Tab2:row14:col2', 'Tab2:row14:col3'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  |  |  | ['Tab2:row7:col2', 'Tab2:row7:col3'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  |  |  | ['Tab2:row11:col2', 'Tab2:row11:col3'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 11.8 |  |  | ['Tab2:row2:col2', 'Tab2:row2:col3'] |
| C8_topology | pass |  |  |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 11.8 L/h |  |  | ['Tab2:row2:col2', 'Tab2:row2:col3'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 24.9 L |  |  | ['Tab2:row7:col2', 'Tab2:row7:col3'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 35.3 L |  |  | ['Tab2:row11:col2', 'Tab2:row11:col3'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | note |
|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T3_output_variable |  | pass | C_central (measured=trofinetide) | central.C | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 5 scholar param(s) emitted or defaulted | 5 covered | all structural parameters accounted for |
| T3_topology_template |  | pass | 2C → PK_2C* | PK_2C_enteral | engineer template must match the scholar topology |
| T6_deviations |  | fail |  | defaulted_parameters: not acceptable | LLM adjudication → deterministic rule |
| X1_cross_check |  | skipped |  |  | no second reading of this record |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_trofinetide/Trofinetide_Darwish2025_reference/Trofinetide_Darwish2025_reference_modelica.zip" download>Trofinetide_Darwish2025_reference_modelica.zip</a> <span class="pk-size">(5.0 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_trofinetide/Trofinetide_Darwish2025_reference/Trofinetide_Darwish2025_reference_fmi.zip" download>Trofinetide_Darwish2025_reference_fmi.zip</a> <span class="pk-size">(4.2 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_trofinetide/Trofinetide_Darwish2025_reference/Trofinetide_Darwish2025_reference_matlab.zip" download>Trofinetide_Darwish2025_reference_matlab.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_trofinetide/Trofinetide_Darwish2025_reference/Trofinetide_Darwish2025_reference_matlab_simbio.zip" download>Trofinetide_Darwish2025_reference_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_trofinetide/Trofinetide_Darwish2025_reference/Trofinetide_Darwish2025_reference_sbml.zip" download>Trofinetide_Darwish2025_reference_sbml.zip</a> <span class="pk-size">(2.9 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_trofinetide/Trofinetide_Darwish2025_reference/Trofinetide_Darwish2025_reference_cellml.zip" download>Trofinetide_Darwish2025_reference_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_trofinetide/Trofinetide_Darwish2025_reference/Trofinetide_Darwish2025_reference_nlmixr2.zip" download>Trofinetide_Darwish2025_reference_nlmixr2.zip</a> <span class="pk-size">(2.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.3153 | kg/mol |
| input | dosing | `F` | 0.9 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.006 | kg |
| input | model | `Cl` | 3.278e-06 | m3/s |
| input | model | `VdPerKg` | 0.0003557 | m3/kg |
| input | model | `VdpPerKg` | 0.0005043 | m3/kg |
| input | model | `k12` | 4e-07 | m3/s |
| input | model | `k21` | 4e-07 | m3/s |
| input | model | `ka` | 0.0001086 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Darwish M, Passarell J, Maxwell K, Youakim JM, Bradley H, Bishop KM. Population Pharmacokinetic Modeling to Support Trofinetide Dosing for the Treatment of Rett Syndrome. Advances in therapy 42(2):1026–1043 (2025). [doi:10.1007/s12325-024-03056-9](https://doi.org/10.1007/s12325-024-03056-9)

**This record:** Pharmacolibrary, model `Trofinetide_Darwish2025_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_trofinetide/Trofinetide_Darwish2025_reference>

```bibtex
@misc{pharmacolibrary_TrofinetideDarwish2025reference,
  title  = {{Pharmacolibrary model Trofinetide_Darwish2025_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_trofinetide/Trofinetide_Darwish2025_reference},
  note   = {Parameters from doi:10.1007/s12325-024-03056-9},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 6000 mg, single dose, first-order absorption (ka 0.391 /h, F 0.9). Doses in the paper: 6000, 8000, 10000, 12000 mg.

<dbs-fmusim paramsurl="drugs/drug_trofinetide/Trofinetide_Darwish2025_reference/Trofinetide_Darwish2025_reference_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/drug_trofinetide/Trofinetide_Darwish2025_reference/Trofinetide_Darwish2025_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `Trofinetide_Darwish2025_reference_params.json` · controls `Trofinetide_Darwish2025_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btrofinetide%5D%20Trofinetide_Darwish2025_reference&amp;body=Drug%3A%20trofinetide%0ARecord%3A%20Trofinetide_Darwish2025_reference%0APaper%3A%20Darwish_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_trofinetide%2FTrofinetide_Darwish2025_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 05:01 UTC</sub>
