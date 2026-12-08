<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01E&quot;,&quot;href&quot;:&quot;atc/L01E.md&quot;},{&quot;label&quot;:&quot;lapatinib&quot;}]"></div>

# lapatinib

- **generic name:** lapatinib
- **ATC codes:** `L01EH01`
- **DrugBank:** [DB01259](https://go.drugbank.com/drugs/DB01259) · **PubChem:** [CID 208908](https://pubchem.ncbi.nlm.nih.gov/compound/208908)
- **molar mass:** 581.058 g/mol (C29H26ClFN4O4S) — DrugBank
- **groups:** approved, investigational

## About

Lapatinib is a dual tyrosine kinase inhibitor used to treat HER2-positive breast cancer. It is given orally as a tablet. The drug is authorised in the European Union.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q420323](https://www.wikidata.org/wiki/Q420323), [Wikipedia](https://en.wikipedia.org/wiki/Lapatinib?oldid=1358386166) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| lapatinib | parent | 581.058 | C29H26ClFN4O4S | DrugBank | [208908](https://pubchem.ncbi.nlm.nih.gov/compound/208908) | Qi_2023, Wan_2025, Zhang_2011_PAGE_2 |

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">10</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">100</text><text x="184" y="34.0" font-size="11" text-anchor="end">Qi_2023 · CL/F</text><circle cx="392.9" cy="30.0" r="4" fill="#ef6c00"><title>Qi_2023 · CL/F: 38 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Zhang_2011_PAGE_2 · CL/F</text><circle cx="401.5" cy="46.0" r="4" fill="#ef6c00"><title>Zhang_2011_PAGE_2 · CL/F: 40.2 L/h</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Qi_2023_reference](drugs/drug_lapatinib/Lapatinib_Qi2023_reference.md) | — | 1-compartment (no model) | 1 | Qi T et al., Dissecting sources of variability in pa…, European journal of pharmac… (2023) | [10.1016/j.ejps.2023.106467](https://doi.org/10.1016/j.ejps.2023.106467) |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states fnor, finj1, finj2, finj3, mmp, atp, a…</sub> | [Wan_2025_nlmixr2lib_qsp](drugs/drug_lapatinib/Lapatinib_Wan2025_nlmixr2lib_qsp.md) | — | nonlinear / manual (no model) | 0 | Wan (2025) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q88 — no SI value to build from</sub> | [Zhang_2011_PAGE_2_reference](drugs/drug_lapatinib/Lapatinib_Zhang2011_reference.md) | — | 2-compartment (no model) | 6 | Jianping Zhang et al., Population Pharmacokinetics of Lapatini…, PAGE (2011) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Rezai_2011_reference](drugs/drug_lapatinib/Lapatinib_Rezai2011_reference.md) | — | 1-compartment (no model) | 0 | Rezai K et al., Pharmacokinetic evaluation of the vinor…, Cancer chemotherapy and pha… (2011) | [10.1007/s00280-011-1650-8](https://doi.org/10.1007/s00280-011-1650-8) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Hernández-Valencia_2025_Cell_viability](drugs/drug_lapatinib/pd_Hern_ndez_Valencia_2025_Cell_viability.md) | Cell viability ← Lapatinib · direct sigmoid Emax (Hill) effect | — | Hernández-Valencia J et al., Lapatinib-Resistant HER2+ Breast Cancer…, International journal of mo… (2025) | [10.3390/ijms26083763](https://doi.org/10.3390/ijms26083763) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">in vitro</span> | [Leis-Filho_2021_cell_proliferation](drugs/drug_lapatinib/pd_Leis_Filho_2021_cell_proliferation.md) | cell proliferation ← lapatinib · inhibition effect | — | Leis-Filho AF et al., Effects of Lapatinib on HER2-Positive a…, Pharmaceutics (2021) | [10.3390/pharmaceutics13060897](https://doi.org/10.3390/pharmaceutics13060897) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">in vitro</span> | [Sanachai_2022_3CLpro](drugs/drug_lapatinib/pd_Sanachai_2022_3CLpro.md) | 3CLpro inhibition ← lapatinib · inhibition effect | — | Sanachai K et al., Identification of repurposing therapeut…, PloS one (2022) | [10.1371/journal.pone.0269563](https://doi.org/10.1371/journal.pone.0269563) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Sornprasert_2025_viral_production_DENV_2](drugs/drug_lapatinib/pd_Sornprasert_2025_viral_production_DENV_2.md) | viral production (DENV 2) ← Lapatinib · direct sigmoid Emax (Hill) effect | — | Sornprasert S et al., Effects of the fatty acid synthase inhi…, Scientific reports (2025) | [10.1038/s41598-025-95346-7](https://doi.org/10.1038/s41598-025-95346-7) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Sornprasert_2025_viral_production_ZIKV](drugs/drug_lapatinib/pd_Sornprasert_2025_viral_production_ZIKV.md) | viral production (ZIKV) ← Lapatinib · direct sigmoid Emax (Hill) effect | — | Sornprasert S et al., Effects of the fatty acid synthase inhi…, Scientific reports (2025) | [10.1038/s41598-025-95346-7](https://doi.org/10.1038/s41598-025-95346-7) |

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">in vitro</span> | **EGFR** | `Q322` · IC50 | target | [Huang_2020](drugs/drug_lapatinib/pgx_Huang_2020_EGFR_Q322.md) | Huang LC et al., Quantitative Structure-Mutation-Activit…, BMC bioinformatics (2020) | [10.1186/s12859-020-03842-6](https://doi.org/10.1186/s12859-020-03842-6) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">in vitro</span> | **ABCG2** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | transport | [Inoue_2019](drugs/drug_lapatinib/pgx_Inoue_2019_ABCG2_Q100.md) | Inoue Y et al., Impact of Q141K on the Transport of Epi…, Cells (2019) | [10.3390/cells8070763](https://doi.org/10.3390/cells8070763) |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=lapatinib).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` inhibitor, `ABCG2` transport | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` inhibitor, `ABCG2` transport | DrugBank actor |
| distribution | mammary gland | `ABCG2` transport | PGx paper |
| distribution | placenta | `ABCB1` inhibitor | DrugBank actor |
| distribution | testis | `ABCB1` inhibitor, `ABCG2` transport | DrugBank actor |
| metabolism | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | kidney | `CYP3A5` substrate | DrugBank actor |
| metabolism | liver | `CYP2C19` substrate, `CYP2C8` inhibitor/substrate, `CYP3A4` inhibitor/substrate, `CYP3A5` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` inhibitor/substrate, `CYP3A5` substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `ABCB1` inhibitor | DrugBank actor |
| excretion | liver | `ABCB1` inhibitor, `ABCG2` transport | DrugBank actor |

<sub>Actors without a tissue in the table: EEF2K (inhibitor), EGFR (target), ERBB2 (target), TAP1 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 03:15 | 0:02 | 3/1/0 | 5/0/0 | 0/0/2 | 2,011/148 | einfracz / qwen3.8-27b | 33 | 8/18 | 30/3 | 0 |

## Coverage

- **PubMed hits:** 408 matched, 108 returned
- **screened:** 3  ·  **relevant:** 3
- **records:** 4  ·  extracted 0  ·  needs review 3  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Adediji_2025 | irrelevant | 0 | 0 | The study focuses on the design, synthesis, and antiviral activity of lapatinib analogs, containing no pharmacokinetic disposition parameters for lapatinib. |
| PGx | Adediji_2025 | not_relevant | 0 | 0 | The paper focuses on the design and antiviral activity of lapatinib analogs against SARS-CoV-2, containing no pharmacogenomic data on PK or PD parameters. |
| popPK | Agustina_2021 | irrelevant | 2 | 0 | Lapatinib is used solely as a BCRP inhibitor to study food-derived isoflavone sulfates, with no population PK parameters reported for lapatinib itself. |
| PGx | Agustina_2021 | not_relevant | 0 | 0 | The paper uses lapatinib as a tool to identify BCRP substrates (isoflavones) and does not report pharmacogenomic effects on lapatinib's PK or PD. |
| popPK | Ahmed_2022 | irrelevant | 0 | 0 | Lapatinib is used only as a comparator for in vitro antiproliferative activity (IC50), with no pharmacokinetic parameters reported. |
| PGx | Ahmed_2022 | not_relevant | 0 | 0 | The paper reports the synthesis and antitumor activity of new coumarin/benzofuran compounds and does not investigate pharmacogenomic effects on lapatinib. |
| popPK | Andriamanana_2013 | irrelevant | 1 | 0 | This is an analytical method validation paper for measuring lapatinib in plasma and does not report pharmacokinetic parameter values (CL, V, ka). |
| PGx | Andriamanana_2013 | not_relevant | 0 | 0 | This is a methodology paper describing a simultaneous LC-MS/MS assay for quantifying lapatinib and other TKIs in plasma, with no reported pharmacogenomic effects. |
| popPK | Bachovchin_2019 | irrelevant | 0 | 0 | The paper describes medicinal chemistry and in vitro/animal efficacy studies for trypanocidal analogues, not population pharmacokinetics of lapatinib. |
| PGx | Bachovchin_2019 | not_relevant | 0 | 0 | The paper discusses medicinal chemistry and antitrypanosomal activity, not the effect of genetic variants on the PK/PD of lapatinib. |
| popPK | Bansal_2014 | irrelevant | 0 | 0 | The paper is a review of multifunctional compounds and mentions lapatinib only as an example of a candidate, without providing any pharmacokinetic data or models. |
| PGx | Bansal_2014 | not_relevant | 0 | 0 | The paper is a general review of multifunctional compounds and mentions lapatinib only as an example of a successful candidate, without reporting any pharmacogenomic studies or data. |
| popPK | Becker_2014 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of drug synergy and cell proliferation, containing no pharmacokinetic parameters. |
| PGx | Becker_2014 | not_relevant | 0 | 0 | The paper investigates in vitro drug synergy and protein expression in bladder cancer, but does not report pharmacogenomic effects on PK or PD parameters. |
| popPK | Beretta_2017 | irrelevant | 0 | 0 | The paper is a review of mechanistic interactions between tyrosine kinase inhibitors and ABC transporters, containing no original quantitative pharmacokinetic disposition parameters for lapatinib. |
| PGx | Beretta_2017 | not_relevant | 0 | 0 | The paper is a review of the interaction between various TKIs and ABC transporters (multidrug resistance) and does not report specific pharmacogenomic studies of lapatinib. |
| popPK | Bissada_2019 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of CYP3A-mediated bioactivation using liver microsomes and hepatocytes, reporting no quantitative in vivo pharmacokinetic disposition parameters (CL, V, t1/2) for lapatinib. |
| PGx | Bissada_2019 | not_relevant | 6 | 8 | The study examines the effect of CYP3A5 genotype on lapatinib bioactivation (formation of toxic metabolites) in vitro, rather than reporting a direct pharmacokinetic (e.g., clearance, exposure) or pharmacodynamic parameter change in a clinical or in vivo setting. |
| PGx | Breslin_2017 | not_relevant | 0 | 0 | The paper reports cellular cross-resistance to lapatinib and increased CYP3A4 activity in neratinib-resistant cells, but no gene variant, genotype, or phenotype effect on a lapatinib PK/PD parameter. |
| popPK | Cai_2010 | irrelevant | 0 | 0 | The paper focuses on the discovery and pharmacological activity of a new compound (CUDC-101), using lapatinib only as a comparator in in vitro and in vivo efficacy studies, without reporting any pharmacokinetic parameters for lapatinib. |
| PGx | Cai_2010 | not_relevant | 0 | 0 | The paper reports the discovery and preclinical efficacy of a new multi-target inhibitor (CUDC-101) and does not investigate pharmacogenomic effects on the PK or PD of lapatinib. |
| popPK | Canonici_2019 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of anti-proliferative effects and drug combinations, not a pharmacokinetic study reporting disposition parameters. |
| PGx | Canonici_2019 | not_relevant | 0 | 0 | The paper investigates in vitro combinations of anti-HER2 agents in cell lines and does not report any pharmacogenomic effects (gene variants/genotypes) on lapatinib's PK or PD parameters. |
| popPK | Castellino_2012 | irrelevant | 4 | 2 | The paper reports qualitative mass balance and metabolic pathways (percent dose recovered) but lacks quantitative PK parameters like clearance (CL) or volume (V). |
| PGx | Castellino_2012 | not_relevant | 0 | 0 | The paper describes general pharmacokinetics and metabolism in six healthy volunteers but does not report any analysis linking gene variants or genotypes to PK/PD parameters. |
| popPK | Chan_2017 | irrelevant | 0 | 0 | The paper describes LC/MS/MS methods for cell culture experiments involving NDMT and endoxifen, with no mention of lapatinib or PK parameters. |
| PGx | Chan_2017 | not_relevant | 0 | 0 | The text describes cell culture methods for tamoxifen resistance and LC/MS/MS analysis for other compounds (NDMT, endoxifen, donepezil) with no mention of lapatinib or pharmacogenomic effects on its PK/PD. |
| popPK | Chien_2014 | irrelevant | 2 | 0 | The study reports qualitative plasma concentration observations and efficacy data, but does not report quantitative compartmental PK parameters (CL, V, Q, ka) for lapatinib. |
| PGx | Chien_2014 | not_relevant | 0 | 0 | The study is a Phase I dose-escalation trial that does not report pharmacogenomic associations or genetic variant effects on lapatinib PK/PD parameters. |
| popPK | Cura_2021 | irrelevant | 0 | 0 | The paper is a review discussing genetic polymorphisms and does not report quantitative pharmacokinetic parameters (CL, V, ka) for lapatinib. |
| PGx | Cura_2021 | not_relevant | 4 | 0 | The paper mentions an association between HLA-DQA1*02:01 and liver toxicity with lapatinib, but it is a review summarizing existing evidence without providing specific data tables or fitted quantitative effect sizes for a PK or PD parameter. |
| PGx | Dai_2015 | not_relevant | 0 | 0 | Reports lapatinib-mediated ABCB1 inhibition and altered exposure of paclitaxel/doxorubicin, but no genetic variant, genotype, or phenotype effect on lapatinib PK/PD. |
| popPK | Davies_2012 | irrelevant | 0 | 0 | The paper focuses on the pharmacology of AZD5363 in mice, with lapatinib serving only as a comparator agent for combination therapy in xenografts. |
| PGx | Davies_2012 | not_relevant | 0 | 0 | The paper focuses on AZD5363, not lapatinib, and only briefly mentions lapatinib in the context of a combination study without reporting pharmacogenomic effects on its PK or PD parameters. |
| popPK | Duckett_2010 | irrelevant | 1 | 0 | This is a narrative review of kinase inhibitors that discusses metabolism and mechanisms but does not provide original quantitative population-pharmacokinetic parameter values (CL, V, ka) for lapatinib. |
| PGx | Duckett_2010 | not_relevant | 0 | 0 | The paper is a general review of metabolism and transporters for kinase inhibitors and does not report specific pharmacogenomic effects (gene variants) on lapatinib's PK or PD parameters. |
| popPK | Fontana_2014 | irrelevant | 0 | 0 | The paper is a review of the pathogenesis of drug-induced liver injury and only mentions lapatinib in the context of genetic associations with hepatotoxicity, reporting no pharmacokinetic parameters. |
| PGx | Fontana_2014 | not_relevant | 0 | 0 | The paper discusses the pathogenesis of idiosyncratic liver injury and mentions genetic associations with toxicity, but does not report a pharmacogenomic effect on a specific PK or PD parameter of lapatinib. |
| PGx | García-Lainez_2021 | not_relevant | 0 | 0 | The paper studies lapatinib and metabolite phototoxicity in vitro, but does not assess gene variants, genotypes, or phenotypes affecting a lapatinib PK or PD parameter. |
| popPK | Garrett_2011 | irrelevant | 0 | 0 | The paper focuses on mechanistic signaling pathways (HER3/PI3K/Akt) and antitumor effects, containing no quantitative pharmacokinetic parameters for lapatinib. |
| PGx | Garrett_2011 | not_relevant | 0 | 0 | The paper investigates the mechanism of lapatinib resistance via HER3 upregulation in cellular models, but does not report on how a specific human gene variant or genotype affects the pharmacokinetic or pharmacodynamic parameters of lapatinib. |
| popPK | Gorlick_2009 | irrelevant | 1 | 0 | The study is an in vivo efficacy assessment in mice where lapatinib is the drug under test, but no quantitative pharmacokinetic parameters (CL, V, t1/2, etc.) are reported in the provided evidence. |
| PGx | Gorlick_2009 | not_relevant | 0 | 0 | The paper reports general preclinical pharmacokinetic and pharmacodynamic results in mouse models without investigating gene variant/genotype-dependent effects on lapatinib's PK or PD parameters. |
| popPK | Greshock_2008 | irrelevant | 0 | 0 | The study is a pharmacogenomic analysis of cell line sensitivity using DNA copy number data, reporting no pharmacokinetic parameters such as clearance, volume, or half-life. |
| PGx | Greshock_2008 | not_relevant | 0 | 0 | The study predicts clinical/cell-line sensitivity (outcome) based on genomic markers rather than measuring changes in PK or PD parameters. |
| popPK | Griner_2013 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of trastuzumab resistance, where lapatinib is only mentioned as a comparator agent for cell sensitivity, not the subject of PK analysis. |
| PGx | Griner_2013 | not_relevant | 0 | 0 | The study investigates mechanisms of acquired resistance to trastuzumab and lapatinib in cell lines via adipocytokines, but does not report any pharmacogenomic effect (gene variant/genotype) on PK/PD parameters. |
| popPK | Hardy_2014 | irrelevant | 1 | 0 | The study is an in-vitro mechanistic investigation of hepatotoxicity in HepaRG cells and does not report pharmacokinetic disposition parameters such as clearance, volume of distribution, or population PK model estimates. |
| PGx | Hardy_2014 | not_relevant | 0 | 0 | The study investigates CYP3A4 induction (enzyme activity upregulation) rather than a specific genetic variant or genotype, focusing on hepatotoxicity mechanisms rather than standard PK/PD parameters. |
| popPK | Hefti_2018 | irrelevant | 0 | 0 | The study analyzes outpatient HER2 testing rates and demographics, not the pharmacokinetics of lapatinib. |
| PGx | Hefti_2018 | not_relevant | 0 | 0 | The paper focuses on the utilization rates of HER2 testing in an outpatient population and does not report pharmacogenomic effects on PK or PD parameters of lapatinib. |
| popPK | Hernández-García_2015 | irrelevant | 0 | 0 | no_text gate: only 156 chars of text extracted (&lt; 400) |
| PGx | Hernández-García_2015 | not_relevant | 0 | 0 | The provided text states that no abstract is available, meaning there is no content to evaluate. |
| popPK | Hernández-Valencia_2025 | irrelevant | 0 | 0 | This in-vitro cancer-resistance study reports drug concentrations and IC50 values, not lapatinib disposition parameters. |
| popPK | Herr_2018 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on cancer cell lines and does not contain pharmacokinetic data or disposition parameters for lapatinib. |
| PGx | Herr_2018 | not_relevant | 0 | 0 | The paper investigates the mechanism of drug combination synergy in cell lines and does not report pharmacogenomic effects of human genetic variants on lapatinib's pharmacokinetic or pharmacodynamic parameters. |
| popPK | Ho_2015 | irrelevant | 0 | 0 | The paper describes the mechanism of CYP450 inhibition (mechanism-based inactivation) and is mechanistic/in-vitro in nature, not a pharmacokinetic study reporting quantitative disposition parameters. |
| PGx | Ho_2015 | not_relevant | 1 | 0 | The paper discusses mechanism-based inactivation of CYP450 by lapatinib and notes the importance of genetic polymorphisms for clinical outcomes, but does not report a pharmacogenomic effect of a variant on the PK/PD parameters of lapatinib itself. |
| popPK | Hoshino-Yoshino_2011 | irrelevant | 2 | 0 | The study compares AUC values for multiple kinase inhibitors to estimate dosing based on toxicity, rather than reporting specific quantitative disposition parameters (CL, V, ka, etc.) for lapatinib, and no numeric PK values for lapatinib are present in the text. |
| PGx | Hoshino-Yoshino_2011 | not_relevant | 0 | 0 | The paper analyzes inter-species PK/PD bridging for kinase inhibitors and does not report any pharmacogenomic effects (gene variants) on lapatinib. |
| popPK | Howley_2024 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of lapatinib as an ABCG2 inhibitor for photodynamic therapy, reporting no pharmacokinetic parameters. |
| PGx | Howley_2024 | not_relevant | 4 | 6 | The study reports an association between ABCG2 activity levels and pharmacodynamic response (PpIX/PDT enhancement) in cell lines, but does not provide a fitted effect size for a specific genetic variant on a PK/PD parameter. |
| popPK | Huang_2019 | irrelevant | 0 | 0 | The paper is a computational chemistry study on the hydroxylation/decomposition mechanisms of imidazole intermediates (DFT calculations) and does not report any pharmacokinetic parameters for lapatinib. |
| PGx | Huang_2019 | not_relevant | 0 | 0 | The paper is a computational chemistry study on the CYP-mediated metabolism of lapatinib intermediates, not a pharmacogenomic study. |
| popPK | Hudachek_2013 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of docetaxel and doxorubicin in the presence of lapatinib, not on the disposition parameters of lapatinib itself. |
| PGx | Hudachek_2013 | not_relevant | 0 | 0 | The paper describes a pharmacokinetic drug-drug interaction (lapatinib with docetaxel/doxorubicin) in mice, not the effect of a gene variant on lapatinib's PK/PD. |
| PGx | Huijberts_2020 | not_relevant | 0 | 0 | The study enrolls patients with KRAS-mutant tumors but does not report a genotype-dependent effect on lapatinib pharmacokinetic or pharmacodynamic parameters. |
| popPK | Itamochi_2012 | irrelevant | 0 | 0 | The paper reports an in vitro IC50 value for lapatinib in a cell line, which is a mechanistic/toxicological datum, not a pharmacokinetic parameter (CL, V, ka, etc.). |
| PGx | Itamochi_2012 | not_relevant | 0 | 0 | The paper establishes a cell line and reports an in vitro IC50 value, but does not report a change in PK/PD parameters driven by a specific gene variant or genotype in a clinical or pharmacogenomic context. |
| popPK | Jabbarzadeh_2020 | irrelevant | 0 | 0 | This is a comprehensive review on drug resistance mechanisms in breast cancer and does not report any quantitative pharmacokinetic parameters for lapatinib. |
| PGx | Jabbarzadeh_2020 | not_relevant | 0 | 0 | The paper is a general review of Akt signaling and drug resistance mechanisms in breast cancer; it does not report specific pharmacogenomic variants affecting the PK or PD of lapatinib. |
| popPK | Kaniwa_2013 | irrelevant | 0 | 0 | This is a pharmacogenomics review focusing on genetic markers for adverse drug reactions, not a pharmacokinetic study reporting disposition parameters for lapatinib. |
| PGx | Kaniwa_2013 | not_relevant | 0 | 0 | The paper discusses genetic associations with severe adverse reactions (DILI) for lapatinib, not the effect of gene variants on pharmacokinetic (PK) or pharmacodynamic (PD) parameters like exposure, clearance, or response magnitude. |
| popPK | Koch_2015 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetic parameters of the co-administered drug digoxin to assess drug-drug interactions, not on the disposition parameters of lapatinib itself. |
| PGx | Koch_2015 | not_relevant | 0 | 0 | The study reports a pharmacokinetic drug-drug interaction (lapatinib affecting digoxin), not a pharmacogenomic effect (gene variant affecting lapatinib). |
| popPK | Koch_2017 | irrelevant | 0 | 0 | This study focuses on the pharmacokinetic parameters of the probe drug midazolam to characterize CYP3A4 inhibition by lapatinib, rather than reporting quantitative disposition parameters (CL, V, ka, etc.) for lapatinib itself. |
| PGx | Koch_2017 | not_relevant | 0 | 0 | The study investigates lapatinib-induced CYP3A4 inhibition using midazolam as a probe drug, not the effect of genetic variants on lapatinib's PK/PD parameters. |
| popPK | Korprasertthaworn_2019 | irrelevant | 0 | 0 | The study focuses on in-vitro UGT enzyme inhibition by kinase inhibitors, with no population pharmacokinetic parameters (CL, V, etc.) reported for lapatinib. |
| PGx | Korprasertthaworn_2019 | not_relevant | 0 | 0 | The paper investigates UGT enzyme inhibition by kinase inhibitors but does not report pharmacogenomic effects of genetic variants on lapatinib's PK or PD parameters. |
| popPK | Li_2017 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and exposure-response of T-DM1, with lapatinib serving only as part of the control arm (capecitabine plus lapatinib) and no PK parameters for lapatinib are reported. |
| PGx | Li_2017 | not_relevant | 0 | 0 | The paper discusses the exposure-response relationship for T-DM1 and does not report any gene variant/genotype effect on the PK/PD of lapatinib. |
| popPK | Lin_2014 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and metabolism of allitinib, a structural analog of lapatinib, not lapatinib itself, and no lapatinib PK parameters are reported. |
| PGx | Lin_2014 | not_relevant | 0 | 0 | The paper studies the pharmacokinetics and metabolism of allitinib, not lapatinib, and does not report pharmacogenomic effects. |
| popPK | Liu_2013 | irrelevant | 0 | 0 | This is a Phase II clinical efficacy trial reporting PSA kinetics and tumor markers, containing no pharmacokinetic parameter estimates (e.g., CL, V, ka). |
| PGx | Liu_2013 | not_relevant | 0 | 0 | The study evaluates the clinical efficacy of lapatinib and investigates associations between tumor markers (EGFR expression, Kras mutation) and clinical outcomes (PFS), but does not report how genetic variants affect pharmacokinetic or pharmacodynamic parameters of the drug. |
| PGx | Liu_2022 | not_relevant | 0 | 0 | The paper reports an organoid lapatinib IC50 but does not associate it with a gene variant, genotype, or phenotype. |
| popPK | LoRusso_2011 | irrelevant | 0 | 0 | The paper reviews the pharmacokinetics of T-DM1, with lapatinib only mentioned as a comparator agent and no lapatinib PK parameters reported. |
| PGx | LoRusso_2011 | not_relevant | 0 | 0 | The paper discusses T-DM1 pharmacokinetics and its comparison with lapatinib in clinical trials, but it does not report any pharmacogenomic effects on lapatinib. |
| popPK | Madrid-Paredes_2015 | irrelevant | 0 | 0 | This is a review of biomarkers for resistance to HER2 therapies and contains no pharmacokinetic data for lapatinib. |
| PGx | Madrid-Paredes_2015 | not_relevant | 2 | 1 | This is a review of de novo resistance biomarkers for anti-HER2 therapies in breast cancer, not a study on the pharmacogenomic effect of a variant on lapatinib's PK/PD parameters. |
| popPK | Madrid-Paredes_2015_2 | irrelevant | 0 | 0 | The paper is a review of molecular mechanisms of resistance to HER2-targeted therapy and contains no pharmacokinetic data for lapatinib. |
| PGx | Madrid-Paredes_2015_2 | not_relevant | 1 | 1 | This is a review of resistance mechanisms and biomarkers (e.g., GRB7, EPHAR, SRC) in HER2+ breast cancer and does not report any pharmacokinetic or pharmacodynamic parameters of lapatinib modulated by genetic variants. |
| popPK | Maximiano_2016 | irrelevant | 0 | 0 | The paper is a demographic study about global fertility and mortality trends (GBD 2019) and contains no pharmacokinetic data or mention of the drug lapatinib. |
| PGx | Maximiano_2016 | not_relevant | 0 | 0 | The paper is a demographic analysis for the Global Burden of Disease Study and contains no information regarding lapatinib, pharmacokinetics, pharmacodynamics, or pharmacogenomics. |
| PGx | McCorkle_2021 | not_relevant | 0 | 0 | The paper studies lapatinib inhibition of ABCB1 and its effect on paclitaxel response, not how a genetic variant, genotype, or phenotype changes a lapatinib PK or PD parameter. |
| popPK | Minematsu_2011 | irrelevant | 0 | 0 | The study reports in-vitro transporter inhibition constants (IC50) for lapatinib, not in-vivo pharmacokinetic disposition parameters. |
| PGx | Minematsu_2011 | not_relevant | 2 | 3 | The study investigates drug-transporter interactions (DDI) and compares IC50 values to Cmax for several TKIs including lapatinib, but does not report how a gene variant or genotype changes the PK or PD parameters of lapatinib. |
| popPK | Miners_2017 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic analysis of UGT enzyme inhibition (IC50/Ki) and does not report population pharmacokinetic parameters (CL, V, ka, t1/2) for lapatinib. |
| PGx | Miners_2017 | not_relevant | 0 | 0 | The paper characterizes drug-enzyme interaction (kinase inhibitor inhibition of UGTs), not the effect of a specific human gene variant or genotype on the drug's pharmacokinetic or pharmacodynamic parameters. |
| popPK | Patel_2013 | irrelevant | 0 | 0 | The paper focuses on the repurposing of lapatinib as a scaffold for anti-parasitic drug discovery and does not report pharmacokinetic parameters. |
| PGx | Patel_2013 | not_relevant | 0 | 0 | The paper discusses the repurposing of lapatinib derivatives for trypanosomiasis, not pharmacogenomic effects on human PK/PD parameters. |
| popPK | Puvanenthiran_2016 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of cancer cell sensitivity (IC50 values) and does not report population pharmacokinetic parameters like clearance or volume for lapatinib. |
| PGx | Puvanenthiran_2016 | not_relevant | 0 | 0 | The paper investigates the sensitivity of ovarian cancer cell lines to lapatinib based on protein expression (CD44, HER2) and does not report any pharmacogenomic effects of gene variants on PK or PD parameters. |
| PGx | Radic-Sarikas_2017 | not_relevant | 0 | 0 | The study examines lapatinib inhibition of ABCB1 and its effect on intracellular YM155, not a genetic effect on a lapatinib PK or PD parameter. |
| popPK | Reddy_2017_ACoP | irrelevant | 4 | 0 | Lapatinib is one of eight TKIs used in a PBPK modeling study focused on brain/CSF distribution, and no specific quantitative PK parameters (CL, V, etc.) for lapatinib are provided in the evidence. |
| PGx | Reddy_2017_ACoP | not_relevant | 0 | 0 | The paper reports PK predictions using a PBPK model based on transporter expression (P-gp/BCRP) and passive permeability, but does not investigate specific gene variants or genotypes affecting these parameters. |
| PGx | Rezai_2011 | not_relevant | 0 | 0 | The study evaluates pharmacokinetics and non-genetic covariates (body weight, platelets) or drug interactions, with no mention of gene variants or pharmacogenomics. |
| popPK | Rocha-Lima_2007 | irrelevant | 0 | 0 | This is a clinical review of EGFR-targeted therapies that mentions lapatinib but provides no quantitative pharmacokinetic parameters or data for the drug. |
| PGx | Rocha-Lima_2007 | not_relevant | 0 | 0 | The paper is a general review of EGFR-targeted therapies including lapatinib and does not report specific pharmacogenomic effects on PK or PD parameters. |
| popPK | Sanderson_2014 | irrelevant | 0 | 0 | The paper focuses on the anti-leishmanial activity (efficacy/pharmacodynamics) of lapatinib in in vitro and in vivo models, reporting IC50 and disease burden reduction, but provides no pharmacokinetic parameters (CL, V, t1/2, etc.). |
| PGx | Sanderson_2014 | not_relevant | 0 | 0 | The paper investigates the anti-leishmanial activity of lapatinib but does not report any pharmacogenomic effects on its pharmacokinetic or pharmacodynamic parameters. |
| popPK | Scheffler_2011 | irrelevant | 1 | 0 | The paper is a review that provides only qualitative descriptions of pharmacokinetics (e.g., "large volume of distribution," "low bioavailability") without reporting specific quantitative parameter values (CL, V, ka) or compartmental models. |
| PGx | Scheffler_2011 | not_relevant | 3 | 2 | The paper explicitly states that low bioavailability is "assumed" for lapatinib and identifies PK genetic polymorphisms only for gefitinib and erlotinib, while noting that no relevant effects of genetic factors on lapatinib PK have been reported to date. |
| popPK | Schindler_2018 | irrelevant | 1 | 0 | Lapatinib is only part of the active-control treatment, and no lapatinib disposition parameters are reported. |
| popPK | Schwartz_2016 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the subject drug KW-2450, while lapatinib is only mentioned as a combination agent in a future trial and is not the subject of PK analysis. |
| PGx | Schwartz_2016 | not_relevant | 0 | 0 | The study is a Phase I safety and PK trial of KW-2450 and does not report any data on the impact of genetic variants on lapatinib's pharmacokinetics or pharmacodynamics. |
| popPK | Singla_2020 | irrelevant | 0 | 0 | The paper is a review of the mechanism of action and clinical utility of HER2 TKIs, with no original pharmacokinetic data or numeric parameters for lapatinib. |
| PGx | Singla_2020 | not_relevant | 0 | 0 | The text is a general review of HER2 TKIs and combination therapies, discussing resistance mechanisms and clinical utility, but does not report specific pharmacogenomic variants affecting lapatinib's PK or PD parameters. |
| popPK | Smith_2009 | relevant | 4 | 2 | Reports non-compartmental PK parameters (AUC, Cmax, half-life changes) for lapatinib in humans, but does not explicitly report absolute clearance (CL), volume (V), or absorption rate constant (ka) values as requested for disposition parameters. |
| PGx | Smith_2009 | not_relevant | 0 | 0 | The study examines drug-drug interactions via CYP3A4 modulation, not pharmacogenomic effects of genetic variants on lapatinib pharmacokinetics. |
| popPK | Sornprasert_2025 | irrelevant | 0 | 0 | The study is an in-vitro virology investigation of lapatinib's antiviral activity against Dengue and Zika viruses, reporting EC50 values but not pharmacokinetic parameters. |
| PGx | Sornprasert_2025 | not_relevant | 0 | 0 | The study investigates the antiviral activity and mechanism of action of lapatinib against dengue and Zika viruses, but does not report any pharmacogenomic effects on its pharmacokinetic or pharmacodynamic parameters. |
| popPK | Spraggs_2012 | irrelevant | 0 | 0 | The study focuses on pharmacogenomics and liver injury mechanisms, not pharmacokinetic parameters. |
| PGx | Spraggs_2012 | not_relevant | 1 | 2 | The study reports an association between genotypes (HLA, UGT1A1) and liver injury biomarkers (ALT), not a change in a pharmacokinetic or pharmacodynamic parameter of lapatinib itself. |
| popPK | Strope_2020 | irrelevant | 3 | 8 | Lapatinib is used as a probe drug to evaluate botryllamide G, and the study reports AUC values for lapatinib in mice but lacks a full compartmental PK model (CL, V, ka) for lapatinib itself. |
| PGx | Strope_2020 | not_relevant | 0 | 0 | The study investigates the effect of transporter inhibitors (botryllamide G) on lapatinib PK in mice and uses Abcb1 knockout mice to study transporter biology, but it does not report how a specific human gene variant (e.g., ABCG2 or ABCB1 SNP) modifies the pharmacokinetic or pharmacodynamic parameters of lapatinib, which is required for a pharmacogenomic effect. |
| popPK | Sundby_2015 | irrelevant | 0 | 0 | The study focuses on in vitro ADME profiling of novel pyrrolopyrimidines using lapatinib only as a comparator, with no quantitative PK parameters for lapatinib reported. |
| PGx | Sundby_2015 | not_relevant | 0 | 0 | The paper discusses the pharmacological and ADME profile of novel inhibitors, not the effect of genetic variants on lapatinib's PK or PD. |
| popPK | Taguchi_2015 | irrelevant | 0 | 0 | The paper reports a case of phenytoin intoxication and does not contain any pharmacokinetic parameters for lapatinib. |
| PGx | Taguchi_2015 | not_relevant | 0 | 0 | The paper describes a drug-drug interaction between phenytoin and capecitabine, not a pharmacogenomic effect on lapatinib PK/PD. |
| PGx | Tan_2014 | not_relevant | 0 | 0 | The paper reports drug–drug effects on paclitaxel and lapatinib pharmacokinetics, but no gene variant, genotype, or phenotype effects. |
| popPK | Torka_2014 | irrelevant | 0 | 0 | The paper is a mechanistic in-vitro study investigating combination therapy effects on cell viability, with no pharmacokinetic parameters reported for lapatinib. |
| PGx | Torka_2014 | not_relevant | 0 | 0 | The paper discusses the pharmacodynamic interaction of lapatinib in cell lines but does not report how any gene variant, genotype, or phenotype alters the PK or PD parameters of lapatinib. |
| popPK | Wang_2014 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics and exposure-response of T-DM1 (ado-trastuzumab emtansine), with lapatinib serving only as an active control agent without any PK parameter reporting for lapatinib itself. |
| PGx | Wang_2014 | not_relevant | 0 | 0 | The paper focuses on the exposure-response relationship of T-DM1 (ado-trastuzumab emtansine), not lapatinib, and does not report pharmacogenomic effects. |
| popPK | Wang_2022 | irrelevant | 0 | 0 | The paper is an in-vitro and in-vivo pharmacological study of novel inhibitors, using lapatinib only as a comparator for cytotoxicity, with no pharmacokinetic parameters reported. |
| PGx | Wang_2022 | not_relevant | 0 | 0 | The paper studies novel EGFR/HER2 inhibitors and mentions lapatinib only as a positive control for cytotoxicity, with no analysis of pharmacogenomic effects. |
| popPK | Wellmann_2018 | irrelevant | 0 | 0 | This is a pharmacogenomic review that lists lapatinib only in the context of a germline association (HLA-DQA1) without reporting any quantitative pharmacokinetic disposition parameters. |
| PGx | Wellmann_2018 | not_relevant | 0 | 0 | The paper is a review that lists lapatinib/HLA-DQA1 as an actionable association but does not report specific PK/PD parameter changes or fitted effect sizes in its text. |
| popPK | Whitcher_2011 | irrelevant | 1 | 0 | The study reports quantitative imaging pharmacokinetic parameters (Ktrans) from DCE-MRI rather than systemic disposition parameters (CL, V, t1/2) for the drug lapatinib. |
| PGx | Whitcher_2011 | not_relevant | 0 | 0 | The paper reports population-level pharmacodynamic effects of lapatinib on tumor perfusion (DCE-MRI parameters) but contains no analysis of gene variants, genotypes, or pharmacogenomic influences. |
| popPK | Woodring_2015 | irrelevant | 0 | 0 | The paper is a structure-activity relationship study for anti-parasitic drugs, not a pharmacokinetic study, and reports no PK parameters for lapatinib. |
| PGx | Woodring_2015 | not_relevant | 0 | 0 | The paper focuses on the anti-parasitic activity of lapatinib analogs and does not report pharmacogenomic effects on PK or PD parameters. |
| popPK | Yao_2009 | irrelevant | 0 | 0 | This is a mechanistic in vitro study investigating combination efficacy where lapatinib is used as a comparator agent, not as the subject of a pharmacokinetic analysis. |
| PGx | Yao_2009 | not_relevant | 0 | 0 | The paper investigates the combinatorial efficacy of a PI3K inhibitor with lapatinib in cell cultures and does not report pharmacogenomic effects on lapatinib PK/PD parameters. |
| PGx | Yashiro_2011 | not_relevant | 0 | 0 | The study reports cellular gene-expression changes during lapatinib combination treatment, not a gene variant, genotype, or phenotype effect on a lapatinib PK or PD parameter. |
| PGx | Zhang_2015 | not_relevant | 0 | 0 | The paper studies lapatinib’s inhibition of UGT enzymes and predicted drug–drug interactions, not how a genetic variant, genotype, or phenotype affects lapatinib’s PK or PD. |
| popPK | Zhang_2017 | irrelevant | 0 | 0 | The study focuses on the synthesis and in vitro biological evaluation of novel quinazoline derivatives, using lapatinib only as a reference for docking and binding mode comparison, with no pharmacokinetic data. |
| PGx | Zhang_2017 | not_relevant | 0 | 0 | The paper focuses on the synthesis and in vitro activity of novel quinazoline derivatives, mentioning lapatinib only as a docking reference, and reports no pharmacogenomic data. |
| PGx | Zhang_2017_2 | not_relevant | 0 | 0 | ABCG2 overexpression is studied as a mechanism of resistance to mitoxantrone and topotecan; no pharmacogenomic effect on lapatinib PK or PD is reported. |
| popPK | Zou_2021 | irrelevant | 0 | 0 | The paper reports in-vitro IC50 values for new compounds compared to lapatinib, but contains no pharmacokinetic parameters (CL, V, etc.) for lapatinib. |
| PGx | Zou_2021 | not_relevant | 0 | 0 | The paper reports the synthesis and in vitro anticancer evaluation of new chemical derivatives, with no data on genetic variants or pharmacogenomic effects on PK/PD. |
| popPK | unknown_2014 | irrelevant | 0 | 0 | The paper discusses lapatinib only as a comparator in a clinical trial for trastuzumab emtansine and contains no pharmacokinetic parameters or models for lapatinib. |
| PGx | unknown_2014 | not_relevant | 0 | 0 | The paper discusses the clinical efficacy and safety of trastuzumab emtansine and mentions lapatinib only as a comparator drug, providing no data on pharmacogenomic effects on lapatinib's PK or PD parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blapatinib%5D&amp;body=Drug%3A%20lapatinib%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_lapatinib%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-08 02:23 UTC</sub>
