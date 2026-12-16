<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;B01A&quot;,&quot;href&quot;:&quot;atc/B01A.md&quot;},{&quot;label&quot;:&quot;clopidogrel&quot;,&quot;href&quot;:&quot;drugs/drug_clopidogrel/&quot;},{&quot;label&quot;:&quot;Jung_2024 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Clopidogrel_Jung2024&quot;,&quot;label&quot;:&quot;Jung_2024_EM&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_clopidogrel/Clopidogrel_Jung2024.md&quot;,&quot;status&quot;:&quot;Curated (human-checked)&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Clopidogrel_Jung2024_reference&quot;,&quot;label&quot;:&quot;Jung_2024_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_clopidogrel/Clopidogrel_Jung2024_reference.md&quot;,&quot;status&quot;:&quot;Curated (human-checked)&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Clopidogrel_Jung2024_nlmixr2lib&quot;,&quot;label&quot;:&quot;Jung_2024_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_clopidogrel/Clopidogrel_Jung2024_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Clopidogrel_Ma2014_reference&quot;,&quot;label&quot;:&quot;Ma_2014_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_clopidogrel/Clopidogrel_Ma2014_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Ernest_2008_MPA&quot;,&quot;label&quot;:&quot;Ernest_2008 \u00b7 MPA&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_clopidogrel/pd_Ernest_2008_MPA.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Jung_2024_PRU&quot;,&quot;label&quot;:&quot;Jung_2024 \u00b7 PRU&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_clopidogrel/pd_Jung_2024_PRU.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Simon_2015_IPA&quot;,&quot;label&quot;:&quot;Simon_2015 \u00b7 IPA&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_clopidogrel/pd_Simon_2015_IPA.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pgx_Jung_2024_CYP2C19_Q45&quot;,&quot;label&quot;:&quot;Jung_2024 \u00b7 CYP2C19&quot;,&quot;group&quot;:&quot;PGx&quot;,&quot;href&quot;:&quot;drugs/drug_clopidogrel/pgx_Jung_2024_CYP2C19_Q45.md&quot;,&quot;status&quot;:&quot;Simulated \u00b7 quantitative&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# clopidogrel — `Clopidogrel_Jung2024_reference`

> ## <span class="pk-badge pk-badge--green">Curated (human-checked)</span>

<div class="pk-model-meta" hidden drug="clopidogrel" model-id="Clopidogrel_Jung2024_reference" status="curated" stale="false" population="healthy male participants" measured-compound="clopidogrel" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Jung YS, Jin BH, Park MS, Kim CO, Chae D. Population pharmacokinetic-pharmacodynamic modeling of clopidogrel for dose regimen optimization based on CYP2C19 phenotypes: A proof of concept study. CPT: pharmacometrics & systems pharmacology 13(1):29–40 (2024).
  ·  DOI: [10.1002/psp4.13053](https://doi.org/10.1002/psp4.13053)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** healthy male participants · condition healthy · age group adult.

**Dosing:** 75 mg, oral, multiple, every 24 h.

## Model

**Structure:** parent–metabolite model: parent with 2 compartment(s) plus a liver compartment (first pass); metabolite clopidogrel H4: 1 compartment(s); metabolite clopidogrel carboxylic acid: 2 compartment(s); formed in the liver; oral dose — template `PK_3M_3C`.  
**Parameterization:** mechanistic.  
**Parameters:** 15 extracted, plus 4 covariate effects.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_clopidogrel/Clopidogrel_Jung2024_reference/Clopidogrel_Jung2024_reference.svg" alt="Clopidogrel_Jung2024_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
<div class="pk-prov-rows" hidden data-keys="v1_clopidogrel v2_clopidogrel cl_clopidogrel qh_clopidogrel q_clopidogrel kabs_clopidogrel tlag_clopidogrel fm_clopidogrel_h4 fm1_pm_clopidogrel_h4 fm_clopidogrel_carboxylic_acid v_clopidogrel_h4 cl_clopidogrel_h4 v1_clopidogrel_carboxylic_acid v2_clopidogrel_carboxylic_acid cl_clopidogrel_carboxylic_acid q_clopidogrel_carboxylic_acid fm1_im_clopidogrel_h4 fm2_im_clopidogrel_carboxylic_acid fm2_pm_clopidogrel_carboxylic_acid"></div>

| label | parameter | value | unit | IIV |
|---|---|---|---|---|
| V c (=VH) (L) | V1 | 1463.92 | L | 0.331 (None% RSE) |
| V p (L) | V2 | 2823.98 | L |  |
| CLc (L/h) | CL | 9257.28 | L/h | 0.343 (None% RSE) |
| Q c (L/h) | QH | 845.70 | L/h | 0.307 (None% RSE) |
| Q p (L/h) | Q | 587.93 | L/h |  |
| k a (h−1) | kabs | 19.64 | h−1 |  |
| T lag (h) | tlag | 0.196 | h |  |
| fm1 | fm | 0.125 |  | 0.255 (None% RSE) |
| fm1_pm | fm1_pm | -0.996 |  |  |
| fm2 | fm | 0.960 |  |  |
| V m1 (L) | V | 51.45 | L |  |
| CLm1 (L/h) | CL | 74.25 | L/h |  |
| V m2 (L) | V1 | 17.34 | L |  |
| V p2 (L) | V2 | 51.89 | L |  |
| CLm2 (L/h) | CL | 7.248 | L/h | 0.123 (None% RSE) |
| Q m2 (L/h) | Q | 4.476 | L/h |  |
| fm1_im | fm1_im | -0.450 |  |  |
| fm2_im | fm2_im | -1.428 |  |  |
| fm2_pm | fm2_pm | -2.432 |  |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_clopidogrel/Clopidogrel_Jung2024_reference/Clopidogrel_Jung2024_reference_provenance.json" list="off"></dbs-provenance></details>

### Values per phenotype

The paper gives these values for each phenotype group of this model.

| label | em | im | pm |
|---|---|---|---|
| fm1 | 0.125 | 0.083 | 0.050 |
| fm2 | 0.960 | 0.852 | 0.678 |
| fmH4 | 0.120 | 0.071 | 0.034 |
| fmcarbo | 0.840 | 0.781 | 0.644 |
| fmothers | 0.040 | 0.148 | 0.322 |

## Compared with the nlmixr2lib model

nlmixr2lib has a published model of the same paper, [`Jung_2024_clopidogrel`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Jung_2024_clopidogrel.R) (commit `2a61de6bd8`), imported as [`Clopidogrel_Jung2024_nlmixr2lib`](drugs/drug_clopidogrel/Clopidogrel_Jung2024_nlmixr2lib.md). This record's Modelica model is compared with that model solved in rxode2 (same dose and pulse), and the parameters both carry are compared value by value.

**Verdict: Not comparable** — different route: the pipeline's model is intravenous (PK_3M_3C), the nlmixr2lib model is dosed into 'depot'.  
_No comparison of the curves: the pipeline's record has no simulated model, the import kept no rxode2 curve, the routes or the typical subjects' body weights differ, or the paper's DOI does not match._

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | 9257.28 L/h | 9257.28 L/h | 1 | ✓ |
| V1 | 1463.92 L | 1463.92 L | 1 | ✓ |
| Q | 587.93 L/h | 587.93 L/h | 1 | ✓ |
| V2 | 2823.98 L | 2823.98 L | 1 | ✓ |
| ka | 19.64 h−1 | 19.64 1/h | 1 | ✓ |
| tlag | 0.196 h | 0.196 h | 1 | ✓ |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

## Curated through the ground truth

A person extracted this paper's parameters by hand for the benchmark ground truth, and this record's values agree with it (17 of 17 parameters within 0.25), so it is shown as Curated (human-checked). The automatic reviewer's verdict was Needs review (needs_review).

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--green">Curated (human-checked)</span> <span class="pk-badge pk-badge--red" title="re-read by kimi-k3.1-pro (not confirmed, agreement 0.92), gpt-oss-120b (not confirmed, agreement 0.281). Primary extraction retained.">cross-check: disputed 0/2</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**cross_check_disputed; x1_cross_check.**

Extracted — clopidogrel: V1 1.46e+03 L, V2 2.82e+03 L, CL 9.26e+03 L/h, QH 846 L/h, Q 588 L/h, kabs 19.6 h−1, tlag 0.196 h; clopidogrel H4: fm 0.125, V 51.5 L, CL 74.2 L/h; clopidogrel carboxylic acid: fm 0.96, V1 17.3 L, V2 51.9 L, CL 7.25 L/h, Q 4.48 L/h.

A second, independent reading of the paper (`kimi-k3.1-pro`) disagrees on `parameters[fm1].covariate_forms`: this record has ['power', 'power', 'power', 'power'], the second reading ['power', 'power', 'power']; it also differs on 1 more field. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|
| V c (=VH) (L) | `Q63` · V1 | 1463.92 | L | 1.464 | m3 | l | space_fold (0.95) | psp413053-tbl-0002:row2:col1 | 0.331 (None% RSE) |
| V p (L) | `Q64` · V2 | 2823.98 | L | 2.824 | m3 | l | space_fold (0.95) | psp413053-tbl-0002:row3:col1 |  |
| CLc (L/h) | `Q22` · CL | 9257.28 | L/h | 0.002571 | m3/s | l/h | central_subscript (0.9) | psp413053-tbl-0002:row4:col1 | 0.343 (None% RSE) |
| Q c (L/h) | `Q369` · QH | 845.70 | L/h | 0.0002349 | m3/s | l/h | hepatic_exchange (0.9) | psp413053-tbl-0002:row6:col1 | 0.307 (None% RSE) |
| Q p (L/h) | `Q30` · Q | 587.93 | L/h | 0.0001633 | m3/s | l/h | exact (1) | psp413053-tbl-0002:row7:col1 |  |
| k a (h−1) | `Q49` · kabs | 19.64 | h−1 | 0.005456 | 1/s | 1/h | exact (1) | psp413053-tbl-0002:row8:col1 |  |
| T lag (h) | `Q83` · tlag | 0.196 | h | 705.6 | s | h | space_fold (0.95) | psp413053-tbl-0002:row9:col1 |  |
| fm1 | `Q45` · fm | 0.125 |  | 0.125 |  |  | exact (1) | psp413053-tbl-0002:row12:col1 | 0.255 (None% RSE) |
| fm1_pm | `Q900` · fm1_pm | -0.996 |  |  |  |  |  | psp413053-tbl-0002:row14:col1 |  |
| fm2 | `Q45` · fm | 0.960 |  | 0.96 |  |  | exact (1) | psp413053-tbl-0002:row15:col1 |  |
| V m1 (L) | `Q61` · V | 51.45 | L | 0.05145 | m3 | l | exact (1) | psp413053-tbl-0002:row18:col1 |  |
| CLm1 (L/h) | `Q22` · CL | 74.25 | L/h | 2.062e-05 | m3/s | l/h | exact (1) | psp413053-tbl-0002:row19:col1 |  |
| V m2 (L) | `Q63` · V1 | 17.34 | L | 0.01734 | m3 | l | exact (1) | psp413053-tbl-0002:row20:col1 |  |
| V p2 (L) | `Q64` · V2 | 51.89 | L | 0.05189 | m3 | l | exact (1) | psp413053-tbl-0002:row21:col1 |  |
| CLm2 (L/h) | `Q22` · CL | 7.248 | L/h | 2.013e-06 | m3/s | l/h | exact (1) | psp413053-tbl-0002:row22:col1 | 0.123 (None% RSE) |
| Q m2 (L/h) | `Q30` · Q | 4.476 | L/h | 1.243e-06 | m3/s | l/h | exact (1) | psp413053-tbl-0002:row23:col1 |  |
| fm1_im | `Q900` · fm1_im | -0.450 |  |  |  |  |  | psp413053-tbl-0002:row13:col1 |  |
| fm2_im | `Q900` · fm2_im | -1.428 |  |  |  |  |  | psp413053-tbl-0002:row16:col1 |  |
| fm2_pm | `Q900` · fm2_pm | -2.432 |  |  |  |  |  | psp413053-tbl-0002:row17:col1 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- compound tags: 1 row(s) → clopidogrel carboxylic acid (m_suffix 1)
- psp413053-tbl-0002: 'Standard deviation' column read as inter-individual variability for 'V c (=VH) (L)'
- psp413053-tbl-0002: 'Standard deviation' column read as inter-individual variability for 'CLc (L/h)'
- psp413053-tbl-0002: 'Standard deviation' column read as inter-individual variability for 'Cor(Vc, CLc)'
- psp413053-tbl-0002: 'Standard deviation' column read as inter-individual variability for 'Q c (L/h)'
- psp413053-tbl-0002: 'Standard deviation' column read as inter-individual variability for 'fm1'
- psp413053-tbl-0002: 'Standard deviation' column read as inter-individual variability for 'fm2'
- psp413053-tbl-0002: 'Standard deviation' column read as inter-individual variability for 'V p2 (L)'
- psp413053-tbl-0002: 'Standard deviation' column read as inter-individual variability for 'CLm2 (L/h)'
- psp413053-tbl-0002: 'Standard deviation' column read as inter-individual variability for 'K in'
- psp413053-tbl-0002: 'Standard deviation' column read as inter-individual variability for 'E max'
- table section iiv: 'V c (=VH) (L)' routed out of structural estimates ('')
- table section iiv: 'CLc (L/h)' routed out of structural estimates ('')
- table section covariance: 'Cor(Vc, CLc)' routed out of structural estimates ('')
- table section iiv: 'Q c (L/h)' routed out of structural estimates ('')
- table section iiv: 'fm1' routed out of structural estimates ('')
- table section iiv: 'fm2' routed out of structural estimates ('')
- table section iiv: 'V p2 (L)' routed out of structural estimates ('')
- table section iiv: 'CLm2 (L/h)' routed out of structural estimates ('')
- table section iiv: 'K in' routed out of structural estimates ('')
- table section iiv: 'E max' routed out of structural estimates ('')
- table representations disagree for 'V c (=VH) (L)'; source reconciliation required
- table representations disagree for 'V p (L)'; source reconciliation required
- table representations disagree for 'CLc (L/h)'; source reconciliation required
- table representations disagree for 'Q c (L/h)'; source reconciliation required
- table representations disagree for 'Q p (L/h)'; source reconciliation required
- table representations disagree for 'k a (h−1)'; source reconciliation required
- table representations disagree for 'T lag (h)'; source reconciliation required
- table representations disagree for 'σ clopidogrel'; source reconciliation required
- table representations disagree for 'fm1'; source reconciliation required
- table representations disagree for 'fm1~IM'; source reconciliation required
- table representations disagree for 'fm1~PM'; source reconciliation required
- table representations disagree for 'fm2'; source reconciliation required
- table representations disagree for 'fm2~IM'; source reconciliation required
- table representations disagree for 'fm2~PM'; source reconciliation required
- table representations disagree for 'V m1 (L)'; source reconciliation required
- table representations disagree for 'CLm1 (L/h)'; source reconciliation required
- table representations disagree for 'V m2 (L)'; source reconciliation required
- table representations disagree for 'V p2 (L)'; source reconciliation required
- table representations disagree for 'CLm2 (L/h)'; source reconciliation required
- table representations disagree for 'Q m2 (L/h)'; source reconciliation required
- table representations disagree for 'σ H4'; source reconciliation required
- table representations disagree for 'σ carbo'; source reconciliation required
- table representations disagree for 'K in'; source reconciliation required
- table representations disagree for 'K out (h−1)'; source reconciliation required
- table representations disagree for 'E max'; source reconciliation required
- table representations disagree for 'EC50 (ng/mL)'; source reconciliation required
- table representations disagree for 'Hill'; source reconciliation required
- table representations disagree for 'σ PRU'; source reconciliation required
- linked 'Q c (L/h)' → Q369 (QH): hepatic ⇄ central exchange of a hepatic-compartment model, not the peripheral Q
- covariate level 'fm1~PM' → Q900:fm1_pm = -0.996 (power on Q45)
- dropped PD-category row 'K in' → Q327 (kin, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['psp413053-tbl-0002:row27:col1'])
- dropped biomarker row 'K out (h−1)' → Q47 (PRU) — the endogenous biomarker's turnover belongs to scholarpd, not the drug's PK model (source ['psp413053-tbl-0002:row28:col1'])
- dropped PD-category row 'E max' → Q320 (Emax, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['psp413053-tbl-0002:row29:col1'])
- dropped PD-category row 'EC50 (ng/mL)' → Q321 (EC50, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['psp413053-tbl-0002:row30:col1'])
- dropped PD-category row 'Hill' → Q325 (Hill, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['psp413053-tbl-0002:row31:col1'])
- metabolite volume: 'V m1 (L)' Q63→Q61 for clopidogrel H4 — it is 1-compartment, so its central volume is its only volume
- apparent-by-design (ADVISORY, codes unchanged): extravascular dosing with no identifiable F, so these reported disposition parameters are likely apparent unless the model puts first-pass in its structure — Q63 (V c (=VH) (L)); Q64 (V p (L)); Q22 (CLc (L/h)); Q30 (Q p (L/h)); Q61 (V m1 (L)); Q22 (CLm1 (L/h)); Q63 (V m2 (L)); Q64 (V p2 (L))
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=clopidogrel
- topology: 2 first-order transfer(s) across 3 compounds → general_linear
- template fit: PK_3M_3C — hepatic compartment; parent 2 + hepatic, metabolites [1, 2] (site hepatic: 'the record carries a hepatic compartment parameter (Q369)')
- pharmacogenetic covariate 'fm1_pm' (pm) — PGx domain
- pharmacogenetic covariate 'fm1_im' (im) — PGx domain
- pharmacogenetic covariate 'fm2_im' (im) — PGx domain
- pharmacogenetic covariate 'fm2_pm' (pm) — PGx domain
- status held at "Needs review" — not promoted
- base model from table(s) without population columns (psp413053-tbl-0002); populations em, im, pm kept as separate records
- row roles: 2 per-group rows of clopidogrel H4 covariate_effect but 0 reference group(s) — kept as printed
- row roles: 2 per-group rows of clopidogrel carboxylic acid covariate_effect but 0 reference group(s) — kept as printed
- row roles: 1 row(s) kept on the molecule their table section names, against the LLM's assignment
- row roles (LLM): model_class=compartmental; 31/31 row label(s) assigned, 28 linked by role; re-tagged parent→clopidogrel H4 ×12, parent→clopidogrel carboxylic acid ×14, parent→PRU ×6
- fm scheme: clopidogrel H4 = 0.120 = 0.12 of CL, clopidogrel carboxylic acid = 0.84 = 0.84 of CL

**Extraction notes:**
- table psp413053-tbl-0002: unbound_uncertainty
- table psp413053-tbl-0002: representations disagree; selected evidence retained, not merged
- table Jung_2024_table_3: units_need_context
- transposed table Jung_2024_table_3: logical view retains original source coordinates
- companion parameter table 3 transcribed (15 record(s))
- LLM selected parameter table(s) 2, 3
- phenotype-stratified table(s) 3 read with them

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  ·  0 of 2 readers agree  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `kimi-k3.1-pro` | not confirmed | 0.92 (23/25 fields) | 2 |
| `gpt-oss-120b` | not confirmed | 0.281 (9/32 fields) | 23 |

<details><summary>25 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['clopidogrel', 'clopidogrel h4', 'metabolism'], ['clopidogrel', 'clopidogrel carboxylic acid', 'metabolism']] | [] | mismatch |
| `gpt-oss-120b` | `parameters[clm1]` | 74.25 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[clm2]` | 7.248 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[fm1]` |  | 0.125 | only_one_extracted |
| `gpt-oss-120b` | `parameters[fm1]` | 0.125 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[fm1_im]` |  | -0.450 | only_one_extracted |
| `gpt-oss-120b` | `parameters[fm1_im]` | -0.450 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[fm1_pm]` |  | -0.996 | only_one_extracted |
| `gpt-oss-120b` | `parameters[fm1_pm]` | -0.996 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[fm2]` | 0.960 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[fm2_im]` |  | -1.428 | only_one_extracted |
| `gpt-oss-120b` | `parameters[fm2_im]` | -1.428 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[fm2_pm]` |  | -2.432 | only_one_extracted |
| `gpt-oss-120b` | `parameters[fm2_pm]` | -2.432 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[q c].parameter_id` | Q369 | Q30 | mismatch |
| `gpt-oss-120b` | `parameters[q m2]` |  | 4.476 | only_one_extracted |
| `gpt-oss-120b` | `parameters[q m2]` | 4.476 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[q p]` | 587.93 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v m1]` |  | 51.45 | only_one_extracted |
| `gpt-oss-120b` | `parameters[v m1]` | 51.45 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v m2]` | 17.34 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v p2]` |  | 51.89 | only_one_extracted |
| `gpt-oss-120b` | `parameters[v p2]` | 51.89 |  | only_one_extracted |
| `kimi-k3.1-pro` | `parameters[fm1].covariate_forms` | ['power', 'power', 'power', 'power'] | ['power', 'power', 'power'] | mismatch |
| `kimi-k3.1-pro` | `parameters[fm2].covariate_forms` | ['power', 'power', 'power', 'power'] | ['power', 'power', 'power'] | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Ground-truth comparison:** <span class="pk-badge pk-badge--green">confirmed</span>  (17/17 matched, agreement 1.0, tol 0.25)

