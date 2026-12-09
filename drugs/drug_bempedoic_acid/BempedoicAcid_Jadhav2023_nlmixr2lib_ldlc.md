<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C10A&quot;,&quot;href&quot;:&quot;atc/C10A.md&quot;},{&quot;label&quot;:&quot;bempedoic acid&quot;,&quot;href&quot;:&quot;drugs/drug_bempedoic_acid/&quot;},{&quot;label&quot;:&quot;Jadhav_2023 \u00b7 nlmixr2lib_ldlc&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;BempedoicAcid_Jadhav2023_reference&quot;,&quot;label&quot;:&quot;Jadhav_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_bempedoic_acid/BempedoicAcid_Jadhav2023_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# bempedoic acid — `BempedoicAcid_Jadhav2023_nlmixr2lib_ldlc`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The paper reports none of the model's key parameters; nlmixr2lib_structure_unsupported: states transit1, LDL.

<div class="pk-model-meta" hidden drug="bempedoic acid" model-id="BempedoicAcid_Jadhav2023_nlmixr2lib_ldlc" status="needs_review" stale="false" population="healthy subjects and patients with dyslipidemia" measured-compound="bempedoic acid" parameterization="apparent" topology="manual_model_class"></div>

## Citation
Jadhav SB, Amore BM, Bockbrader H, Crass RL, Chapel S, Sasiela WJ et al. Population pharmacokinetic and pharmacokinetic-pharmacodynamic modeling of bempedoic acid and low-density lipoprotein cholesterol in healthy subjects and patients with dyslipidemia. Journal of pharmacokinetics and pharmacodynamics 50(5):351–364 (2023).
  ·  DOI: [10.1007/s10928-023-09864-w](https://doi.org/10.1007/s10928-023-09864-w)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Jadhav_2023_bempedoicAcid_ldlc`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Jadhav_2023_bempedoicAcid_ldlc.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at AGE = 62, CONMED_ATORVASTATIN = 0, CONMED_EZE = 0, CONMED_SIMVASTATIN = 0, CONMED_STATIN_HI = 0, CONMED_STATIN_LI = 0, CONMED_STATIN_MI = 0, CRCL = 89.3, DIS_DIAB = 0, DIS_HEFH = 0, DIS_HYPERLIP = 0, FED = 0, PRIOR_EZE = 0, PRIOR_STATIN = 0, RACE_BLACK = 0, SAMPLE_INTENSIVE = 0, SEXF = 0, WT = 83.7, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve.

## Population and dosing

**Population:** Patients with hyperlipidemia (97.7%), including cohorts with prior ASCVD and/or heterozygous familial hypercholesterolemia on maximally tolerated statin therapy and cohorts with statin intolerance; 21.1% had type 2 diabetes mellitus. A single phase 1 study (Study 04) contributed 24 healthy subjects. · condition Patients with hyperlipidemia (97.7%), including cohorts with prior ASCVD and/or heterozygous familial hypercholesterolemia on maximally tolerated statin therapy and cohorts with statin intolerance; 21.1% had type 2 diabetes mellitus. A single phase 1 study (Study 04) contributed 24 healthy subjects. · n = 4459.

**Dosing:** oral.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameterization:** apparent.  
**Parameters:** 0 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

_No resolved parameters._

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.944). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The paper reports none of the model's key parameters; nlmixr2lib_structure_unsupported: states transit1, LDL.**

No clearance, volume or rate constant of the model is reported in it. No model template covers this structure. No parameter values were extracted.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of turn: this record has none, the second reading 85.8. That field does not shape the model.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Jadhav_2023_bempedoicAcid_ldlc (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

**Extraction notes:**
- unparsed cell Tab3:row2:col3 = '(0.314, 0.386)'
- unparsed cell Tab3:row3:col3 = '(2.07, 4.26)'
- unparsed cell Tab3:row4:col3 = '(141, 145)'
- unparsed cell Tab3:row5:col3 = '(70.2, 101)'
- unparsed cell Tab3:row7:col3 = '(0.114, 0.266)'
- unparsed cell Tab3:row8:col1 = '− 0.238'
- unparsed cell Tab3:row8:col3 = '(− 0.325, − 0.150)'
- unparsed cell Tab3:row9:col1 = '− 0.302'
- unparsed cell Tab3:row9:col3 = '(− 0.346, − 0.257)'
- unparsed cell Tab3:row10:col1 = '− 0.424'
- unparsed cell Tab3:row10:col3 = '(− 0.461, − 0.387)'
- unparsed cell Tab3:row11:col3 = '(0.137, 0.269)'
- unparsed cell Tab3:row12:col3 = '(0.410, 0.679)'
- unparsed cell Tab3:row13:col1 = '− 0.240'
- unparsed cell Tab3:row13:col3 = '(− 0.330, − 0.150)'
- unparsed cell Tab3:row14:col1 = '− 0.373'
- unparsed cell Tab3:row14:col3 = '(− 0.525, − 0.222)'
- unparsed cell Tab3:row16:col1 = '− 0.159'
- unparsed cell Tab3:row16:col3 = '(− 0.191, − 0.128)'
- unparsed cell Tab3:row17:col1 = '− 0.268'
- unparsed cell Tab3:row17:col3 = '(− 0.282, − 0.253)'
- unparsed cell Tab3:row18:col1 = '− 0.293'
- unparsed cell Tab3:row18:col3 = '(− 0.307, − 0.279)'
- unparsed cell Tab3:row19:col3 = '(0.0316, 0.103)'
- unparsed cell Tab3:row20:col1 = '− 0.0661'
- unparsed cell Tab3:row20:col3 = '(− 0.0830, − 0.0492)'
- unparsed cell Tab3:row21:col1 = '− 0.0596'
- unparsed cell Tab3:row21:col3 = '(− 0.0917, − 0.0274)'
- unparsed cell Tab3:row22:col1 = '− 0.296'
- unparsed cell Tab3:row22:col3 = '(− 0.345, − 0.247)'
- unparsed cell Tab3:row24:col3 = '(15.0, 15.6)'
- unparsed cell Tab3:row25:col3 = '(3.24, 4.64)'
- unparsed cell Tab3:row27:col3 = '(40.8, 45.3)'
- unparsed cell Tab3:row28:col3 = '(23.4, 24.5)'
- unparsed cell Jadhav_2023_table_2:row0:col3 = '(0.716, 0.794)'
- unparsed cell Jadhav_2023_table_2:row1:col3 = '(16.5, 21.7)'
- unparsed cell Jadhav_2023_table_2:row2:col3 = '(1.25, 1.56)'
- unparsed cell Jadhav_2023_table_2:row3:col3 = '(0.154, 0.215)'
- unparsed cell Jadhav_2023_table_2:row4:col3 = '(0.143, 0.169)'
- unparsed cell Jadhav_2023_table_2:row5:col1 = '− 0.777'
- unparsed cell Jadhav_2023_table_2:row5:col3 = '(− 0.799, − 0.754)'
- unparsed cell Jadhav_2023_table_2:row7:col1 = '− 0.127'
- unparsed cell Jadhav_2023_table_2:row7:col3 = '(− 0.169, − 0.0846)'
- unparsed cell Jadhav_2023_table_2:row8:col3 = '(0.493, 0.727)'
- unparsed cell Jadhav_2023_table_2:row9:col1 = '− 0.143'
- unparsed cell Jadhav_2023_table_2:row9:col3 = '(− 0.194, − 0.0924)'
- unparsed cell Jadhav_2023_table_2:row10:col1 = '− 0.0945'
- unparsed cell Jadhav_2023_table_2:row10:col3 = '(− 0.147, − 0.0416)'
- unparsed cell Jadhav_2023_table_2:row11:col1 = '− 0.177'
- unparsed cell Jadhav_2023_table_2:row11:col3 = '(− 0.235, − 0.119)'
- unparsed cell Jadhav_2023_table_2:row12:col3 = '(0.503, 0.645)'
- unparsed cell Jadhav_2023_table_2:row13:col1 = '− 0.0934'
- unparsed cell Jadhav_2023_table_2:row13:col3 = '(− 0.146, − 0.0413)'
- unparsed cell Jadhav_2023_table_2:row15:col1 = '− 0.0895'
- unparsed cell Jadhav_2023_table_2:row15:col3 = '(− 0.148, − 0.0308)'
- unparsed cell Jadhav_2023_table_2:row16:col3 = '(0.511, 0.976)'
- unparsed cell Jadhav_2023_table_2:row17:col3 = '(0.557, 1.32)'
- unparsed cell Jadhav_2023_table_2:row18:col1 = '− 0.154'
- unparsed cell Jadhav_2023_table_2:row18:col3 = '(− 0.242, − 0.0654)'
- unparsed cell Jadhav_2023_table_2:row20:col3 = '(0.0886, 0.195)'
- unparsed cell Jadhav_2023_table_2:row22:col3 = '(31.2, 32.6)'
- unparsed cell Jadhav_2023_table_2:row23:col3 = '(52.9, 55.7)'
- unparsed cell Jadhav_2023_table_2:row25:col3 = '(27.7, 31.5)'
- unparsed cell Jadhav_2023_table_2:row26:col3 = '(93.9, 106)'
- unparsed cell Jadhav_2023_table_2:row27:col3 = '(65.8, 81.2)'
- companion parameter table 2 transcribed (35 record(s), model stage 'final')
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.944 (17/18 fields) | 1 |

<details><summary>1 field discrepancy</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[turn]` |  | 85.8 | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | obtained |
|---|---|---|
| C0_has_structural_params | fail | 0 |
| C0b_disposition_core | fail |  |
| C7_apparent_coherence | pass |  |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbempedoic_acid%5D%20BempedoicAcid_Jadhav2023_nlmixr2lib_ldlc&amp;body=Drug%3A%20bempedoic_acid%0ARecord%3A%20BempedoicAcid_Jadhav2023_nlmixr2lib_ldlc%0APaper%3A%20Jadhav_2023%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_bempedoic_acid%2FBempedoicAcid_Jadhav2023_nlmixr2lib_ldlc%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 10:51 UTC</sub>
