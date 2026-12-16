<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Melaleuca alternifolia leaf&quot;}]"></div>

# Melaleuca alternifolia leaf

- **generic name:** Melaleuca alternifolia leaf
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14372](https://go.drugbank.com/drugs/DB14372) · **PubChem:** none

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Korona-Glowniak_2020_urease](drugs/drug_melaleuca_alternifolia_leaf/pd_Korona_Glowniak_2020_urease.md) | urease activity ← tea tree oil · direct sigmoid Emax (Hill) effect | — | Korona-Glowniak I et al., The In Vitro Activity of Essential Oils…, Molecules (Basel, Switzerla… (2020) | [10.3390/molecules25030586](https://doi.org/10.3390/molecules25030586) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 18:53 | 11:31 | 0/0/0 | 1/0/0 | 0/0/0 | 470,242/10,123 | einfracz / qwen3.8-27b | 13 | 1/12 | 13/0 | 0 |

## Coverage

- **PubMed hits:** 57 matched, 54 returned
- **screened:** 13  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_6 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Sankaranarayanan_2026.pdf` | Sankaranarayanan P et al., In vitro and in silico validation of th…, In silico pharmacology (2026) | pd | 5 | [10.1007/s40203-026-00610-x](https://doi.org/10.1007/s40203-026-00610-x) | [41930245](https://www.ncbi.nlm.nih.gov/pubmed/41930245) | metadata signals extractable PD data (IC50) |
| `Boukari_2026.pdf` | Boukari W et al., Broad Spectrum Activities of Essential…, Plant disease (2026) | pd | 4 | [10.1094/PDIS-12-25-2549-RE](https://doi.org/10.1094/PDIS-12-25-2549-RE) | [41975581](https://www.ncbi.nlm.nih.gov/pubmed/41975581) | metadata signals extractable PD data (EC50) |
| `Liu_2025.pdf` | Liu Y et al., High-adhesion antimicrobial composite c…, Food chemistry (2025) | pd | 4 | [10.1016/j.foodchem.2024.142007](https://doi.org/10.1016/j.foodchem.2024.142007) | [39549515](https://www.ncbi.nlm.nih.gov/pubmed/39549515) | metadata signals extractable PD data (EC50) |
| `Liu_2026.pdf` | Liu Y et al., Transforming agricultural waste into in…, Pest management science (2026) | pd | 4 | [10.1002/ps.71328](https://doi.org/10.1002/ps.71328) | [42808653](https://www.ncbi.nlm.nih.gov/pubmed/42808653) | metadata signals extractable PD data (EC50) |
| `Mills_2004.pdf` | Mills C et al., Inhibition of acetylcholinesterase by T…, The Journal of pharmacy and… (2004) | pd | 4 | [10.1211/0022357022773](https://doi.org/10.1211/0022357022773) | [15025863](https://www.ncbi.nlm.nih.gov/pubmed/15025863) | metadata signals extractable PD data (IC50) |
| `Peixoto_2024.pdf` | Peixoto PMC et al., Fungicide potential of citronella and t…, Natural product research (2024) | pd | 4 | [10.1080/14786419.2023.2184358](https://doi.org/10.1080/14786419.2023.2184358) | [36855252](https://www.ncbi.nlm.nih.gov/pubmed/36855252) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-12 18:52 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Al-Zaidi_2026 | irrelevant | 0 | 0 | The paper investigates the antibacterial and cytotoxic effects of tea tree oil (TTO) in vitro, reporting no pharmacokinetic parameters. |
| popPK | Alkhanjaf_2022 | irrelevant | 0 | 0 | The study focuses on the formulation development and antimicrobial efficacy of a gel containing tea tree oil, not the pharmacokinetic parameters of the individual drug substance. |
| popPK | Bisht_2022 | irrelevant | 0 | 0 | The paper is a review of *Glycyrrhiza glabra* (liquorice), which is a different drug from *Melaleuca alternifolia* (tea tree oil), and does not contain pharmacokinetic data for the target drug. |
| popPK | Boukari_2026 | irrelevant | 0 | 0 | The paper studies the antifungal efficacy of essential oils in blueberry plants, not the pharmacokinetics of Melaleuca alternifolia. |
| popPK | Bowler_2010 | irrelevant | 0 | 0 | The paper is a clinical quality improvement study regarding MRSA decolonization and does not report any pharmacokinetic parameters for melaleuca alternifolia leaf. |
| popPK | Chambino_2026 | irrelevant | 0 | 0 | The study is an in vitro antimicrobial assessment of Melaleuca alternifolia oil, with no pharmacokinetic parameters or disposition data reported. |
| popPK | Chou_2025 | irrelevant | 0 | 0 | The paper is a general review on PBPK modeling methods and does not report any specific pharmacokinetic parameters or data for Melaleuca alternifolia leaf. |
| popPK | Civitelli_2014 | irrelevant | 0 | 0 | The study investigates the in vitro antiviral activity of Mentha suaveolens and piperitenone oxide against HSV-1, with tea tree oil only serving as a control, and does not report pharmacokinetic parameters for melaleuca_alternifolia_leaf. |
| popPK | Clemente_2026 | irrelevant | 0 | 0 | The paper studies the chemical composition (GC-MS) and phytotoxicity of essential oils from Melaleuca alternifolia plants, not the pharmacokinetics of a drug. |
| popPK | Dayana_2026 | irrelevant | 0 | 0 | The study focuses on the synthesis and antimicrobial/antioxidant properties of silver nanoparticles, containing no pharmacokinetic data for Melaleuca alternifolia. |
| popPK | Dryden_2004 | irrelevant | 0 | 0 | The paper is a clinical trial evaluating the efficacy of topical tea tree oil for MRSA clearance, not a pharmacokinetic study. |
| popPK | Fu_2026 | irrelevant | 0 | 0 | The paper is a study on single-cell eQTLs in lung cancer and contains no pharmacokinetic data for melaleuca_alternifolia_leaf. |
| popPK | Harmansa_2023 | irrelevant | 0 | 0 | The paper describes the antiparasitic efficacy of tea tree oil against fish parasites, not the pharmacokinetic disposition parameters of the drug in a host organism. |
| popPK | Herdiana_2025 | irrelevant | 0 | 0 | The paper is a review on nanoparticle delivery systems for gout treatment and does not report pharmacokinetic parameters for *Melaleuca alternifolia* leaf. |
| popPK | Ibrahim_2025 | irrelevant | 0 | 0 | The study evaluates the anticancer efficacy of Ailanthus Excelsa nanocarriers, not the pharmacokinetics of melaleuca alternifolia leaf. |
| popPK | Ireland_2012 | irrelevant | 0 | 0 | The study investigates the immunological mechanism of action and cytotoxicity of topically applied tea tree oil in mice, reporting no pharmacokinetic parameters such as clearance, volume of distribution, or half-life. |
| popPK | Jain_2024 | irrelevant | 0 | 0 | The study focuses on antibiotics and other essential oils (eucalyptus, tea tree, etc.) against E. coli, and does not report pharmacokinetic parameters for Melaleuca alternifolia leaf. |
| popPK | Kojima_2011 | irrelevant | 0 | 0 | The study evaluates a diagnostic imaging technique for ocular demodicosis and does not report pharmacokinetic parameters for melaleuca alternifolia. |
| popPK | Korona-Glowniak_2020 | irrelevant | 0 | 0 | The paper is an in vitro study on the antibacterial activity and chemical composition of essential oils, not a pharmacokinetic study of Melaleuca alternifolia. |
| popPK | Li_2016 | irrelevant | 0 | 0 | The study focuses on the antimicrobial efficacy and therapeutic outcomes of tea tree oil in rat pneumonia models, reporting no pharmacokinetic parameters (CL, V, t1/2) for melaleuca alternifolia. |
| popPK | Liu_2025 | irrelevant | 0 | 0 | The paper is a food packaging study on fruit preservation and does not contain pharmacokinetic data for melaleuca alternifolia leaf. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The paper describes the formulation of a tea saponin microcapsule pesticide and reports bioassay data (EC50, mortality), but contains no pharmacokinetic parameters or disposition studies for Melaleuca alternifolia leaf. |
| PGx | Martín-Pérez_2021 | not_relevant | 0 | 0 | The paper evaluates antimicrobial efficacy against Acanthamoeba in vitro and does not report any pharmacogenomic effects or genetic associations with PK/PD parameters. |
| popPK | May_2000 | irrelevant | 0 | 0 | The study is an in-vitro time-kill assay assessing antimicrobial activity and does not report pharmacokinetic parameters. |
| popPK | Mills_2004 | irrelevant | 0 | 0 | The study investigates the in-vitro mechanism of action (acetylcholinesterase inhibition) of Melaleuca oil constituents, not their pharmacokinetic disposition parameters. |
| popPK | Mirza_2013 | irrelevant | 0 | 0 | The paper focuses on the formulation of a gel containing Itraconazole and tea tree oil (melaleuca) for antifungal efficacy, and does not report quantitative population pharmacokinetic parameters for melaleuca. |
| popPK | Mondello_2003 | irrelevant | 0 | 0 | The study reports MICs and efficacy in a rat infection model but provides no pharmacokinetic parameters (CL, V, etc.) for the subject drug. |
| popPK | Mondello_2006 | irrelevant | 0 | 0 | The study evaluates the antifungal efficacy of terpinen-4-ol (a component of *Melaleuca alternifolia*) in a rat infection model and does not report pharmacokinetic parameters (CL, V, t1/2) for the drug itself. |
| popPK | Ning_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of active components in Cyclocarya paliurus leaves, not melaleuca_alternifolia_leaf. |
| popPK | Paduch_2024 | irrelevant | 0 | 0 | The paper is an in vitro study on the cytotoxicity of tea tree oil (melaleuca) on corneal keratocytes and does not report any pharmacokinetic parameters. |
| popPK | Paduch_2026 | irrelevant | 0 | 0 | The paper is an in-vitro cytotoxicity and mechanistic study on human corneal epithelial cells, not a pharmacokinetic study, and contains no PK parameters (CL, V, ka, etc.). |
| popPK | Peixoto_2024 | irrelevant | 0 | 0 | no_text gate: only 203 chars of text extracted (&lt; 400) |
| popPK | Ramadan_2019 | irrelevant | 0 | 0 | The study is an in-vitro cytotoxicity and apoptosis mechanism investigation, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Rathod_2022 | irrelevant | 0 | 0 | This is a clinical trial evaluating the efficacy and safety of essential oil nebulization for COVID-19 symptoms, not a pharmacokinetic study reporting disposition parameters for *Melaleuca alternifolia* leaf. |
| popPK | Sailer_1998 | irrelevant | 0 | 0 | The paper is a review of the clinical use and pharmaceutical aspects of tea tree oil without reporting original quantitative pharmacokinetic parameters. |
| popPK | Salamat_2026 | irrelevant | 0 | 0 | The paper is a review of chitosan-based hydrogels and does not contain any pharmacokinetic data or mention of *Melaleuca alternifolia* leaf. |
| popPK | Sankaranarayanan_2026 | irrelevant | 0 | 0 | no_text gate: only 172 chars of text extracted (&lt; 400) |
| popPK | Schnitzler_2001 | irrelevant | 0 | 0 | The paper reports in-vitro antiviral and cytotoxicity assays, not pharmacokinetic disposition parameters for the drug. |
| popPK | Sharma_2023 | irrelevant | 1 | 0 | The study only mentions a "drug kinetic study" with a qualitative "first-order model" description but provides no quantitative pharmacokinetic parameters (like CL, V, ka, etc.) for the drug in vivo. |
| popPK | Souza_2024 | irrelevant | 0 | 0 | The study investigates the pharmacological effects (cytotoxicity and anti-platelet activity) of gamma-terpinene, a component of Melaleuca alternifolia, rather than the pharmacokinetic parameters of the leaf itself or its specific quantifiable constituents as a drug subject. |
| popPK | Surendran_2021 | irrelevant | 0 | 0 | The paper is a review of β-myrcene, a different drug/compound, and does not contain pharmacokinetic parameters for melaleuca_alternifolia_leaf. |
| popPK | Talath_2026 | irrelevant | 0 | 0 | The paper is a review of natural supplements in breast cancer and does not report pharmacokinetic parameters for melaleuca_alternifolia_leaf. |
| popPK | Taneja_2023 | irrelevant | 0 | 0 | The paper describes a knowledge graph construction for natural product-drug interactions using green tea and kratom as examples; it does not contain pharmacokinetic data for melaleuca_alternifolia_leaf. |
| popPK | Thejas_2024 | irrelevant | 0 | 0 | The study compares Manuka honey (from Leptospermum scoparium) and baby shampoo for nasal douching in sinusitis patients, containing no pharmacokinetic data for Melaleuca alternifolia. |
| PGx | Torres_2019 | not_relevant | 0 | 0 | The paper investigates bacterial resistance mechanisms (proteomics/metabolomics) in Staphylococcus aureus exposed to tea tree oil, not human pharmacogenomics or PK/PD parameters. |
| popPK | Tsao_2010 | irrelevant | 0 | 0 | The study investigates the antimicrobial efficacy of Melaleuca alternifolia concentrate in a mouse model, not its pharmacokinetic disposition parameters. |
| popPK | Villapiano_2026 | irrelevant | 0 | 0 | The paper is a review on food-grade nanoemulsions and does not report pharmacokinetic parameters for melaleuca_alternifolia_leaf. |
| popPK | Xiao_2020 | irrelevant | 0 | 0 | The paper is an in vitro antimicrobial study of essential oils against Staphylococcus aureus and contains no pharmacokinetic data for melaleuca_alternifolia_leaf. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmelaleuca_alternifolia_leaf%5D&amp;body=Drug%3A%20melaleuca_alternifolia_leaf%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_melaleuca_alternifolia_leaf%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
