<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01E&quot;,&quot;href&quot;:&quot;atc/L01E.md&quot;},{&quot;label&quot;:&quot;vandetanib&quot;}]"></div>

# vandetanib

- **generic name:** vandetanib
- **ATC codes:** `L01EX04`, `L01XE`
- **DrugBank:** [DB05294](https://go.drugbank.com/drugs/DB05294) · **PubChem:** [CID 3081361](https://pubchem.ncbi.nlm.nih.gov/compound/3081361)
- **molar mass:** 475.354 g/mol (C22H24BrFN4O2) — DrugBank
- **groups:** approved

## About

Vandetanib is a protein kinase inhibitor antineoplastic agent used to treat thyroid cancer and non-small-cell lung carcinoma. It is administered orally in tablet form. The drug has an authorised product in the European Union.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q7914515](https://www.wikidata.org/wiki/Q7914515), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| vandetanib | parent | 475.354 | C22H24BrFN4O2 | DrugBank | [3081361](https://pubchem.ncbi.nlm.nih.gov/compound/3081361) | Wan_2025, Zhang_2011 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states fnor, finj1, finj2, finj3, mmp, atp, a…</sub> | [Wan_2025_nlmixr2lib_qsp](drugs/drug_vandetanib/Vandetanib_Wan2025_nlmixr2lib_qsp.md) | — | nonlinear / manual (no model) | 0 | Wan (2025) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Zhang_2011_reference](drugs/drug_vandetanib/Vandetanib_Zhang2011_reference.md) | — | 1-compartment (no model) | 2 | Zhang L et al., Pharmacokinetics and tolerability of va…, Clinical therapeutics (2011) | [10.1016/j.clinthera.2011.04.005](https://doi.org/10.1016/j.clinthera.2011.04.005) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">in vitro</span> | [Damaraju_2015_SNBT](drugs/drug_vandetanib/pd_Damaraju_2015_SNBT.md) | sodium-dependent nucleobase transport ← vandetanib · direct sigmoid Emax (Hill) effect | — | Damaraju VL et al., Inhibition of sodium-independent and so…, Cancer chemotherapy and pha… (2015) | [10.1007/s00280-015-2859-8](https://doi.org/10.1007/s00280-015-2859-8) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">in vitro</span> | [Khurana_2014_OATP_1B3_transporter_inhibition](drugs/drug_vandetanib/pd_Khurana_2014_OATP_1B3_transporter_inhibition.md) | OATP-1B3 transporter inhibition ← vandetanib · direct sigmoid Emax (Hill) effect | — | Khurana V et al., Inhibition of OATP-1B1 and OATP-1B3 by…, Drug metabolism and drug in… (2014) | [10.1515/dmdi-2014-0014](https://doi.org/10.1515/dmdi-2014-0014) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 0.99).">in vitro</span> | [Lee_2018_ICa](drugs/drug_vandetanib/pd_Lee_2018_ICa.md) | ICa current ← vandetanib · direct sigmoid Emax (Hill) effect | — | Lee HA et al., Electrophysiological mechanisms of vand…, PloS one (2018) | [10.1371/journal.pone.0195577](https://doi.org/10.1371/journal.pone.0195577) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 0.99).">in vitro</span> | [Lee_2018_IK1](drugs/drug_vandetanib/pd_Lee_2018_IK1.md) | IK1 current ← vandetanib · direct sigmoid Emax (Hill) effect | — | Lee HA et al., Electrophysiological mechanisms of vand…, PloS one (2018) | [10.1371/journal.pone.0195577](https://doi.org/10.1371/journal.pone.0195577) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 0.99).">in vitro</span> | [Lee_2018_IKs](drugs/drug_vandetanib/pd_Lee_2018_IKs.md) | IKs current ← vandetanib · direct sigmoid Emax (Hill) effect | — | Lee HA et al., Electrophysiological mechanisms of vand…, PloS one (2018) | [10.1371/journal.pone.0195577](https://doi.org/10.1371/journal.pone.0195577) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 0.99).">in vitro</span> | [Lee_2018_INa](drugs/drug_vandetanib/pd_Lee_2018_INa.md) | INa current ← vandetanib · direct sigmoid Emax (Hill) effect | — | Lee HA et al., Electrophysiological mechanisms of vand…, PloS one (2018) | [10.1371/journal.pone.0195577](https://doi.org/10.1371/journal.pone.0195577) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 0.99).">in vitro</span> | [Lee_2018_IhERG](drugs/drug_vandetanib/pd_Lee_2018_IhERG.md) | hERG current ← vandetanib · direct sigmoid Emax (Hill) effect | — | Lee HA et al., Electrophysiological mechanisms of vand…, PloS one (2018) | [10.1371/journal.pone.0195577](https://doi.org/10.1371/journal.pone.0195577) |
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 0.99).">human + animal</span> | [Zhang_2021_QT](drugs/drug_vandetanib/pd_Zhang_2021_QT.md) | QT interval ← vandetanib · direct sigmoid Emax (Hill) effect | — | Zhang J et al., Ginsenoside Rg3 Alleviates Antithyroid…, Oxidative medicine and cell… (2021) | [10.1155/2021/3520034](https://doi.org/10.1155/2021/3520034) |

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">human + animal</span> | **ACVR1** | `Q322` · IC50 | target | [Carvalho_2022](drugs/drug_vandetanib/pgx_Carvalho_2022_ACVR1_Q322.md) | Carvalho DM et al., Repurposing Vandetanib plus Everolimus…, Cancer discovery (2022) | [10.1158/2159-8290.CD-20-1201](https://doi.org/10.1158/2159-8290.CD-20-1201) |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=vandetanib).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` inhibitor, `ABCG2` inhibitor | DrugBank actor |
| distribution | blood | `ALB` binder, `ORM1` binder | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` inhibitor, `ABCC1` inhibitor, `ABCG2` inhibitor | DrugBank actor |
| distribution | lung | `ABCC1` inhibitor | DrugBank actor |
| distribution | mammary gland | `ABCG2` inhibitor | DrugBank actor |
| distribution | placenta | `ABCB1` inhibitor | DrugBank actor |
| distribution | testis | `ABCB1` inhibitor, `ABCG2` inhibitor | DrugBank actor |
| metabolism | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | liver | `CYP3A4` substrate, `FMO3` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `ABCB1` inhibitor, `SLC22A2` inhibitor | DrugBank actor |
| excretion | liver | `ABCB1` inhibitor, `ABCG2` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: ACVR1 (target), EGFR (inhibitor), FMO1 (substrate), KDR (inhibitor), PTK6 (inhibitor), RET (inhibitor), TEK (inhibitor), VEGFA (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-24 07:11 | 0:07 | 2/0/0 | 7/1/0 | 0/0/1 | 3,898/195 | einfracz / qwen3.8-27b | 29 | 8/21 | 29/0 | 0 |

## Coverage

- **PubMed hits:** 117 matched, 91 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 2  ·  extracted 0  ·  needs review 2  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdelhameed_2022 | irrelevant | 0 | 0 | The paper describes a chemometric analytical method for quantifying drug concentrations and does not report pharmacokinetic parameters. |
| PGx | Abdelhameed_2022 | not_relevant | 0 | 0 | The paper describes the development of chemometric analytical methods for drug quantification and contains no pharmacogenomic data. |
| popPK | Azzariti_2010 | irrelevant | 0 | 0 | The paper describes in-vitro mechanisms of drug transport and resistance interactions, not population pharmacokinetic parameters for vandetanib. |
| PGx | Azzariti_2010 | not_relevant | 0 | 0 | The paper discusses transporter interactions (BCRP/P-gp) affecting drug accumulation in vitro but does not report genetic variants or population pharmacokinetic/pharmacodynamic changes linked to genotypes. |
| popPK | Beedie_2016 | irrelevant | 0 | 0 | This is a teratology study assessing embryotoxicity and anti-angiogenic effects in chicken and zebrafish, not a pharmacokinetic study reporting disposition parameters. |
| PGx | Beedie_2016 | not_relevant | 0 | 0 | The paper investigates the teratogenic effects of vandetanib in embryo models, not pharmacogenomic variations affecting PK/PD parameters. |
| popPK | Beretta_2017 | irrelevant | 0 | 0 | The paper is a review on the interaction of tyrosine kinase inhibitors with ABC transporters and does not report quantitative pharmacokinetic parameters for vandetanib. |
| PGx | Beretta_2017 | not_relevant | 0 | 0 | The paper is a review of TKI interactions with ABC transporters in cancer cells and does not report human pharmacogenomic effects on vandetanib PK/PD. |
| popPK | Brassard_2012 | irrelevant | 2 | 1 | The paper is a clinical review focusing on the efficacy of vandetanib in medullary thyroid cancer, mentioning only a single half-life value (~120 hours) without other quantitative disposition parameters like clearance, volume, or compartmental modeling. |
| PGx | Brassard_2012 | not_relevant | 0 | 0 | The paper is a clinical review of vandetanib's efficacy and safety in MTC and does not report pharmacogenomic effects (gene variants affecting PK/PD parameters). |
| popPK | Broniscer_2010 | relevant | 8 | 2 | The study is a Phase I PK/PD trial in humans, but the specific numeric PK parameters (CL, V, etc.) are not present in the provided abstract text, likely residing in the full text tables or results section not included in the evidence snippet. |
| PGx | Broniscer_2010 | not_relevant | 0 | 0 | The paper investigates pharmacokinetics and pharmacodynamics in pediatric patients but does not report any analysis of genetic variants or genotypes affecting these parameters. |
| popPK | Bseiso_2016 | irrelevant | 0 | 0 | The paper is a clinical case report describing the therapeutic efficacy of vandetanib in a patient with medullary thyroid carcinoma and Cushing's syndrome, and it does not contain any pharmacokinetic parameter data (e.g., clearance, volume, half-life). |
| PGx | Bseiso_2016 | not_relevant | 0 | 0 | The paper is a case report describing the clinical efficacy of vandetanib in treating medullary thyroid carcinoma with ectopic Cushing's syndrome, with no mention of gene variants, genotypes, or pharmacogenomic analysis affecting PK or PD parameters. |
| popPK | Chheda_2015 | irrelevant | 0 | 0 | The study is a Phase I/II clinical trial focused on maximum tolerated dose and toxicity, and the provided evidence contains no pharmacokinetic disposition parameters (e.g., clearance, volume of distribution) for vandetanib. |
| PGx | Chheda_2015 | not_relevant | 0 | 0 | The paper is a Phase I/II clinical trial evaluating safety and efficacy of a drug combination in glioblastoma; it does not report any pharmacogenomic analysis (genotype/phenotype) affecting PK or PD parameters of vandetanib. |
| popPK | Colombo_2019 | irrelevant | 0 | 0 | The paper is a clinical case series regarding adrenal insufficiency and fatigue side effects, containing no pharmacokinetic parameters. |
| PGx | Colombo_2019 | not_relevant | 0 | 0 | The paper reports on primary adrenal insufficiency as a side effect of vandetanib but contains no data on pharmacogenomics, gene variants, or their influence on PK/PD parameters. |
| popPK | Colombo_2022 | irrelevant | 0 | 0 | This is a clinical management review of adverse events and quality of life for multikinase inhibitors, containing no pharmacokinetic modeling or quantitative disposition parameters (CL, V, etc.). |
| PGx | Colombo_2022 | not_relevant | 0 | 0 | The paper discusses general clinical management and follow-up protocols for thyroid cancer patients treated with multikinase inhibitors, containing no information on genetic variants, genotypes, or pharmacogenomic effects on PK/PD parameters. |
| popPK | Damaraju_2015 | irrelevant | 0 | 0 | The study focuses on in vitro transport inhibition (IC50) of nucleobase transporters by vandetanib and does not report any pharmacokinetic parameters (CL, V, etc.) for the drug. |
| PGx | Damaraju_2015 | not_relevant | 0 | 0 | The paper investigates the inhibition of nucleobase transport by tyrosine kinase inhibitors in cell lines and does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of vandetanib. |
| popPK | Darwish_2024 | irrelevant | 0 | 0 | The paper describes a spectrophotometric assay for quantification of drugs in formulations, not a pharmacokinetic study. |
| PGx | Darwish_2024 | not_relevant | 0 | 0 | The paper describes a chemical spectrophotometric assay for drug quantification and does not report any pharmacogenomic effects on pharmacokinetics or pharmacodynamics. |
| popPK | De_2014 | irrelevant | 1 | 0 | This is a narrative review summarizing previous studies and does not contain original quantitative PK parameter values in the provided text. |
| PGx | De_2014 | not_relevant | 0 | 0 | The paper is a general review of vandetanib's pharmacology and clinical trials for breast cancer, with no specific report on gene variants affecting PK or PD parameters. |
| popPK | Denys_2017 | relevant | 10 | 2 | The study reports PK parameters for vandetanib in swine, but specific numeric values for CL and V are missing from the text (likely in Table 3 not provided) and are not in the supplementary material here; only ranges for Cmax and half-life are present. |
| PGx | Denys_2017 | not_relevant | 0 | 0 | The study is a preclinical animal trial (swine) investigating pharmacokinetics and toxicity, and it does not examine gene variants or pharmacogenomics. |
| popPK | Dunna_2015 | irrelevant | 0 | 0 | The study is an in silico molecular docking and ADMET prediction paper that uses vandetanib only as a query compound for similarity searching, with no experimental pharmacokinetic data. |
| PGx | Dunna_2015 | not_relevant | 0 | 0 | The paper is an in silico drug discovery study screening new compounds against RET/VEGFR2 and does not contain clinical data on gene variants or pharmacogenomics affecting the PK/PD of vandetanib. |
| PGx | Espinoza-Ferrao_2025 | not_relevant | 0 | 0 | Vandetanib is mentioned as a targeted therapy, but no variant or genotype effect on its pharmacokinetic or pharmacodynamic parameters is reported. |
| popPK | Filppula_2014 | irrelevant | 0 | 0 | The study is an in-vitro investigation of CYP enzyme inhibition by kinase inhibitors and reports no pharmacokinetic disposition parameters (CL, V, t1/2, etc.) for vandetanib. |
| PGx | Filppula_2014 | not_relevant | 0 | 0 | The paper reports in vitro CYP inhibition profiles for kinase inhibitors but does not involve pharmacogenomic variants or specific PK/PD effects driven by genotype. |
| popPK | Frampton_2012 | irrelevant | 1 | 0 | This is a clinical trial review focusing on efficacy and safety in medullary thyroid cancer, with no reported pharmacokinetic parameters (CL, V, etc.) or numeric values for vandetanib. |
| PGx | Frampton_2012 | not_relevant | 1 | 0 | The text discusses clinical outcomes (PFS, response rate) and general tolerance, but does not report pharmacokinetic or pharmacodynamic parameter changes driven by specific gene variants or genotypes. |
| popPK | Han_2021 | irrelevant | 1 | 0 | The study is an in-vitro mechanistic investigation of CYP3A4 variants, reporting only intrinsic clearance (CLint) and metabolic rates, not the in-vivo quantitative disposition parameters (CL, V, t1/2) or compartmental models required for population pharmacokinetics. |
| PGx | Han_2021 | not_relevant | 4 | 5 | The study investigates CYP3A4 variants on vandetanib metabolism in vitro using recombinant enzymes, but it does not report pharmacokinetic or pharmacodynamic effects of specific human genotypes (e.g., SNPs like CYP3A4*1/*22) in vivo, nor does it provide fitted pharmacogenomic effect sizes for clinical parameters. |
| popPK | Hegedüs_2012 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on drug-transporter interaction (ABCG2) and does not report population pharmacokinetic parameters or quantitative disposition data for vandetanib. |
| PGx | Hegedüs_2012 | not_relevant | 5 | 5 | The paper describes the biochemical interaction of vandetanib with the ABCG2 transporter in vitro and in cell lines, focusing on drug resistance and transporter inhibition, but does not report on a specific human gene variant/genotype altering a PK or PD parameter in vivo. |
| popPK | Hiraide_2019 | irrelevant | 0 | 0 | The paper describes a clinical observational study of drug interactions (warfarin INR changes) and does not report quantitative pharmacokinetic parameters (CL, V, ka, etc.) for vandetanib. |
| PGx | Hiraide_2019 | not_relevant | 0 | 0 | The paper investigates drug-drug interactions (TKIs and Warfarin) and does not report any pharmacogenomic effects (gene variants/genotypes) on Vandetanib's PK or PD. |
| popPK | Hoffmann_2006 | irrelevant | 0 | 0 | The study is an in-vitro assessment of antiproliferative and antiangiogenic effects, not a pharmacokinetic study, and reports no disposition parameters. |
| PGx | Hoffmann_2006 | not_relevant | 0 | 0 | The paper reports in vitro pharmacodynamic effects of vandetanib on thyroid cancer cell lines but does not involve human gene variants or pharmacogenomics. |
| PGx | Indra_2019 | not_relevant | 0 | 0 | The study characterizes in vitro metabolism by CYP/FMO enzymes but does not test gene variants, genotypes, or phenotypes affecting vandetanib PK or PD. |
| popPK | Jia_2010 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic and cell proliferation study, not a pharmacokinetic study reporting disposition parameters. |
| PGx | Jia_2010 | not_relevant | 0 | 0 | The study investigates the pharmacodynamic effects of vandetanib on imatinib-resistant cancer cell lines, not the effect of a human gene variant or genotype on the drug's PK or PD parameters. |
| popPK | Johansson_2014 | irrelevant | 3 | 0 | The paper reports qualitative findings that vandetanib exposure was unchanged, but does not provide any quantitative PK parameters (CL, V, ka, etc.) for vandetanib in the evidence provided. |
| PGx | Johansson_2014 | not_relevant | 0 | 0 | The study investigates drug-drug interactions with metformin, digoxin, midazolam, omeprazole, and ranitidine, and does not report any pharmacogenomic effects (gene variants) on vandetanib PK/PD. |
| popPK | Jovelet_2013 | irrelevant | 1 | 0 | This is an in-vitro study focusing on cellular resistance and intracellular concentrations, not a population-pharmacokinetic study reporting systemic disposition parameters like CL, V, or Q. |
| PGx | Jovelet_2013 | not_relevant | 4 | 2 | The study investigates pharmacoresistance in cell lines with overexpressed P-gp, not a germline genetic variant or genotype, and lacks quantitative pharmacokinetic effect size estimates. |
| popPK | Karoor_2010 | irrelevant | 2 | 0 | The paper describes a preclinical chemoprevention efficacy study in mice where vandetanib is the test agent; while plasma levels were measured to confirm dosing, no specific quantitative PK parameters (CL, V, t1/2, ka) are reported in the provided evidence. |
| PGx | Karoor_2010 | not_relevant | 0 | 0 | The paper investigates the chemopreventive effects of vandetanib in a murine model and does not report any pharmacogenomic effects on PK or PD parameters. |
| popPK | Khurana_2014 | irrelevant | 0 | 0 | This is an in-vitro mechanistic study measuring transporter inhibition (IC50) and does not report pharmacokinetic parameters such as clearance, volume, or half-life. |
| PGx | Khurana_2014 | not_relevant | 0 | 0 | The paper investigates transporter inhibition (OATP) by vandetanib to predict drug-drug interactions, but does not report the effect of a genetic variant on the PK/PD of vandetanib. |
| popPK | Kim_2019 | irrelevant | 1 | 0 | The study reports brain-to-plasma ratios (Kp,brain) for vandetanib in mice, which are distribution indices but not the requested systemic disposition parameters (CL, V, Q, ka) or compartmental population-PK model parameters. |
| PGx | Kim_2019 | not_relevant | 0 | 0 | The study evaluates brain distribution of vandetanib in mice (wild-type vs transporter-deficient), which is a PK parameter, but it is a pharmacokinetic study in animals, not a human pharmacogenomic study linking a specific gene variant/genotype to a drug's PK/PD parameter. |
| popPK | Kim_2020 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic analysis of P-gp inhibition and cytotoxicity, with no pharmacokinetic parameters reported for vandetanib. |
| PGx | Kim_2020 | not_relevant | 0 | 0 | The paper focuses on the pharmacodynamic sensitization of P-gp overexpressing cells by crizotinib and does not report pharmacogenomic effects on vandetanib's PK/PD. |
| popPK | Kolarik_2019 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of CYP inhibition on ellipticine oxidation, not a population-pharmacokinetic study of vandetanib, and no PK parameters for vandetanib are reported. |
| PGx | Kolarik_2019 | not_relevant | 0 | 0 | The paper investigates the in vitro effect of vandetanib as a CYP inhibitor on the metabolism of ellipticine, not the effect of a gene variant on vandetanib's PK/PD parameters. |
| popPK | Kreisl_2012 | irrelevant | 2 | 0 | The study mentions pharmacokinetics in the abstract but provides no quantitative disposition parameters (CL, V, etc.) in the evidence, focusing primarily on efficacy and safety. |
| PGx | Kreisl_2012 | not_relevant | 0 | 0 | The study reports PK parameters and MTD in a specific clinical population (patients on enzyme-inducing drugs) but does not report any genetic variant, genotype, or phenotype analysis affecting the drug's PK or PD. |
| popPK | Lee_2018 | irrelevant | 0 | 0 | The paper is an in-vitro electrophysiology study investigating the mechanism of vandetanib-induced cardiotoxicity (ion channel block) and does not report pharmacokinetic parameters like clearance or volume of distribution. |
| PGx | Lee_2018 | not_relevant | 0 | 0 | The paper investigates the electrophysiological mechanism of vandetanib cardiotoxicity (ion channel inhibition) in standard cell lines; it does not report any genetic variant/genotype differences affecting PK or PD parameters. |
| popPK | Leow_2023 | irrelevant | 0 | 0 | The study is an in vitro pharmacodynamic and mechanistic investigation of CYP2J2 inhibition and partitioning coefficients, not a pharmacokinetic study reporting disposition parameters like clearance or volume for vandetanib. |
| PGx | Leow_2023 | not_relevant | 0 | 0 | The paper investigates the pharmacological inhibition of CYP2J2 by drugs, not how genetic variants affect the PK/PD of the drugs. |
| popPK | Liu_2011 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of vandetanib's inhibition of paracetamol glucuronidation, containing no pharmacokinetic parameters (CL, V, etc.) for vandetanib. |
| PGx | Liu_2011 | not_relevant | 1 | 2 | The paper investigates drug-drug interactions (inhibition of paracetamol metabolism by TKIs including vandetanib), not the effect of a gene variant/genotype on the pharmacokinetics or pharmacodynamics of vandetanib. |
| popPK | Liu_2017 | irrelevant | 0 | 0 | The paper is a meta-analysis of clinical trials assessing the incidence and risk of rash (adverse event) in NSCLC patients, containing no pharmacokinetic or pharmacodynamic quantitative disposition parameters. |
| PGx | Liu_2017 | not_relevant | 0 | 0 | The paper is a meta-analysis of rash incidence (an adverse drug reaction) and does not investigate genetic variants' effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Lodish_2015 | irrelevant | 0 | 0 | The study focuses on the effect of vandetanib on thyroid hormone levels (TSH, Free T4) and levothyroxine dosing, not on the pharmacokinetic disposition parameters (CL, V, etc.) of vandetanib itself. |
| PGx | Lodish_2015 | not_relevant | 0 | 0 | The paper reports a pharmacodynamic effect (elevated TSH) of vandetanib but does not link this effect to any specific gene variant or genotype. |
| popPK | Luo_2021 | irrelevant | 0 | 0 | The paper focuses on the discovery and optimization of a novel RET inhibitor (Compound 9) and does not report pharmacokinetic parameters for vandetanib, which is only mentioned as a background comparator. |
| PGx | Luo_2021 | not_relevant | 0 | 0 | The paper reports the discovery and optimization of a new RET inhibitor (Compound 9) and mentions vandetanib only as background context; it contains no pharmacogenomic analysis or data on how genetic variants affect vandetanib's PK or PD parameters. |
| popPK | Ly_2017 | irrelevant | 2 | 1 | This is a pharmacokinetic interaction study in transgenic mice using vandetanib as a victim drug to assess DDI magnitude (AUC changes), not a primary study reporting baseline population PK parameters (CL, V, ka) for vandetanib. |
| PGx | Ly_2017 | not_relevant | 0 | 0 | The study evaluates drug-drug interactions using transgenic animal models, not human genetic variants affecting pharmacokinetics. |
| PGx | Martin_2011 | not_relevant | 0 | 0 | Reports CYP3A4 drug–drug interactions, not effects of a gene variant, genotype, or phenotype on vandetanib PK/PD. |
| popPK | Mghwary_2019 | irrelevant | 0 | 0 | The paper is a medicinal chemistry and in vitro pharmacology study reporting on the synthesis and anticancer activity of novel thienopyrimidine derivatives, with no pharmacokinetic data for vandetanib or any other drug. |
| PGx | Mghwary_2019 | not_relevant | 0 | 0 | The paper discusses novel thienopyrimidine derivatives as inhibitors and does not report pharmacogenomic effects on the PK/PD of vandetanib. |
| popPK | Minocha_2012 | irrelevant | 0 | 0 | Vandetanib is used only as an internal standard for the pharmacokinetic study of pazopanib in mice. |
| PGx | Minocha_2012 | not_relevant | 0 | 0 | The paper focuses on the PK of pazopanib in mice and the effect of efflux transporter inhibitors, not on pharmacogenomic effects of vandetanib. |
| popPK | Minocha_2012_2 | irrelevant | 1 | 1 | The study reports relative ratios (brain to plasma) and in-vitro transport data rather than quantitative disposition parameters (CL, V, t1/2) from a PK model. |
| PGx | Minocha_2012_2 | not_relevant | 0 | 0 | The study focuses on transporter inhibition and co-administration effects, not on genetic variants or genotypes affecting pharmacokinetics. |
| popPK | Moshiri_2020 | irrelevant | 0 | 0 | The paper is a virology study investigating the antiviral mechanism of vandetanib against dengue virus in cell cultures and mice, reporting no pharmacokinetic disposition parameters (CL, V, etc.). |
| PGx | Moshiri_2020 | not_relevant | 0 | 0 | The paper investigates the antiviral activity of vandetanib against dengue virus but does not report any pharmacogenomic effects on PK or PD parameters. |
| popPK | Nervo_2025 | irrelevant | 0 | 0 | The paper is a clinical oncology study regarding surgical management and local progression in thyroid cancer patients; it does not report any pharmacokinetic parameters for vandetanib. |
| PGx | Nervo_2025 | not_relevant | 0 | 0 | The paper discusses the management of thyroid cancer patients using lenvatinib or vandetanib but does not report on pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Pathak_2021 | irrelevant | 0 | 0 | The study is a pharmacophore-based drug design and in-vitro synthesis paper where vandetanib is used only as a reference for toxicity comparison, reporting no pharmacokinetic parameters. |
| PGx | Pathak_2021 | not_relevant | 0 | 0 | The paper focuses on the design and activity of new hybrid compounds, without reporting any pharmacogenomic effects on the PK or PD parameters of vandetanib. |
| PGx | Prete_2021 | not_relevant | 0 | 0 | The paper discusses potential drug–drug interactions involving CYP3A4, but reports no gene variant, genotype, or phenotype effect on vandetanib PK or PD. |
| popPK | Puhl_2021 | irrelevant | 1 | 2 | The paper is a mechanistic/efficacy study on antiviral and anti-inflammatory effects, with no original pharmacokinetic parameter estimation for vandetanib; the few PK details cited (e.g., half-life) are general review-level statements, not derived disposition parameters from this study. |
| PGx | Puhl_2021 | not_relevant | 0 | 0 | The paper investigates the antiviral and anti-inflammatory efficacy of vandetanib in a mouse model of SARS-CoV-2 infection and does not report any pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Puhl_2022 | irrelevant | 2 | 0 | The paper is a pharmacodynamic/efficacy study on antiviral activity and cytokine modulation, reporting only general literature PK facts (half-life) without original quantitative PK parameter estimation or models. |
| PGx | Puhl_2022 | not_relevant | 0 | 0 | The paper reports pharmacodynamic effects of vandetanib on cytokines in a mouse model of SARS-CoV-2 but contains no pharmacogenomic analysis (gene variants) affecting PK or PD parameters. |
| popPK | Reinhold_2019 | irrelevant | 0 | 0 | The paper is a bioinformatics study on RNA sequencing data for cancer cell lines and only mentions vandetanib in the context of gene-drug correlation, providing no pharmacokinetic parameters. |
| PGx | Reinhold_2019 | not_relevant | 2 | 0 | The paper is a database release describing RNA-seq data for NCI-60 cell lines; it mentions vandetanib only as one of many gene-drug pairings in the general description of the database, without reporting any specific pharmacogenomic effect on PK/PD parameters. |
| popPK | Sakumoto_2018 | irrelevant | 0 | 0 | This is a study establishing cell lines and screening for drug sensitivity (IC50), not a pharmacokinetic study reporting disposition parameters like clearance or volume for vandetanib. |
| PGx | Sakumoto_2018 | not_relevant | 0 | 0 | The study establishes patient-derived cell lines for clear cell sarcoma and reports general drug sensitivity to vandetanib, but does not report a pharmacogenomic effect where a specific gene variant modifies the drug's PK or PD parameters. |
| popPK | Samadi_2012 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of withanolides where vandetanib serves only as a comparator, and no pharmacokinetic parameters (CL, V, etc.) are reported. |
| PGx | Samadi_2012 | not_relevant | 0 | 0 | The paper investigates the pharmacological effects of novel withanolides in vitro and does not report any pharmacogenomic variations (genotypes) affecting the PK or PD of vandetanib. |
| popPK | Shen_2019 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study focusing on the synthesis and biological evaluation of new VEGFR-2 inhibitors, where vandetanib is used only as a comparator control, with no pharmacokinetic data reported. |
| PGx | Shen_2019 | not_relevant | 0 | 0 | The paper describes the synthesis and biological evaluation of novel VEGFR-2 inhibitors and compares their activity to vandetanib, but does not investigate pharmacogenomic effects on vandetanib's PK or PD parameters. |
| PGx | Shen_2025 | not_relevant | 0 | 0 | The paper studies a luteolin–vandetanib drug interaction, not an effect of a gene variant, genotype, or phenotype on vandetanib PK/PD. |
| popPK | Starenki_2019 | irrelevant | 0 | 0 | This is an in vitro mechanistic study on thyroid cancer cell lines where vandetanib is used only as a comparator drug for efficacy (IC50), with no pharmacokinetic parameters reported. |
| PGx | Starenki_2019 | not_relevant | 0 | 0 | The paper reports IC50 comparisons of a mitochondrial inhibitor vs. vandetanib in cell lines, but does not report how a specific gene variant or genotype changes the pharmacokinetic or pharmacodynamic parameters of vandetanib. |
| popPK | Subbiah_2015 | irrelevant | 0 | 0 | The paper is a clinical case report describing tumor response and qualitative evidence of CNS penetration, but it does not report any quantitative pharmacokinetic parameters (CL, V, Ka, etc.) for vandetanib. |
| PGx | Subbiah_2015 | not_relevant | 0 | 0 | The paper describes a case report of drug efficacy and BBB penetration mechanisms involving transporters, but does not report a specific pharmacogenomic variant affecting a PK/PD parameter of vandetanib. |
| popPK | Tanihara_2021 | irrelevant | 0 | 0 | The study reports in-vitro transporter inhibition kinetics (IC50) rather than systemic pharmacokinetic disposition parameters (CL, V, etc.). |
| PGx | Tanihara_2021 | not_relevant | 0 | 0 | The paper investigates the interaction of vandetanib with a transport protein (hOCT2) in cell lines but does not report any human gene variant or polymorphism affecting the PK or PD of vandetanib. |
| popPK | Tsang_2019 | irrelevant | 0 | 0 | The paper is a review of toxicity management and does not report any pharmacokinetic parameters for vandetanib. |
| PGx | Tsang_2019 | not_relevant | 0 | 0 | The paper is a review on managing toxicities of vandetanib and cabozantinib and does not report any pharmacogenomic effects on PK or PD parameters. |
| popPK | Wang_2016 | irrelevant | 0 | 0 | The study focuses on the synthesis and in vitro antitumor activity of novel compounds, using vandetanib only as a comparator for cytotoxicity, with no pharmacokinetic data. |
| PGx | Wang_2016 | not_relevant | 0 | 0 | The paper reports synthetic chemistry and in vitro antitumor activity of new compounds, with no mention of gene variants or pharmacogenomic effects on vandetanib. |
| popPK | Wang_2020 | irrelevant | 0 | 0 | The study focuses on the mechanism of acquired drug resistance (YAP overexpression) in cell lines and xenografts, reporting IC50 and efficacy data rather than pharmacokinetic disposition parameters. |
| popPK | Wang_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of pralsetinib, not vandetanib. |
| PGx | Wang_2021 | not_relevant | 1 | 10 | The paper investigates the pharmacokinetics of pralsetinib, not vandetanib. |
| popPK | Wang_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of baricitinib, and vandetanib is used only as a competitive inhibitor (probe) to assess transporter interactions, not as the subject drug for PK parameter estimation. |
| PGx | Wang_2022 | not_relevant | 0 | 0 | The study focuses on drug-drug interactions (vandetanib inhibiting OAT3/MATE2-K for baricitinib) and organ impairment, not on how a genetic variant affects the PK/PD of vandetanib. |
| popPK | Wei_2016 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on novel vandetanib analogues, reporting only in vitro IC50 values and molecular docking data, with no pharmacokinetic parameters. |
| PGx | Wei_2016 | not_relevant | 0 | 0 | The paper is about the chemical synthesis of novel vandetanib analogues and their in vitro pharmacological activities, not about pharmacogenomics or the effect of genetic variants on drug pharmacokinetics or pharmacodynamics. |
| popPK | Yang_2019 | irrelevant | 0 | 0 | The study focuses on binding affinity (IC50) and PET imaging of a vandetanib derivative, not pharmacokinetic parameters like clearance or volume. |
| PGx | Yang_2019 | not_relevant | 0 | 0 | The paper focuses on the structural design of multivalent ligands for high-affinity binding to VEGFR and does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of vandetanib. |
| PGx | Zhang_2011 | not_relevant | 0 | 0 | The study compares pharmacokinetics between Chinese, Japanese, and Western populations but does not report effects of specific gene variants or genotypes on vandetanib PK/PD parameters. |
| PGx | Zhang_2015 | not_relevant | 0 | 0 | The paper studies vandetanib inhibition of UGT1A9 and potential drug–drug interactions, not effects of genetic variants, genotypes, or phenotypes on vandetanib PK or PD. |
| popPK | Zhang_2021 | irrelevant | 0 | 0 | The study is an electrophysiological investigation of vandetanib's effect on hERG channels in rabbit hearts and cell lines, reporting channel block metrics and IC50 values rather than pharmacokinetic disposition parameters (CL, V, ka, t1/2). |
| PGx | Zhang_2021 | not_relevant | 0 | 0 | The paper reports a drug-drug interaction (ginsenoside Rg3 and vandetanib) affecting cardiac electrophysiology but does not investigate the impact of a gene variant, genotype, or genotype-dependent phenotype on pharmacokinetics or pharmacodynamics. |
| PGx | Zhao_2022 | not_relevant | 0 | 0 | The paper analyzes transcriptomic signatures associated with aging and vandetanib exposure, not gene-variant effects on vandetanib pharmacokinetic or pharmacodynamic parameters. |
| PGx | Zheng_2009 | not_relevant | 0 | 0 | The study examines transporter overexpression and vandetanib’s in-vitro effects, but does not report a gene variant, genotype, or phenotype changing a vandetanib PK or PD parameter. |
| popPK | Zhou_2016 | irrelevant | 0 | 0 | This is a structure-activity relationship (SAR) and pharmacodynamics study focusing on a novel compound (3k) as an angiogenesis inhibitor; vandetanib is used only as a positive control for biological activity, and no pharmacokinetic parameters for vandetanib are reported. |
| PGx | Zhou_2016 | not_relevant | 0 | 0 | The paper describes a novel drug discovery study (compound 3k) and lacks any data on gene variants, genotypes, or pharmacogenomic effects on PK/PD. |
| popPK | unknown_2016 | irrelevant | 0 | 0 | The paper is a critical review of cabozantinib's benefit-harm profile in thyroid cancer and mentions vandetanib only as a comparator with an unfavorable harm-benefit balance, providing no quantitative pharmacokinetic parameters. |
| PGx | unknown_2016 | not_relevant | 1 | 0 | The text discusses the clinical safety, efficacy, and general pharmacokinetic interactions (CYP3A4/P-gp) of cabozantinib and vandetanib, but does not report any specific gene variant or genotype associated with changes in pharmacokinetic or pharmacodynamic parameters for vandetanib. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bvandetanib%5D&amp;body=Drug%3A%20vandetanib%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_vandetanib%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-11-24 07:10 UTC</sub>
