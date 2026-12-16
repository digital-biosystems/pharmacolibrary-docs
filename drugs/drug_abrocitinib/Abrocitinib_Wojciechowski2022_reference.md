<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;D11A&quot;,&quot;href&quot;:&quot;atc/D11A.md&quot;},{&quot;label&quot;:&quot;abrocitinib&quot;,&quot;href&quot;:&quot;drugs/drug_abrocitinib/&quot;},{&quot;label&quot;:&quot;Wojciechowski_2022 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Abrocitinib_Wojciechowski2022_reference&quot;,&quot;label&quot;:&quot;Wojciechowski_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_abrocitinib/Abrocitinib_Wojciechowski2022_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;pd_Wojciechowski_2022_2_CIRC&quot;,&quot;label&quot;:&quot;Wojciechowski_2022_2 \u00b7 CIRC&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_abrocitinib/pd_Wojciechowski_2022_2_CIRC.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Wang_2022_2_HR&quot;,&quot;label&quot;:&quot;Wang_2022_2 \u00b7 \u2206HR&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_abrocitinib/pd_Wang_2022_2_HR.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Wang_2022_2_QTcF&quot;,&quot;label&quot;:&quot;Wang_2022_2 \u00b7 \u2206QTcF&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_abrocitinib/pd_Wang_2022_2_QTcF.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# abrocitinib — `Abrocitinib_Wojciechowski2022_reference`

> ## <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span>

> The model does not reproduce the paper's peak concentration (Cmax) (paper 0.00112, model 0.00172); f use library defaults, not estimates from this paper (+2 more).

<div class="pk-model-meta" hidden drug="abrocitinib" model-id="Abrocitinib_Wojciechowski2022_reference" status="needs_review" stale="false" population="healthy individuals and patients with psoriasis or atopic dermatitis" measured-compound="abrocitinib" parameterization="mechanistic" topology="2C"></div>

## Citation
Wojciechowski J, Malhotra BK, Wang X, Fostvedt L, Valdez H, Nicholas T. Population Pharmacokinetics of Abrocitinib in Healthy Individuals and Patients with Psoriasis or Atopic Dermatitis. Clinical pharmacokinetics 61(5):709–723 (2022).
  ·  DOI: [10.1007/s40262-021-01104-z](https://doi.org/10.1007/s40262-021-01104-z)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** healthy individuals and patients with psoriasis or atopic dermatitis · condition atopic dermatitis and psoriasis · age group mixed · n = 995.

**Dosing:** 200 mg, oral, multiple, every 24 h.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** mechanistic.  
**Parameters:** 8 extracted, plus 5 covariate effects.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_abrocitinib/Abrocitinib_Wojciechowski2022_reference/Abrocitinib_Wojciechowski2022_reference.svg" alt="Abrocitinib_Wojciechowski2022_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_abrocitinib v1_abrocitinib q_abrocitinib v2_abrocitinib r1_abrocitinib a1_abrocitinib kabs_abrocitinib equation_variable_abrocitinib t1_2z_abrocitinib effect_of_asian_other_race_on_f_abrocitinib effect_of_female_sex_on_f_abrocitinib theta_q42_hepatic_abrocitinib theta_q319_weight_abrocitinib theta_q61_weight_abrocitinib"></div>

| label | parameter | value | unit |
|---|---|---|---|
| CL, L/h | CL | 21.7 | L/h |
| Vc, L | V1 | 86.3 | L |
| Q, L/h | Q | 1.13 | L/h |
| Vp, L | V2 | 8.11 | L |
| k0, mg/h | R1 | 73.1 | mg/h |
| AK1, mg | A1 | 122 | mg |
| ka, h−1 | kabs | 3.99 | h−1 |
| Effect of suspension on Ak1 | equation variable | 1.23 |  |
| Rate of change in CL with respect to time (half-life), h | t1/2z | 23.1 | h |
| effect_of_asian_other_race_on_f | effect_of_asian_other_race_on_f | 0.737 |  |
| effect_of_female_sex_on_f | effect_of_female_sex_on_f | 0.348 |  |
| theta_q42_hepatic | theta_q42_hepatic | 1.36 |  |
| theta_q319_weight | theta_q319_weight | 0.472 |  |
| theta_q61_weight | theta_q61_weight | 0.524 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_abrocitinib/Abrocitinib_Wojciechowski2022_reference/Abrocitinib_Wojciechowski2022_reference_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.393). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's peak concentration (Cmax) (paper 0.00112, model 0.00172); f use library defaults, not estimates from this paper (+2 more).**

Simulated as the paper dosed it, the model's peak concentration (Cmax) differs from the value the paper reports by more than the tolerance. These values affect the simulated profile but are not supported by this paper; they need to be extracted or explicitly justified as conventions. The base model was simulated, not the covariate effects the record defines. A reported unit could not be converted (A1), so that value has no SI equivalent. Extracted — abrocitinib: CL 21.7 L/h, V1 86.3 L, Q 1.13 L/h, V2 8.11 L, R1 73.1 mg/h, A1 122 mg, kabs 3.99 h−1, t1/2z 23.1 h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on `parameters[cl].covariate_forms`: this record has ['linear_fractional', 'linear_fractional'], the second reading ['linear_fractional']; it also differs on 16 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| CL, L/h | `Q22` · CL | 21.7 | L/h | 6.028e-06 | m3/s | l/h | exact (1) | Tab2:row4:col1, Tab2:row4:col3 |
| Vc, L | `Q63` · V1 | 86.3 | L | 0.0863 | m3 | l | exact (1) | Tab2:row5:col1, Tab2:row5:col3 |
| Q, L/h | `Q30` · Q | 1.13 | L/h | 3.139e-07 | m3/s | l/h | exact (1) | Tab2:row6:col1, Tab2:row6:col3 |
| Vp, L | `Q64` · V2 | 8.11 | L | 0.00811 | m3 | l | exact (1) | Tab2:row7:col1, Tab2:row7:col3 |
| k0, mg/h | `Q307` · R1 | 73.1 | mg/h | 2.031e-08 | kg/s | mg/h | exact (1) | Tab2:row8:col1, Tab2:row8:col3 |
| AK1, mg | `Q415` · A1 | 122 | mg |  |  | mg | llm (0.6) | Tab2:row9:col1, Tab2:row9:col3 |
| ka, h−1 | `Q49` · kabs | 3.99 | h−1 | 0.001108 | 1/s | 1/h | exact (1) | Tab2:row10:col1, Tab2:row10:col3 |
| Effect of suspension on Ak1 | `Q900` · equation variable | 1.23 |  | 1.23 |  |  | llm (0.6) | Tab2:row24:col1, Tab2:row24:col3 |
| Rate of change in CL with respect to time (half-life), h | `Q57` · t1/2z | 23.1 | h | 8.316e+04 | s | h | llm_corrected (0.6) | Tab2:row28:col1, Tab2:row28:col3 |
| effect_of_asian_other_race_on_f | `Q900` · effect_of_asian_other_race_on_f | 0.737 |  |  |  |  |  | Tab2:row30:col1, Tab2:row30:col3 |
| effect_of_female_sex_on_f | `Q900` · effect_of_female_sex_on_f | 0.348 |  |  |  |  |  | Tab2:row37:col1, Tab2:row37:col3 |
| theta_q42_hepatic | `Q900` · theta_q42_hepatic | 1.36 |  |  |  |  |  | Tab2:row32:col1, Tab2:row32:col3 |
| theta_q319_weight | `Q900` · theta_q319_weight | 0.472 |  |  |  |  |  | Tab2:row33:col1, Tab2:row33:col3 |
| theta_q61_weight | `Q900` · theta_q61_weight | 0.524 |  |  |  |  |  | Tab2:row34:col1, Tab2:row34:col3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['F', 'Tlag']

**Interpretation flags:**
- table section iiv: 'ωCL, % CV' routed out of structural estimates ('Interindividual variability')
- table section iiv: 'ωVc, % CV' routed out of structural estimates ('Interindividual variability')
- table section covariance: 'ρCL-Vc' routed out of structural estimates ('Correlation')
- dropped unlinked row (NIL): 'Objective function value' — extend the ontology if this is a real PK parameter (source ['Tab2:row1:col1'])
- dropped unlinked row (NIL): 'Condition numbera' — extend the ontology if this is a real PK parameter (source ['Tab2:row2:col1'])
- dropped unlinked row (NIL): 'Effect of tablet formulations on ALAG1' — extend the ontology if this is a real PK parameter (source ['Tab2:row15:col1', 'Tab2:row15:col3'])
- dropped unlinked row (NIL): 'Effect of rifampin on CL' — extend the ontology if this is a real PK parameter (source ['Tab2:row16:col1', 'Tab2:row16:col3'])
- dropped unlinked row (NIL): 'Effect of fluconazole or fluvoxamine on F' — extend the ontology if this is a real PK parameter (source ['Tab2:row20:col1', 'Tab2:row20:col3'])
- dropped unlinked row (NIL): 'Effect of multiple dosing on F' — extend the ontology if this is a real PK parameter (source ['Tab2:row26:col1', 'Tab2:row26:col3'])
- covariate level 'Effect of Asian/other race on F' → Q900:effect_of_asian_other_race_on_f = 0.737 (linear_fractional on Q22)
- dropped unlinked row (NIL): 'Combined effect of psoriasis and AD on F' — extend the ontology if this is a real PK parameter (source ['Tab2:row31:col1', 'Tab2:row31:col3'])
- covariate level 'Effect of female sex on F' → Q900:effect_of_female_sex_on_f = 0.348 (linear_fractional on Q22)
- dropped unlinked row (NIL): 'εres' — extend the ontology if this is a real PK parameter (source ['Tab2:row44:col1', 'Tab2:row44:col3'])
- covariate effect for Q42 has no base parameter row (kept as unattached equation-variable)
- covariate effect for Q319 has no base parameter row (kept as unattached equation-variable)
- covariate effect for Q61 has no base parameter row (kept as unattached equation-variable)
- apparent-by-design (ADVISORY, codes unchanged): extravascular dosing with no identifiable F, so these reported disposition parameters are likely apparent unless the model puts first-pass in its structure — Q22 (CL, L/h); Q63 (Vc, L); Q30 (Q, L/h); Q64 (Vp, L)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=abrocitinib
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- unparsed cell Tab2:row4:col2 = '20.2, 23.8'
- unparsed cell Tab2:row4:col4 = '17.9, 27.1'
- unparsed cell Tab2:row5:col2 = '81.1, 94.5'
- unparsed cell Tab2:row5:col4 = '73.7, 102'
- unparsed cell Tab2:row6:col2 = '0.994, 1.33'
- unparsed cell Tab2:row6:col4 = '0.718, 1.67'
- unparsed cell Tab2:row7:col2 = '7.6, 8.9'
- unparsed cell Tab2:row7:col4 = '5.41, 11.5'
- unparsed cell Tab2:row8:col2 = '71.2, 79.4'
- unparsed cell Tab2:row8:col4 = '55.1, 93.9'
- unparsed cell Tab2:row9:col2 = '109, 133'
- unparsed cell Tab2:row9:col4 = '102, 146'
- unparsed cell Tab2:row10:col2 = '3.48, 4.54'
- unparsed cell Tab2:row10:col4 = '3.02, 5.41'
- unparsed cell Tab2:row11:col2 = '0.429, 0.445'
- unparsed cell Tab2:row11:col4 = '0.406, 0.46'
- unparsed cell Tab2:row12:col2 = '0.48, 0.538'
- unparsed cell Tab2:row12:col4 = '0.416, 0.599'
- unparsed cell Tab2:row13:col2 = '0.434, 0.556'
- unparsed cell Tab2:row13:col4 = '0.382, 0.636'
- unparsed cell Tab2:row14:col2 = '1.05, 1.27'
- unparsed cell Tab2:row14:col4 = '0.921, 1.54'
- unparsed cell Tab2:row15:col2 = '0.167, 0.199'
- unparsed cell Tab2:row15:col4 = '0.141, 0.212'
- unparsed cell Tab2:row16:col2 = '0.169, 0.359'
- unparsed cell Tab2:row16:col4 = '− 0.0167, 1.19'
- unparsed cell Tab2:row20:col2 = '1.01, 1.61'
- unparsed cell Tab2:row20:col4 = '0.795, 2.13'
- unparsed cell Tab2:row24:col2 = '0.858, 1.48'
- unparsed cell Tab2:row24:col4 = '0.773, 2.34'
- unparsed cell Tab2:row26:col2 = '0.131, 0.351'
- unparsed cell Tab2:row26:col4 = '− 0.0216, 0.698'
- unparsed cell Tab2:row28:col2 = '14.5, 28.7'
- unparsed cell Tab2:row28:col4 = '8.31, 1189'
- unparsed cell Tab2:row30:col2 = '0.692, 0.938'
- unparsed cell Tab2:row30:col4 = '0.337, 1.92'
- unparsed cell Tab2:row31:col2 = '0.256, 0.722'
- unparsed cell Tab2:row31:col4 = '0.0678, 0.852'
- unparsed cell Tab2:row32:col2 = '0.783, 1.82'
- unparsed cell Tab2:row32:col4 = '0.489, 2.3'
- unparsed cell Tab2:row33:col2 = '0.278, 0.628'
- unparsed cell Tab2:row33:col4 = '0.238, 0.702'
- unparsed cell Tab2:row34:col2 = '0.379, 0.661'
- unparsed cell Tab2:row34:col4 = '0.341, 0.705'
- unparsed cell Tab2:row37:col2 = '0.24, 0.466'
- unparsed cell Tab2:row37:col4 = '0.103, 0.666'
- unparsed cell Tab2:row39:col2 = '51.8, 63.6'
- unparsed cell Tab2:row39:col4 = '54, 63.2'
- unparsed cell Tab2:row40:col2 = '34.8, 48'
- unparsed cell Tab2:row40:col4 = '37.4, 46.3'
- unparsed cell Tab2:row42:col2 = '0.22, 0.432'
- unparsed cell Tab2:row42:col4 = '0.211, 0.454'
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8-27b`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.393 (11/28 fields) | 17 |

<details><summary>17 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[cl].covariate_forms` | ['linear_fractional', 'linear_fractional'] | ['linear_fractional'] | mismatch |
| `gpt-oss-120b` | `parameters[combined_effect_of_mild_and_moderate_hepatic_impairment_on_f]` | 1.36 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[effect of fluconazole or fluvoxamine on f].covariate_forms` | [] | ['linear_fractional', 'linear_fractional', 'linear_fractional'] | mismatch |
| `gpt-oss-120b` | `parameters[effect of fluconazole or fluvoxamine on f].parameter_id` | Q40 | Q87 | mismatch |
| `gpt-oss-120b` | `parameters[effect of tablet formulations on alag1]` |  | 0.184 | only_one_extracted |
| `gpt-oss-120b` | `parameters[effect_of_female_sex_on_f]` | 0.348 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[f]` |  |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[rate of change in cl with respect to time (half-life)]` |  | 23.1 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_cl_weight]` |  | 0.472 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_frel_hepatic]` |  | 1.36 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_frel_race]` |  | 0.737 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_frel_sex]` |  | 0.348 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q1_weight]` | 0.472 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q43_race]` | 0.737 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q61_weight]` | 0.524 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_v1_weight]` |  | 0.524 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vc].covariate_forms` | [] | ['linear_fractional'] | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | ratio | tol | source |
|---|---|---|---|---|---|---|
| C0_has_structural_params | pass |  | 8 |  |  |  |
| C0b_disposition_core | pass |  |  |  |  |  |
| C0c_disposition_complete | pass |  |  |  |  |  |
| C2_base_Q22 | fail | 21.7 | 0.453 | 0.0209 | 0.05 | footnote reference category |
| C2_base_Q30 | fail | 1.13 | 0.453 | 0.4009 | 0.05 | footnote reference category |
| C2_base_Q63 | fail | 86.3 | 0.52 | 0.006 | 0.05 | footnote reference category |
| C2_base_Q64 | fail | 8.11 | 0.52 | 0.0641 | 0.05 | footnote reference category |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  |  |  | ['Tab2:row4:col1', 'Tab2:row4:col3'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  |  |  | ['Tab2:row6:col1', 'Tab2:row6:col3'] |
| C5_dimension_Q307 | pass | [mass] / [time] |  |  |  | ['Tab2:row8:col1', 'Tab2:row8:col3'] |
| C5_dimension_Q49 | pass | 1 / [time] |  |  |  | ['Tab2:row10:col1', 'Tab2:row10:col3'] |
| C5_dimension_Q57 | pass | [time] |  |  |  | ['Tab2:row28:col1', 'Tab2:row28:col3'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  |  |  | ['Tab2:row5:col1', 'Tab2:row5:col3'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  |  |  | ['Tab2:row7:col1', 'Tab2:row7:col3'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 21.7 |  |  | ['Tab2:row4:col1', 'Tab2:row4:col3'] |
| C8_topology | pass |  |  |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 21.7 L/h |  |  | ['Tab2:row4:col1', 'Tab2:row4:col3'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 86.3 L |  |  | ['Tab2:row5:col1', 'Tab2:row5:col3'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 8.11 L |  |  | ['Tab2:row7:col1', 'Tab2:row7:col3'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T3_output_variable |  | pass | C_central (measured=abrocitinib) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 5 scholar param(s) emitted or defaulted | 5 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 2C → PK_2C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | fail |  | defaulted_parameters: not acceptable |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | skipped |  |  |  | no second reading of this record |
| T1_cmax | reference | fail | 0.001123 | 0.001719 | 1.53 | reported 1123.0 ng/mL→SI vs simulated kg/m3 |
| T1_t_half_terminal | reference | skipped | 21.6 | 5.307 |  | unresolved time unit '14.5, 28.7' |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_abrocitinib/Abrocitinib_Wojciechowski2022_reference/Abrocitinib_Wojciechowski2022_reference_modelica.zip" download>Abrocitinib_Wojciechowski2022_reference_modelica.zip</a> <span class="pk-size">(5.1 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_abrocitinib/Abrocitinib_Wojciechowski2022_reference/Abrocitinib_Wojciechowski2022_reference_fmi.zip" download>Abrocitinib_Wojciechowski2022_reference_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_abrocitinib/Abrocitinib_Wojciechowski2022_reference/Abrocitinib_Wojciechowski2022_reference_matlab.zip" download>Abrocitinib_Wojciechowski2022_reference_matlab.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_abrocitinib/Abrocitinib_Wojciechowski2022_reference/Abrocitinib_Wojciechowski2022_reference_matlab_simbio.zip" download>Abrocitinib_Wojciechowski2022_reference_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_abrocitinib/Abrocitinib_Wojciechowski2022_reference/Abrocitinib_Wojciechowski2022_reference_sbml.zip" download>Abrocitinib_Wojciechowski2022_reference_sbml.zip</a> <span class="pk-size">(2.9 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_abrocitinib/Abrocitinib_Wojciechowski2022_reference/Abrocitinib_Wojciechowski2022_reference_cellml.zip" download>Abrocitinib_Wojciechowski2022_reference_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_abrocitinib/Abrocitinib_Wojciechowski2022_reference/Abrocitinib_Wojciechowski2022_reference_nlmixr2.zip" download>Abrocitinib_Wojciechowski2022_reference_nlmixr2.zip</a> <span class="pk-size">(2.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.3234 | kg/mol |
| input | dosing | `F` | 0.9 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.0002 | kg |
| input | model | `Cl` | 6.028e-06 | m3/s |
| input | model | `VdPerKg` | 0.001233 | m3/kg |
| input | model | `VdpPerKg` | 0.0001159 | m3/kg |
| input | model | `k12` | 3.139e-07 | m3/s |
| input | model | `k21` | 3.139e-07 | m3/s |
| input | model | `ka` | 0.001108 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Wojciechowski J, Malhotra BK, Wang X, Fostvedt L, Valdez H, Nicholas T. Population Pharmacokinetics of Abrocitinib in Healthy Individuals and Patients with Psoriasis or Atopic Dermatitis. Clinical pharmacokinetics 61(5):709–723 (2022). [doi:10.1007/s40262-021-01104-z](https://doi.org/10.1007/s40262-021-01104-z)

**This record:** Pharmacolibrary, model `Abrocitinib_Wojciechowski2022_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_abrocitinib/Abrocitinib_Wojciechowski2022_reference>

```bibtex
@misc{pharmacolibrary_AbrocitinibWojciechowski2022reference,
  title  = {{Pharmacolibrary model Abrocitinib_Wojciechowski2022_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_abrocitinib/Abrocitinib_Wojciechowski2022_reference},
  note   = {Parameters from doi:10.1007/s40262-021-01104-z},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 200 mg, single dose, first-order absorption (ka 3.99 /h, F 0.9). Dose in the paper: 200 mg.

<dbs-fmusim paramsurl="drugs/drug_abrocitinib/Abrocitinib_Wojciechowski2022_reference/Abrocitinib_Wojciechowski2022_reference_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/drug_abrocitinib/Abrocitinib_Wojciechowski2022_reference/Abrocitinib_Wojciechowski2022_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `Abrocitinib_Wojciechowski2022_reference_params.json` · controls `Abrocitinib_Wojciechowski2022_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Babrocitinib%5D%20Abrocitinib_Wojciechowski2022_reference&amp;body=Drug%3A%20abrocitinib%0ARecord%3A%20Abrocitinib_Wojciechowski2022_reference%0APaper%3A%20Wojciechowski_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_abrocitinib%2FAbrocitinib_Wojciechowski2022_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 07:43 UTC</sub>
