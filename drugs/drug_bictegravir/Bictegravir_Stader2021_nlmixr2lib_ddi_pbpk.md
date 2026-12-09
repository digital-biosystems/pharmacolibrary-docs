<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J05A&quot;,&quot;href&quot;:&quot;atc/J05A.md&quot;},{&quot;label&quot;:&quot;Bictegravir&quot;,&quot;href&quot;:&quot;drugs/drug_bictegravir/&quot;},{&quot;label&quot;:&quot;Stader_2021 \u00b7 nlmixr2lib_ddi_pbpk&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Bictegravir_Ekobena2025_nlmixr2lib&quot;,&quot;label&quot;:&quot;Ekobena_2025_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_bictegravir/Bictegravir_Ekobena2025_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Bictegravir_Ekobena2025_reference&quot;,&quot;label&quot;:&quot;Ekobena_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_bictegravir/Bictegravir_Ekobena2025_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Bictegravir_Sun2026_reference&quot;,&quot;label&quot;:&quot;Sun_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_bictegravir/Bictegravir_Sun2026_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Bictegravir_Liu2026_reference&quot;,&quot;label&quot;:&quot;Liu_2026_PAGE_4_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_bictegravir/Bictegravir_Liu2026_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Vegas_2025_HIV_RNA&quot;,&quot;label&quot;:&quot;Vegas_2025 \u00b7 HIV-RNA&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_bictegravir/pd_Vegas_2025_HIV_RNA.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Bictegravir — `Bictegravir_Stader2021_nlmixr2lib_ddi_pbpk`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="Bictegravir" model-id="Bictegravir_Stader2021_nlmixr2lib_ddi_pbpk" status="needs_review" stale="false" population="" measured-compound="bictegravir" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
Stader F, Battegay M, Marzolini C. Physiologically-Based Pharmacokinetic Modeling to Support the Clinical Management of Drug-Drug Interactions With Bictegravir. Clinical pharmacology and therapeutics 110(5):1231–1239 (2021).
  ·  DOI: [10.1002/cpt.2221](https://doi.org/10.1002/cpt.2221)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Stader_2021_bictegravir_ddi_pbpk`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Stader_2021_bictegravir_ddi_pbpk.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at AGE = 0.00034, HT = 5.58, SEXF = 1.22, WT = 0.56, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Healthy virtual adults; clinical DDI data from healthy volunteers · condition Healthy virtual adults; clinical DDI data from healthy volunteers · n = 100.

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 176 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Stader_2021_bictegravir_ddi_pbpk` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed |
|---|---|---|---|---|
| `bp` | 0.64 |  | as estimated | yes |
| `bp_perpetrator` | 1.23 |  | as estimated | yes |
| `bp_perpetrator2` | 0.9 |  | as estimated | yes |
| `clbile` | 0 | L/h | as estimated | yes |
| `clbile_perpetrator` | 0 | L/h | as estimated | yes |
| `clbile_perpetrator2` | 0 | L/h | as estimated | yes |
| `clint_cyp1a2` | 0 | uL/min/pmol | as estimated | yes |
| `clint_cyp1a2_perpetrator` | 0 | uL/min/pmol | as estimated | yes |
| `clint_cyp1a2_perpetrator2` | 0 | uL/min/pmol | as estimated | yes |
| `clint_cyp2a6` | 0 | uL/min/pmol | as estimated | yes |
| `clint_cyp2a6_perpetrator` | 0 | uL/min/pmol | as estimated | yes |
| `clint_cyp2a6_perpetrator2` | 0 | uL/min/pmol | as estimated | yes |
| `clint_cyp2b6` | 0 | uL/min/pmol | as estimated | yes |
| `clint_cyp2b6_perpetrator` | 0 | uL/min/pmol | as estimated | yes |
| `clint_cyp2b6_perpetrator2` | 0 | uL/min/pmol | as estimated | yes |
| `clint_cyp2c19` | 0 | uL/min/pmol | as estimated | yes |
| `clint_cyp2c19_perpetrator` | 0 | uL/min/pmol | as estimated | yes |
| `clint_cyp2c19_perpetrator2` | 0 | uL/min/pmol | as estimated | yes |
| `clint_cyp2c8` | 0 | uL/min/pmol | as estimated | yes |
| `clint_cyp2c8_perpetrator` | 0 | uL/min/pmol | as estimated | yes |
| `clint_cyp2c8_perpetrator2` | 0 | uL/min/pmol | as estimated | yes |
| `clint_cyp2d6` | 0 | uL/min/pmol | as estimated | yes |
| `clint_cyp2d6_perpetrator` | 0 | uL/min/pmol | as estimated | yes |
| `clint_cyp2d6_perpetrator2` | 0 | uL/min/pmol | as estimated | yes |
| `clint_cyp2j2` | 0 | uL/min/pmol | as estimated | yes |
| `clint_cyp2j2_perpetrator` | 0 | uL/min/pmol | as estimated | yes |
| `clint_cyp2j2_perpetrator2` | 0 | uL/min/pmol | as estimated | yes |
| `clint_cyp3a4` | 0.114 | uL/min/pmol | as estimated | yes |
| `clint_cyp3a4_perpetrator` | 0 | uL/min/pmol | as estimated | yes |
| `clint_cyp3a4_perpetrator2` | 0.0036 | uL/min/pmol | as estimated | yes |
| `clint_hep` | 3.993 | uL/min/mg | as estimated | yes |
| `clint_hep_perpetrator` | 0.346 | uL/min/mg | as estimated | yes |
| `clint_hep_perpetrator2` | 6.55 | uL/min/mg | as estimated | yes |
| `clint_ugt1a1` | 0.292 | uL/min/pmol | as estimated | yes |
| `clint_ugt1a1_perpetrator` | 0 | uL/min/pmol | as estimated | yes |
| `clint_ugt1a1_perpetrator2` | 0 | uL/min/pmol | as estimated | yes |
| `clrenal` | 0.0043 | L/h | as estimated | yes |
| `clrenal_perpetrator` | 0.096 | L/h | as estimated | yes |
| `clrenal_perpetrator2` | 1.2 | L/h | as estimated | yes |
| `ddi_on` | 1 |  | as estimated | yes |
| `dtype` | 3 |  | as estimated | yes |
| `dtype_perpetrator` | 1 |  | as estimated | yes |
| `dtype_perpetrator2` | 6 |  | as estimated | yes |
| `fabscolon` | 1 |  | as estimated | yes |
| `fabscolon_perpetrator` | 1 |  | as estimated | yes |
| `fabscolon_perpetrator2` | 1 |  | as estimated | yes |
| `fgp` | 1 |  | as estimated | yes |
| `fgp_perpetrator` | 1 |  | as estimated | yes |
| `fgp_perpetrator2` | 1 |  | as estimated | yes |
| `fin_all` | 1 |  | as estimated | yes |
| `fin_all_perpetrator` | 1 |  | as estimated | yes |
| `fin_all_perpetrator2` | 1 |  | as estimated | yes |
| `fu` | 0.0025 |  | as estimated | yes |
| `fu_perpetrator` | 0.42 |  | as estimated | yes |
| `fu_perpetrator2` | 0.15 |  | as estimated | yes |
| `fupref_perpetrator` | 1 |  | as estimated | yes |
| `fupref_perpetrator2` | 0 |  | as estimated | yes |
| `ic50_cyp2b6` | 1 | uM | as estimated | yes |
| `ic50_cyp2b6_perpetrator` | 1 | uM | as estimated | yes |
| `ic50_cyp2b6_perpetrator2` | 1 | uM | as estimated | yes |
| `ic50_cyp3a4` | 1 | uM | as estimated | yes |
| `ic50_cyp3a4_perpetrator` | 1 | uM | as estimated | yes |
| `ic50_cyp3a4_perpetrator2` | 0.32 | uM | as estimated | yes |
| `ic50_ugt1a1` | 1 | uM | as estimated | yes |
| `ic50_ugt1a1_perpetrator` | 1 | uM | as estimated | yes |
| `ic50_ugt1a1_perpetrator2` | 0.32 | uM | as estimated | yes |
| `indmax_cyp2b6` | 0 |  | as estimated | yes |
| `indmax_cyp2b6_perpetrator` | 0 |  | as estimated | yes |
| `indmax_cyp2b6_perpetrator2` | 0 |  | as estimated | yes |
| `indmax_cyp3a4` | 0 |  | as estimated | yes |
| `indmax_cyp3a4_perpetrator` | 0 |  | as estimated | yes |
| `indmax_cyp3a4_perpetrator2` | 16.68 |  | as estimated | yes |
| `indmax_ugt1a1` | 0 |  | as estimated | yes |
| `indmax_ugt1a1_perpetrator` | 0 |  | as estimated | yes |
| `indmax_ugt1a1_perpetrator2` | 1.668 |  | as estimated | yes |
| `jin_adipose` | 1 |  | as estimated | yes |
| `jin_adipose_perpetrator` | 1 |  | as estimated | yes |
| `jin_adipose_perpetrator2` | 1 |  | as estimated | yes |
| `jin_all` | 0.7 |  | as estimated | yes |
| `jin_all_perpetrator` | 1 |  | as estimated | yes |
| `jin_all_perpetrator2` | 0.05 |  | as estimated | yes |
| `jin_liver` | 2 |  | as estimated | yes |
| `jin_liver_perpetrator` | 1 |  | as estimated | yes |
| `jin_liver_perpetrator2` | 10 |  | as estimated | yes |
| `jin_muscle` | 1 |  | as estimated | yes |
| `jin_muscle_perpetrator` | 1 |  | as estimated | yes |
| `jin_muscle_perpetrator2` | 1 |  | as estimated | yes |
| `kapp_cyp2j2` | 1 | uM | as estimated | yes |
| `kapp_cyp2j2_perpetrator` | 1 | uM | as estimated | yes |
| `kapp_cyp2j2_perpetrator2` | 1 | uM | as estimated | yes |
| `kapp_cyp3a4` | 1 | uM | as estimated | yes |
| `kapp_cyp3a4_perpetrator` | 0.015 | uM | as estimated | yes |
| `kapp_cyp3a4_perpetrator2` | 1 | uM | as estimated | yes |
| `ki_cyp1a2` | 0 | uM | as estimated | yes |
| `ki_cyp1a2_perpetrator` | 0 | uM | as estimated | yes |
| `ki_cyp1a2_perpetrator2` | 0 | uM | as estimated | yes |
| `ki_cyp2c19` | 0 | uM | as estimated | yes |
| `ki_cyp2c19_perpetrator` | 5.1 | uM | as estimated | yes |
| `ki_cyp2c19_perpetrator2` | 0 | uM | as estimated | yes |
| `ki_cyp2c8` | 0 | uM | as estimated | yes |
| `ki_cyp2c8_perpetrator` | 0 | uM | as estimated | yes |
| `ki_cyp2c8_perpetrator2` | 0 | uM | as estimated | yes |
| `ki_cyp2d6` | 0 | uM | as estimated | yes |
| `ki_cyp2d6_perpetrator` | 0 | uM | as estimated | yes |
| `ki_cyp2d6_perpetrator2` | 0 | uM | as estimated | yes |
| `ki_cyp3a4` | 0 | uM | as estimated | yes |
| `ki_cyp3a4_perpetrator` | 0.66 | uM | as estimated | yes |
| `ki_cyp3a4_perpetrator2` | 10.5 | uM | as estimated | yes |
| `ki_ugt1a1` | 0 | uM | as estimated | yes |
| `ki_ugt1a1_perpetrator` | 0 | uM | as estimated | yes |
| `ki_ugt1a1_perpetrator2` | 0 | uM | as estimated | yes |
| `kinact_cyp2j2` | 0 | 1/h | as estimated | yes |
| `kinact_cyp2j2_perpetrator` | 0 | 1/h | as estimated | yes |
| `kinact_cyp2j2_perpetrator2` | 0 | 1/h | as estimated | yes |
| `kinact_cyp3a4` | 0 | 1/h | as estimated | yes |
| `kinact_cyp3a4_perpetrator` | 9.33 | 1/h | as estimated | yes |
| `kinact_cyp3a4_perpetrator2` | 0 | 1/h | as estimated | yes |
| `km1_cyp2c19` | 1 | uM | as estimated | yes |
| `km1_cyp2c19_perpetrator` | 3.5 | uM | as estimated | yes |
| `km1_cyp2c19_perpetrator2` | 1 | uM | as estimated | yes |
| `km1_cyp2d6` | 1 | uM | as estimated | yes |
| `km1_cyp2d6_perpetrator` | 1 | uM | as estimated | yes |
| `km1_cyp2d6_perpetrator2` | 1 | uM | as estimated | yes |
| `km1_cyp3a4` | 1 | uM | as estimated | yes |
| `km1_cyp3a4_perpetrator` | 15 | uM | as estimated | yes |
| `km1_cyp3a4_perpetrator2` | 1 | uM | as estimated | yes |
| `km2_cyp3a4` | 1 | uM | as estimated | yes |
| `km2_cyp3a4_perpetrator` | 1 | uM | as estimated | yes |
| `km2_cyp3a4_perpetrator2` | 1 | uM | as estimated | yes |
| `km_ugt1a4` | 1 | uM | as estimated | yes |
| `km_ugt1a4_perpetrator` | 1 | uM | as estimated | yes |
| `km_ugt1a4_perpetrator2` | 1 | uM | as estimated | yes |
| `kperup` | 0 | 1/h | as estimated | yes |
| `kperup_perpetrator` | 0 | 1/h | as estimated | yes |
| `kperup_perpetrator2` | 3 | 1/h | as estimated | yes |
| `kpscalar` | 1 |  | as estimated | yes |
| `kpscalar_perpetrator` | 2.75 |  | as estimated | yes |
| `kpscalar_perpetrator2` | 0.22 |  | as estimated | yes |
| `lagtime` | 0 | h | as estimated | yes |
| `lagtime_perpetrator` | 0 | h | as estimated | yes |
| `lagtime_perpetrator2` | 0 | h | as estimated | yes |
| `logp` | 1.28 |  | as estimated | yes |
| `logp_perpetrator` | 1.8 |  | as estimated | yes |
| `logp_perpetrator2` | 3.28 |  | as estimated | yes |
| `mw` | 449.4 | g/mol | as estimated | yes |
| `mw_perpetrator` | 349.3 | g/mol | as estimated | yes |
| `mw_perpetrator2` | 823 | g/mol | as estimated | yes |
| `on_perpetrator` | 1 |  | as estimated | yes |
| `on_perpetrator2` | 1 |  | as estimated | yes |
| `papp` | 24.6 | 1e-6 cm/s | as estimated | yes |
| `papp_perpetrator` | 28.1 | 1e-6 cm/s | as estimated | yes |
| `papp_perpetrator2` | 1.472 | 1e-6 cm/s | as estimated | yes |
| `pb_aag` | 0 |  | as estimated | yes |
| `pb_aag_perpetrator` | 0 |  | as estimated | yes |
| `pb_aag_perpetrator2` | 0 |  | as estimated | yes |
| `pka1` | 9.81 |  | as estimated | yes |
| `pka1_perpetrator` | 1.76 |  | as estimated | yes |
| `pka1_perpetrator2` | 1.7 |  | as estimated | yes |
| `pka2` | 0 |  | as estimated | yes |
| `pka2_perpetrator` | 0 |  | as estimated | yes |
| `pka2_perpetrator2` | 7.9 |  | as estimated | yes |
| `vmax1_cyp2c19` | 0 | pmol/min/pmol | as estimated | yes |
| `vmax1_cyp2c19_perpetrator` | 4.19 | pmol/min/pmol | as estimated | yes |
| `vmax1_cyp2c19_perpetrator2` | 0 | pmol/min/pmol | as estimated | yes |
| `vmax1_cyp2d6` | 0 | pmol/min/pmol | as estimated | yes |
| `vmax1_cyp2d6_perpetrator` | 0 | pmol/min/pmol | as estimated | yes |
| `vmax1_cyp2d6_perpetrator2` | 0 | pmol/min/pmol | as estimated | yes |
| `vmax1_cyp3a4` | 0 | pmol/min/pmol | as estimated | yes |
| `vmax1_cyp3a4_perpetrator` | 1212 | pmol/min/pmol | as estimated | yes |
| `vmax1_cyp3a4_perpetrator2` | 0 | pmol/min/pmol | as estimated | yes |
| `vmax2_cyp3a4` | 0 | pmol/min/pmol | as estimated | yes |
| `vmax2_cyp3a4_perpetrator` | 0 | pmol/min/pmol | as estimated | yes |
| `vmax2_cyp3a4_perpetrator2` | 0 | pmol/min/pmol | as estimated | yes |
| `vmax_ugt1a4` | 0 | pmol/min/pmol | as estimated | yes |
| `vmax_ugt1a4_perpetrator` | 0 | pmol/min/pmol | as estimated | yes |
| `vmax_ugt1a4_perpetrator2` | 0 | pmol/min/pmol | as estimated | yes |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states lung_vas, lung_ew, lung_iw, adipose_vas, adipose_ew, adipose_iw, bone_vas, bone_ew …), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no central compartment), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Stader_2021_bictegravir_ddi_pbpk (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

## Validation

**Import checks (closed-form rules on the imported values):**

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbictegravir%5D%20Bictegravir_Stader2021_nlmixr2lib_ddi_pbpk&amp;body=Drug%3A%20bictegravir%0ARecord%3A%20Bictegravir_Stader2021_nlmixr2lib_ddi_pbpk%0APaper%3A%20Stader_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_bictegravir%2FBictegravir_Stader2021_nlmixr2lib_ddi_pbpk%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