| o_id | agreement | extracted | truth | fold |
|---|---|---|---|---|
| `Q22` · CL | match | 9257.28 L/h | 9257.28 L/h | 1.0 |
| `Q22@clopidogrel carboxylic acid` | match | 7.248 L/h | 7.248 L/h | 1.0 |
| `Q22@clopidogrel h4` | match | 74.25 L/h | 74.25 L/h | 1.0 |
| `Q30` · Q | match | 587.93 L/h | 587.93 L/h | 1.0 |
| `Q30@clopidogrel carboxylic acid` | match | 4.476 L/h | 4.476 L/h | 1.0 |
| `Q369` · QH | match | 845.70 L/h | 845.70 L/h | 1.0 |
| `Q45@clopidogrel carboxylic acid` | match | 0.84 | 0.840 | 1.0 |
| `Q45@clopidogrel h4` | match | 0.12 | 0.120 | 1.0 |
| `Q49` · kabs | match | 19.64 h−1 | 19.64 1/h | 1.0 |
| `Q61@clopidogrel h4` | match | 51.45 L | 51.45 L | 1.0 |
| `Q63` · V1 | match | 1463.92 L | 1463.92 L | 1.0 |
| `Q63@clopidogrel carboxylic acid` | match | 17.34 L | 17.34 L | 1.0 |
| `Q64` · V2 | match | 2823.98 L | 2823.98 L | 1.0 |
| `Q64@clopidogrel carboxylic acid` | match | 51.89 L | 51.89 L | 1.0 |
| `Q83` · tlag | match | 0.196 h | 0.196 h | 1.0 |
| `Q900:fm1` | match | 0.125 | 0.125 | 1.0 |
| `Q900:fm1_im@clopidogrel h4` | extra_in_extraction | -0.450 | None |  |
| `Q900:fm1_pm@clopidogrel h4` | extra_in_extraction | -0.996 | None |  |
| `Q900:fm2` | match | 0.960 | 0.960 | 1.0 |
| `Q900:fm2_im@clopidogrel carboxylic acid` | extra_in_extraction | -1.428 | None |  |
| `Q900:fm2_pm@clopidogrel carboxylic acid` | extra_in_extraction | -2.432 | None |  |

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 15 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C2_reference | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['psp413053-tbl-0002:row4:col1'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['psp413053-tbl-0002:row19:col1'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['psp413053-tbl-0002:row22:col1'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['psp413053-tbl-0002:row7:col1'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['psp413053-tbl-0002:row23:col1'] |
| C5_dimension_Q369 | pass | [length] ** 3 / [time] |  | ['psp413053-tbl-0002:row6:col1'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['psp413053-tbl-0002:row8:col1'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['psp413053-tbl-0002:row18:col1'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['psp413053-tbl-0002:row2:col1'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['psp413053-tbl-0002:row20:col1'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['psp413053-tbl-0002:row3:col1'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['psp413053-tbl-0002:row21:col1'] |
| C5_dimension_Q83 | pass | [time] |  | ['psp413053-tbl-0002:row9:col1'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 9.26e+03 L/h | ['psp413053-tbl-0002:row4:col1'] |
| C9_phys_window_Q22 | pass | clearance within physiological range | 74.2 L/h | ['psp413053-tbl-0002:row19:col1'] |
| C9_phys_window_Q22 | pass | clearance within physiological range | 7.25 L/h | ['psp413053-tbl-0002:row22:col1'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 51.5 L | ['psp413053-tbl-0002:row18:col1'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 1.46e+03 L | ['psp413053-tbl-0002:row2:col1'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 17.3 L | ['psp413053-tbl-0002:row20:col1'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 2.82e+03 L | ['psp413053-tbl-0002:row3:col1'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 51.9 L | ['psp413053-tbl-0002:row21:col1'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T3_metabolite_built[clopidogrel H4] |  | pass | own V, CL and formation clearance &gt; 0 | {'V': 0.05145, 'CL': 2.0625e-05, 'formation': 0.0003085760000000001} |  | clopidogrel H4 = compartment M1 with its own numbers |
| T3_metabolite_built[clopidogrel carboxylic acid] |  | pass | own V, CL and formation clearance &gt; 0 | {'V': 0.01734, 'CL': 2.0133333333333333e-06, 'formation': 0.0021600320000000005} |  | clopidogrel carboxylic acid = compartment M2 with its own numbers |
| T3_metabolite_output[clopidogrel H4] |  | pass |  | 0.0001146 |  | C_M1 (clopidogrel H4) must rise above 0 when the parent is dosed |
| T3_metabolite_output[clopidogrel carboxylic acid] |  | pass |  | 0.002463 |  | C_M2 (clopidogrel carboxylic acid) must rise above 0 when the parent is dosed |
| T3_molar_mass[clopidogrel H4] |  | pass |  | {'MW': 0.321822, 'MW_m1': 0.35583} |  | formation is molecule-for-molecule |
| T3_molar_mass[clopidogrel carboxylic acid] |  | pass |  | {'MW': 0.321822, 'MW_m2': 0.3078} |  | formation is molecule-for-molecule |
| T3_output_variable |  | pass | C_central (measured=clopidogrel) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 12 scholar param(s) emitted or defaulted | 12 covered |  | all structural parameters accounted for |
| T3_shared_parameters |  | skipped |  |  |  | parent–metabolite template: every compound has its own slot |
| T3_topology_template |  | pass | parent_metabolite_hepatic → PK_3M_3C* | PK_3M_3C |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  |  |  | no engineer deviations to adjudicate |
| X1_cross_check |  | fail | no second reader contradicts | verdict disputed; agreement 0.281 (32 of 57 compared fields agree, 21 extracted by one reader only); 0 of 2 reader(s) without a contradiction (gpt-oss-120b, kimi-k3.1-pro) | 0.281 | cross-check contradicted by a second reader: verdict disputed; agreement 0.281 (32 of 57 compared fields agree, 21 extracted by one reader only); 0 of 2 reader(s) without a contradiction (gpt-oss-120b, kimi-k3.1-pro) |
| T2_pgx_Intermediate | pgx:Intermediate | pass |  |  |  | Intermediate vs Normal: C_M1 auc -41 %, C_M1 cmax -41 %, C_M2 auc -7 % (PK_3M_3C.fmu, 3 phenotypes) |
| T2_pgx_Poor | pgx:Poor | pass |  |  |  | Poor vs Normal: C_M1 cmax -72 %, C_M1 auc -72 %, C_M2 auc -23 % (PK_3M_3C.fmu, 3 phenotypes) |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_clopidogrel/Clopidogrel_Jung2024_reference/Clopidogrel_Jung2024_reference_modelica.zip" download>Clopidogrel_Jung2024_reference_modelica.zip</a> <span class="pk-size">(5.5 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_clopidogrel/Clopidogrel_Jung2024_reference/Clopidogrel_Jung2024_reference_fmi.zip" download>Clopidogrel_Jung2024_reference_fmi.zip</a> <span class="pk-size">(5.0 kB)</span><br><a href="models/fmu/PK_3M_3C.fmu" download>PK_3M_3C.fmu</a> <span class="pk-size">(1.4 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_clopidogrel/Clopidogrel_Jung2024_reference/Clopidogrel_Jung2024_reference_matlab.zip" download>Clopidogrel_Jung2024_reference_matlab.zip</a> <span class="pk-size">(4.0 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_clopidogrel/Clopidogrel_Jung2024_reference/Clopidogrel_Jung2024_reference_sbml.zip" download>Clopidogrel_Jung2024_reference_sbml.zip</a> <span class="pk-size">(3.6 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_clopidogrel/Clopidogrel_Jung2024_reference/Clopidogrel_Jung2024_reference_cellml.zip" download>Clopidogrel_Jung2024_reference_cellml.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_clopidogrel/Clopidogrel_Jung2024_reference/Clopidogrel_Jung2024_reference_nlmixr2.zip" download>Clopidogrel_Jung2024_reference_nlmixr2.zip</a> <span class="pk-size">(2.5 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_3M_3C.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 705.6 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 7.5e-05 | kg |
| input | model | `CL1` | 0.0001029 | m3/s |
| input | model | `CLm1` | 2.062e-05 | m3/s |
| input | model | `CLm2` | 2.013e-06 | m3/s |
| input | model | `MW` | 0.3218 |  |
| input | model | `MW_m1` | 0.3558 |  |
| input | model | `MW_m2` | 0.3078 |  |
| input | model | `Vd1` | 1.464 |  |
| input | model | `Vd1m1` | 0.05145 | m3 |
| input | model | `Vd1m2` | 0.01734 | m3 |
| input | model | `Vd2` | 1.464 |  |
| input | model | `Vd2m2` | 0.05189 |  |
| input | model | `Vd3` | 2.824 |  |
| input | model | `ka` | 0.005456 | 1/s |
| input | model | `q12` | 0.0002349 |  |
| input | model | `q1_m11` | 0.0003086 | m3/s |
| input | model | `q1_m21` | 0.00216 | m3/s |
| input | model | `q21` | 0.0002349 |  |
| input | model | `q23` | 0.0001633 |  |
| input | model | `q32` | 0.0001633 |  |
| input | model | `qm21_m22` | 1.243e-06 |  |
| input | model | `qm22_m21` | 1.243e-06 |  |
| output | concentration | `central.C` |  | kg/m3 |
| output | concentration | `C_M1` |  | kg/m3 |
| output | concentration | `C_M2` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_3M_3C`, compiled by OpenModelica Compiler OpenModelica 1.26.7.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- Parent–metabolite exports (MATLAB, SBML, CellML) are checked against OpenModelica, Octave and roadrunner to 1e-5 in the generator's test suite (`test/test_three_m_formats.py`).

## How to cite

**Source paper** (the parameters are its): Jung YS, Jin BH, Park MS, Kim CO, Chae D. Population pharmacokinetic-pharmacodynamic modeling of clopidogrel for dose regimen optimization based on CYP2C19 phenotypes: A proof of concept study. CPT: pharmacometrics & systems pharmacology 13(1):29–40 (2024). [doi:10.1002/psp4.13053](https://doi.org/10.1002/psp4.13053)

**This record:** Pharmacolibrary, model `Clopidogrel_Jung2024_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_clopidogrel/Clopidogrel_Jung2024_reference>

```bibtex
@misc{pharmacolibrary_ClopidogrelJung2024reference,
  title  = {{Pharmacolibrary model Clopidogrel_Jung2024_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_clopidogrel/Clopidogrel_Jung2024_reference},
  note   = {Parameters from doi:10.1002/psp4.13053},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 75 mg, single dose, first-order absorption into a hepatic compartment first (first pass) (ka 19.6 /h, lag 11.8 min, F 1). Dose in the paper: 75 mg.

<dbs-fmusim paramsurl="drugs/drug_clopidogrel/Clopidogrel_Jung2024_reference/Clopidogrel_Jung2024_reference_params.json" metaurl="assets/fmu/PK_3M_3C.vr.json" wasmurl="assets/fmu/PK_3M_3C.js" controlsurl="drugs/drug_clopidogrel/Clopidogrel_Jung2024_reference/Clopidogrel_Jung2024_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_3M_3C` · parameters `Clopidogrel_Jung2024_reference_params.json` · controls `Clopidogrel_Jung2024_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bclopidogrel%5D%20Clopidogrel_Jung2024_reference&amp;body=Drug%3A%20clopidogrel%0ARecord%3A%20Clopidogrel_Jung2024_reference%0APaper%3A%20Jung_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_clopidogrel%2FClopidogrel_Jung2024_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-20 05:52 UTC</sub>
