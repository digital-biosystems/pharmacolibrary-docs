<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;H05A&quot;,&quot;href&quot;:&quot;atc/H05A.md&quot;},{&quot;label&quot;:&quot;parathyroid hormone&quot;,&quot;href&quot;:&quot;drugs/drug_parathyroid_hormone/&quot;},{&quot;label&quot;:&quot;Stodtmann_2021 \u00b7 nlmixr2lib_elagolix&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# parathyroid hormone — `ParathyroidHormone_Stodtmann2021_nlmixr2lib_elagolix`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="parathyroid hormone" model-id="ParathyroidHormone_Stodtmann2021_nlmixr2lib_elagolix" status="needs_review" stale="false" population="" measured-compound="parathyroid hormone" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
not matched (stem Stodtmann_2021)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Stodtmann_2021_elagolix`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/therapeuticArea/Stodtmann_2021_elagolix.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at DOSE_ELAGOLIX_MGD = None, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Premenopausal women: healthy volunteers (phase 1), women with heavy menstrual bleeding associated with uterine fibroids (phase 2b) and women with moderate to severe endometriosis-associated pain (phase 3 EM-I, EM-II and their extensions EM-III, EM-IV). · condition Premenopausal women: healthy volunteers (phase 1), women with heavy menstrual bleeding associated with uterine fibroids (phase 2b) and women with moderate to severe endometriosis-associated pain (phase 3 EM-I, EM-II and their extensions EM-III, EM-IV)..

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 152 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Stodtmann_2021_elagolix` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed |
|---|---|---|---|---|
| `AOHinitFactor` | 10 |  | as estimated | yes |
| `AlphOHgam` | 0.1112 |  | as estimated | yes |
| `BCL2init` | 100 |  | as estimated | yes |
| `BMDlsInit` | 1 |  | as estimated | yes |
| `BoneCaExchInit` | 100 | mmol | as estimated | yes |
| `BoneCaNonExchInit` | 2.49e+04 | mmol | as estimated | yes |
| `CREBinit` | 10 |  | as estimated | yes |
| `CaDay` | 88 | mmol/day | as estimated | yes |
| `CaFiltFu` | 0.6 |  | as estimated | yes |
| `CaFiltPTHdep` | 0.5 |  | as estimated | yes |
| `CaInit` | 32.9 | mmol | as estimated | yes |
| `CaPOgam` | 1 |  | as estimated | yes |
| `CaPratio` | 0.464 |  | as estimated | yes |
| `CtriolInit` | 1260 | pmol | as estimated | yes |
| `CtriolMax` | 4.103 |  | as estimated | yes |
| `CtriolMin` | 0.9 |  | as estimated | yes |
| `CtriolPTgam` | 12.5 |  | as estimated | yes |
| `CtriolSetPt` | 90 | pmol/L | as estimated | yes |
| `Da` | 0.02917 | 1/h | as estimated | yes |
| `E0Meff` | 0.3883 |  | as estimated | yes |
| `E0RANKL` | 3.803 |  | as estimated | yes |
| `E0RUNX2kbEffFACT` | 1.01 |  | as estimated | yes |
| `E0crebKin` | 0.5 |  | as estimated | yes |
| `E0rx2Kout` | 0.125 | 1/h | as estimated | yes |
| `E2frac50` | 0.15 |  | as estimated | yes |
| `E2gam` | 2.1 |  | as estimated | yes |
| `E2ref` | 100 | pg/mL | as estimated | yes |
| `E2scalePicB1` | 1.2e-05 |  | as estimated | yes |
| `ECCPhosInit` | 16.8 | mmol | as estimated | yes |
| `EmaxL` | 0.4698 |  | as estimated | yes |
| `EmaxLpth` | 1.307 |  | as estimated | yes |
| `EmaxMeffOC` | 3.157 |  | as estimated | yes |
| `EmaxPTHRX2x` | 5 | 1/h | as estimated | yes |
| `EmaxPTHcreb` | 3.397 |  | as estimated | yes |
| `EmaxPicOB` | 0.2516 |  | as estimated | yes |
| `EmaxPicOC` | 1.975 |  | as estimated | yes |
| `EmaxPicROB` | 3.974 |  | as estimated | yes |
| `FracJ14` | 0.1078 |  | as estimated | yes |
| `FracJ15` | 0.1144 |  | as estimated | yes |
| `FracOBfast` | 0.7976 |  | as estimated | yes |
| `FracPhosAbs` | 0.7 |  | as estimated | yes |
| `FracPic0kb` | 0.764 |  | as estimated | yes |
| `FracPicOB` | 0.0002448 |  | as estimated | yes |
| `FracPicOC` | 0.8782 |  | as estimated | yes |
| `FracPicROB` | 0.8838 |  | as estimated | yes |
| `Frackb` | 0.3132 |  | as estimated | yes |
| `GutCaAbsInit` | 0.5 |  | as estimated | yes |
| `GutCaInit` | 1.585 | mmol | as estimated | yes |
| `HApInit` | 1 |  | as estimated | yes |
| `HApMRT` | 3.606 | h | as estimated | yes |
| `IntraPOInit` | 3226 | mmol | as estimated | yes |
| `J14OCgam` | 1.697 |  | as estimated | yes |
| `J14OCmax` | 0.5435 | 1/h | as estimated | yes |
| `LsurvOCgam` | 3.09 |  | as estimated | yes |
| `MOCratioGam` | 0.6038 |  | as estimated | yes |
| `MultPicOBkb` | 3.118 |  | as estimated | yes |
| `OBtgfGAM` | 0.01113 |  | as estimated | yes |
| `OBtot0` | 0.005013 | pmol/L | as estimated | yes |
| `OCinit` | 0.001154 | pmol/L | as estimated | yes |
| `OCtgfGAM` | 0.5939 |  | as estimated | yes |
| `OPGinit` | 4 | pmol/L | as estimated | yes |
| `OralCa` | 1.002 | mmol/h | as estimated | yes |
| `OralPhos` | 0.4375 | mmol/h | as estimated | yes |
| `OsteoEffectGam` | 0.1738 |  | as estimated | yes |
| `PO4inhPTHgam` | 0 |  | as estimated | yes |
| `PTHinit` | 53.9 | pmol | as estimated | yes |
| `PThyperInit` | 1 |  | as estimated | yes |
| `PTout` | 0.0001604 | 1/h | as estimated | yes |
| `PTpoolInit` | 0.5 |  | as estimated | yes |
| `PhosBase` | 1.2 | mmol/L | as estimated | yes |
| `PhosEff0` | 1.525 |  | as estimated | yes |
| `PhosEff50` | 1.302 | mmol/L | as estimated | yes |
| `PhosEffGam` | 8.252 |  | as estimated | yes |
| `PhosFiltFrac` | 0.88 |  | as estimated | yes |
| `PhosGutInit` | 0.839 | mmol | as estimated | yes |
| `PiLscale` | 10 |  | as estimated | yes |
| `Pic0` | 0.2281 | pmol/L | as estimated | yes |
| `PicOBgam` | 0.1223 |  | as estimated | yes |
| `PicOBgamkb` | 2.924 |  | as estimated | yes |
| `PicOCgam` | 1.017 |  | as estimated | yes |
| `PicROBgam` | 1.81 |  | as estimated | yes |
| `RANKLinit` | 0.4 | pmol/L | as estimated | yes |
| `RANKinit` | 10 | pmol/L | as estimated | yes |
| `ROBinit` | 0.001041 | pmol/L | as estimated | yes |
| `RUNX20` | 10 |  | as estimated | yes |
| `RUNX2offset` | 90 |  | as estimated | yes |
| `RUNX2thresh` | 105 |  | as estimated | yes |
| `RUNkbGAM` | 3.816 |  | as estimated | yes |
| `RUNkbMaxFact` | 0.6381 |  | as estimated | yes |
| `RX2Kout0` | 0.693 | 1/h | as estimated | yes |
| `RX2init` | 10 |  | as estimated | yes |
| `Reabs50` | 1.573 | mmol/L | as estimated | yes |
| `ReabsMaxInt` | 0.15 | mmol/h | as estimated | yes |
| `ReabsMaxSlope` | 0.3 |  | as estimated | yes |
| `SPTHbase` | 385 | pmol/h | as estimated | yes |
| `ScaEffGam` | 0.9 |  | as estimated | yes |
| `T16` | 1.061 |  | as estimated | yes |
| `T28` | 0.9 | 1/h | as estimated | yes |
| `T310` | 0.1059 |  | as estimated | yes |
| `T33` | 0.003 | 1/h | as estimated | yes |
| `T34` | 0.037 | 1/h | as estimated | yes |
| `T35` | 90 | pmol/L | as estimated | yes |
| `T46` | 1.142 | mmol/L | as estimated | yes |
| `T49` | 51.8 | L/h | as estimated | yes |
| `T52` | 0.365 | 1/h | as estimated | yes |
| `T55` | 0.01927 | 1/h | as estimated | yes |
| `T58` | 6249 | pmol/h | as estimated | yes |
| `T59` | 11.74 |  | as estimated | yes |
| `T61` | 96.25 | pmol/h | as estimated | yes |
| `T64` | 0.05 | 1/h | as estimated | yes |
| `T65` | 6.3 | pmol/h | as estimated | yes |
| `T67` | 1.549 | pmol/L | as estimated | yes |
| `T69` | 0.1 | 1/h | as estimated | yes |
| `T7` | 2 |  | as estimated | yes |
| `T70` | 0.01 | 1/h | as estimated | yes |
| `T71` | 0.03 | L/pmol | as estimated | yes |
| `T77` | 0.9094 |  | as estimated | yes |
| `T80` | 4 |  | as estimated | yes |
| `T81` | 0.75 | mmol | as estimated | yes |
| `T87` | 0.0495 | 1/h | as estimated | yes |
| `T9` | 90 | pmol/L | as estimated | yes |
| `TGFBscale` | 1000 |  | as estimated | yes |
| `V1` | 14 | L | as estimated | yes |
| `bcl2Kout` | 0.693 | 1/h | as estimated | yes |
| `crebKout` | 0.002795 | 1/h | as estimated | yes |
| `e2slope` | 1.009 |  | log (shown back-transformed) |  |
| `gamOB` | 0.0739 |  | as estimated | yes |
| `gamOCls` | 0.14 |  | as estimated | yes |
| `gfrMLmin` | 100 | mL/min | as estimated | yes |
| `k1` | 6.24e-06 | L/pmol/h | as estimated | yes |
| `k14a` | 2.444e-05 | 1/h | as estimated | yes |
| `k2` | 0.112 | 1/h | as estimated | yes |
| `k3` | 6.24e-06 | L/pmol/h | as estimated | yes |
| `k4` | 0.112 | 1/h | as estimated | yes |
| `kb` | 0.0006055 | 1/h | as estimated | yes |
| `kinOCgam` | 8.531 |  | as estimated | yes |
| `kinRNKgam` | 0.1518 |  | as estimated | yes |
| `kout` | 7.143 | 1/h | as estimated | yes |
| `koutBMDls` | 0.000397 | 1/h | as estimated | yes |
| `koutL` | 0.002933 | 1/h | as estimated | yes |
| `koutOPG` | 15.89 | 1/h | as estimated | yes |
| `koutRNK` | 0.003237 | 1/h | as estimated | yes |
| `koutTGF0` | 2.984e-05 | 1/h | as estimated | yes |
| `koutTGFGam` | 0.9191 |  | as estimated | yes |
| `lE2max` | 181.3 | pg/mL | log (shown back-transformed) |  |
| `lE2min` | 8.499 | pg/mL | log (shown back-transformed) |  |
| `mLminPerLh` | 16.67 |  | as estimated | yes |
| `maxTmESTkid` | 0.9237 |  | as estimated | yes |
| `opgPTH50` | 3.85 | pmol/L | as estimated | yes |
| `robGAM` | 0.16 |  | as estimated | yes |
| `tgfbGAM` | 0.075 |  | as estimated | yes |
| `tgfbactGAM` | 0.045 |  | as estimated | yes |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states PTH, PTpool, PThypertrophy, calcitriol, alphaOHase, plasmaCa, PhosGut, IntraPO …), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no central compartment), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no reference value for covariates DOSE_ELAGOLIX_MGD), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Stodtmann_2021_elagolix (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bparathyroid_hormone%5D%20ParathyroidHormone_Stodtmann2021_nlmixr2lib_elagolix&amp;body=Drug%3A%20parathyroid_hormone%0ARecord%3A%20ParathyroidHormone_Stodtmann2021_nlmixr2lib_elagolix%0APaper%3A%20Stodtmann_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_parathyroid_hormone%2FParathyroidHormone_Stodtmann2021_nlmixr2lib_elagolix%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
