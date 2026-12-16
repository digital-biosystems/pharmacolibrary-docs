<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Toll-like receptor 9&quot;}]"></div>

# Toll-like receptor 9

- **generic name:** Toll-like receptor 9
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15320](https://go.drugbank.com/drugs/DB15320) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Toll-like_receptor_9">Wikipedia</a></small></p>

## popPK records

_not available_

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 15:12 | 13:34 | 0/0/0 | 0/0/0 | 0/0/0 | 363,215/19,095 | einfracz / qwen3.8-27b | 10 | 7/3 | 10/0 | 0 |

## Coverage

- **PubMed hits:** 142 matched, 135 returned
- **screened:** 10  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Thompson_2009.pdf` | Thompson JA et al., Safety and efficacy of PF-3512676 for t…, Clinical genitourinary canc… (2009) | popPK | 5 | [10.3816/CGC.2009.n.025](https://doi.org/10.3816/CGC.2009.n.025) | [19815483](https://pubmed.ncbi.nlm.nih.gov/19815483) | The study investigates a TLR9 agonist (PF-3512676) rather than the TLR9 receptor itself, and no quantitative PK parameter values are present in the provided evidence. |
| `Vicari_2007.pdf` | Vicari AP et al., Safety, pharmacokinetics and immune eff…, Antiviral therapy (2007) | popPK | 5 |  | [17713157](https://pubmed.ncbi.nlm.nih.gov/17713157) | The study investigates a TLR9 agonist (CPG 10101) rather than a drug specifically targeting TLR9 as a disposition subject, and no quantitative pharmacokinetic values (CL, V, etc.) are present in the provided evidence. |

<sub>queue written 2026-12-12 15:12 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Albiger_2007 | irrelevant | 0 | 0 | The paper describes the role of TLR9 (a receptor) in innate immune responses to bacterial infection in mice, not the pharmacokinetics of a drug. |
| popPK | Andrei_2023 | irrelevant | 0 | 0 | The study is an immunohistochemical analysis of TLR9 expression in tissue and does not report any pharmacokinetic parameters for a drug named toll_like_receptor_9. |
| popPK | Balneger_2021 | irrelevant | 0 | 0 | The paper describes the generation and immunological effect of a CpG-antibody conjugate, not the pharmacokinetics of Toll-like receptor 9 (which is a receptor, not a drug). |
| popPK | Benmohamed_2014 | irrelevant | 0 | 0 | The paper describes immunological host defense in mice and does not treat Toll-like receptor 9 as a drug for pharmacokinetic evaluation. |
| popPK | Bisht_2022 | irrelevant | 0 | 0 | The paper is a review on the medicinal plant liquorice (Glycyrrhiza glabra) and its anti-inflammatory/antiviral properties, with no pharmacokinetic data for the subject drug toll_like_receptor_9. |
| popPK | Bricha_2023 | irrelevant | 0 | 0 | The paper describes a nanovaccine formulation using a TLR9 agonist (CpG) for immunization, not a pharmacokinetic study of toll_like_receptor_9 as a subject drug, and no PK parameters are reported. |
| popPK | Brittain_2026 | irrelevant | 0 | 0 | The paper investigates an immunological combination therapy (methicillin and a TLR9 agonist) for infection and does not report any pharmacokinetic parameters for the receptor or the agonist. |
| popPK | Cacace_2023 | irrelevant | 0 | 0 | The paper investigates the genetic variant and immunological mechanism of Toll-like receptor 9 in Alzheimer's disease, not the pharmacokinetics of a drug named toll_like_receptor_9. |
| PGx | Cacace_2023 | not_relevant | 0 | 0 | The paper investigates the relationship between a TLR9 genetic variant and Alzheimer's disease pathogenesis (genetic association/disease mechanism), not the pharmacokinetics or pharmacodynamics of a drug metabolized or targeted by TLR9. |
| PGx | Chen_2013 | not_relevant | 0 | 0 | The study investigates genetic susceptibility to disease (membranous glomerulonephritis) and disease progression markers, not the pharmacokinetic or pharmacodynamic effects of a specific drug administered to the subjects. |
| popPK | Chen_2026 | irrelevant | 0 | 0 | The paper focuses on the pharmacodynamics and therapeutic mechanism of DNase I and heparin in an arthritis model, with no quantitative pharmacokinetic parameters reported for TLR9. |
| popPK | Chihab_2019 | irrelevant | 0 | 0 | This paper investigates the association between TLR9 genetic polymorphisms and Hepatitis B virus clearance, which is a pharmacogenomic/immunological study rather than a pharmacokinetic study measuring drug disposition parameters. |
| PGx | Chihab_2019 | not_relevant | 1 | 5 | The paper reports a pharmacogenomic effect of TLR9 polymorphisms on HBV viral load and disease progression, which is a disease outcome rather than a pharmacokinetic (PK) or pharmacodynamic (PD) parameter of a specific drug. |
| popPK | Chyuan_2015 | irrelevant | 0 | 0 | This is an immunological study in mice investigating the effect of TNF-alpha blockade on Hepatitis B virus clearance; Toll-like receptor 9 is only mentioned as a pathway involved in viral clearance, not as a drug subject to pharmacokinetic analysis. |
| popPK | Crane_2012 | irrelevant | 0 | 0 | The paper is an immunology study on TLR signaling in mice and contains no pharmacokinetic parameters for toll_like_receptor_9. |
| popPK | Cushen_2022 | irrelevant | 0 | 0 | The paper studies cell-free mitochondrial DNA in preeclampsia and mentions Toll-like receptor 9 (TLR9) only as a component of an in-vitro cell assay, not as a subject drug for pharmacokinetic analysis. |
| PGx | Czerwiński_2019 | not_relevant | 0 | 0 | The paper studies the effects of a TLR9 agonist (tilsolimod) on P450 enzymes, but it does not report how genetic variants (genotypes/phenotypes) alter the PK or PD parameters of TLR9 itself. |
| popPK | De_2025 | irrelevant | 0 | 0 | The paper investigates the role of toll_like_receptor_9 (TLR9) as an immune receptor in host-pathogen interactions, not as a pharmacokinetic drug subject. |
| popPK | Del_2017 | irrelevant | 0 | 0 | The paper investigates the immunological effects of Hepatitis C virus treatment on B cells (specifically TLR9 signaling/anergy) and does not report any pharmacokinetic parameters for toll_like_receptor_9. |
| popPK | Doi_2009 | irrelevant | 0 | 0 | The paper investigates the neuroprotective mechanism of CpG DNA (a TLR9 ligand) on amyloid beta toxicity, not the pharmacokinetics of toll_like_receptor_9 itself. |
| popPK | Du_2026 | irrelevant | 0 | 0 | The study focuses on the therapeutic mechanism of a microbubble targeting Toll-like receptor 9 (TLR9) and does not report pharmacokinetic parameters for TLR9 itself. |
| popPK | Ehrlich_2017 | irrelevant | 0 | 0 | The paper investigates the immunological effects of CpG (a TLR9 ligand) on Leishmania infection and does not report any pharmacokinetic parameters for toll_like_receptor_9. |
| popPK | Fan_2023 | irrelevant | 0 | 0 | The study investigates the association between circulating mitochondrial DNA and cardiovascular disease, and measures TLR9 expression in vitro as a marker of inflammation, not the pharmacokinetics of a drug. |
| popPK | Farahnak_2019 | irrelevant | 0 | 0 | The paper is a review on the immunological role of TLR9 in allergic disorders and contains no pharmacokinetic parameters or quantitative disposition data for the ligand itself. |
| popPK | Feng_2024 | irrelevant | 0 | 0 | The paper describes nanoparticles that inhibit the TLR9 pathway and does not report any pharmacokinetic parameters for TLR9 itself. |
| popPK | Fernandez-Rodriguez_2023 | irrelevant | 0 | 0 | TLR9 is the biological target of the drug, not the subject drug, and no pharmacokinetic parameters are reported for TLR9. |
| popPK | Gambuzza_2011 | irrelevant | 0 | 0 | The paper is a review of TLR biology and therapeutics in multiple sclerosis, containing no pharmacokinetic parameters or models. |
| popPK | Goulopoulou_2016 | irrelevant | 0 | 0 | The paper is a mechanistic study on CpG oligonucleotides and hypertension in rats, not a pharmacokinetic study of toll_like_receptor_9. |
| popPK | Hamel_2021 | irrelevant | 0 | 0 | The paper describes the pathophysiology of rhabdomyolysis and TLR9 activation mechanisms, not the pharmacokinetics of toll_like_receptor_9 (which is a receptor, not a drug). |
| PGx | Hamilos_2014 | not_relevant | 0 | 0 | The paper reviews host-microbial interactions in chronic rhinosinusitis and mentions TLR9 expression levels, but does not report pharmacokinetic or pharmacodynamic parameters of a drug administered to patients, nor does it present a quantitative pharmacogenomic analysis of a drug's response. |
| popPK | Hei_2024 | irrelevant | 0 | 0 | The paper focuses on the therapeutic effects of PEG-PAMAM dendrimers on TLR9 signaling in TMJ OA, not on the pharmacokinetics of TLR9 itself. |
| popPK | Heidari_2022 | irrelevant | 0 | 0 | This is a narrative review on the role of Toll-like receptor 9 in the pathophysiology of Parkinson's disease, containing no pharmacokinetic data for the target. |
| popPK | Henault_2005 | irrelevant | 0 | 0 | The paper is a mechanistic/in-vitro study on TLR9 signaling and ligand binding (EC50), not a pharmacokinetic study of TLR9 as a drug. |
| popPK | Hoxie_2026 | irrelevant | 0 | 0 | The study is an immunology investigation of a vaccine and adjuvant (CpG 1018) in mice, containing no pharmacokinetic modeling or parameters for TLR9. |
| popPK | Huang_2020 | irrelevant | 0 | 0 | This is an immunology/cancer biology study focusing on TLR signaling mechanisms in glioma, not a pharmacokinetic study of a drug named toll_like_receptor_9. |
| popPK | Hula_2026 | irrelevant | 0 | 0 | The study investigates the vascular and inflammatory effects of mitochondrial DNA (mtDNA) and the role of Toll-like receptor 9 (TLR9) as a mediator in rats, but it is not a pharmacokinetic study of TLR9 as a drug; it reports no PK parameters (CL, V, etc.) for TLR9. |
| popPK | Jahanbani_2023 | irrelevant | 0 | 0 | The paper focuses on immunology and macrophage phagocytosis of a bacterium using a TLR9 agonist conjugate, not the pharmacokinetic parameters of TLR9 itself. |
| popPK | Janko_2023 | irrelevant | 0 | 0 | The paper studies neutrophil extracellular traps and mentions TLR9 only as a signaling receptor for NF-kB activation, not as a drug subject to pharmacokinetic analysis. |
| popPK | Jensen_2012 | irrelevant | 0 | 0 | The paper is an immunological study in mice assessing the timing of TLR9 agonist administration for vaccine adjuvant effects, not a pharmacokinetic study with disposition parameters. |
| popPK | Jiang_2008 | irrelevant | 0 | 0 | The study focuses on the immunological function of TLR9 (B-cell response) in HIV infection, not on the pharmacokinetics or disposition parameters of a drug. |
| popPK | Johansson_2024 | irrelevant | 0 | 0 | The study investigates the mechanism of thrombocytopenia induced by CpG oligonucleotides via TLR9, but TLR9 is a biological target/receptor, not the pharmacokinetic subject drug, and no PK parameters are reported. |
| popPK | Khan_2026 | irrelevant | 0 | 0 | The study investigates small-molecule antagonists of TLR9 using in-vitro and computational methods, rather than performing pharmacokinetic profiling of TLR9 itself. |
| popPK | Khorramizadeh_2007 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of TLR9 signaling (apoptosis and MMP-2 activity) and does not report pharmacokinetic parameters. |
| popPK | Kim_2024 | irrelevant | 0 | 0 | The paper studies the immunological function of the TLR9 receptor in influenza infection, not the pharmacokinetics of a drug. |
| popPK | Kim_2025 | irrelevant | 0 | 0 | This is an immunology study investigating TLR9 as a receptor in host response to influenza, not a pharmacokinetic study of TLR9 as a drug. |
| popPK | Kong_2026 | irrelevant | 0 | 0 | The paper describes an immunological mechanism of an antibody conjugate targeting TLR9, not the pharmacokinetic disposition parameters of TLR9 as a subject drug. |
| popPK | Lam_2021 | irrelevant | 0 | 0 | The paper investigates the immunological function of TLR9 on red blood cells (innate immune activation/anemia) rather than the pharmacokinetics of a drug named toll_like_receptor_9. |
| popPK | Lam_2024 | irrelevant | 0 | 0 | The paper investigates the immunological role of TLR9 in sepsis using genetic deletion and mechanistic studies, not pharmacokinetic parameters of a drug named toll_like_receptor_9. |
| popPK | Lam_2024_2 | irrelevant | 0 | 0 | The paper investigates the role of TLR9 in immune response to DNA in sepsis and does not report any pharmacokinetic parameters for a drug. |
| popPK | Lee_2024 | irrelevant | 0 | 0 | The study is a mechanistic immunology paper using TLR9 as a biological target/sensor for polypeptide activity, not a pharmacokinetic study of toll_like_receptor_9 as a drug. |
| popPK | Leichtle_2012 | irrelevant | 0 | 0 | The paper investigates the role of the TLR9 receptor in an infectious disease model, not the pharmacokinetics of a drug. |
| PGx | Lemos_2025 | not_relevant | 0 | 0 | The paper investigates the role of cell-free DNA in cancer cell metabolism and TLR9 activation, but does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Li_2024 | irrelevant | 0 | 0 | The study is an immunological investigation of TLR9 (a receptor protein) in sepsis models, not a pharmacokinetic study of a drug. |
| popPK | Lin_2009 | irrelevant | 0 | 0 | The study investigates the immunological effects of viruses on macrophage expression of toll-like receptor 9 in vitro, containing no pharmacokinetic parameters for TLR9 as a drug. |
| popPK | Liu_2014 | irrelevant | 0 | 0 | The paper is a review discussing the immunological role of TLR9 in IgA nephropathy pathogenesis and contains no pharmacokinetic data or quantitative disposition parameters. |
| PGx | Liu_2026 | not_relevant | 0 | 0 | This is a broad review on mitochondrial cell death in colorectal cancer and does not report specific pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters of TLR9 inhibitors. |
| popPK | Liu_2026_2 | irrelevant | 0 | 0 | The paper describes a nanomedicine strategy using TLR9 as a targeting receptor for NETs clearance in periodontitis, not the pharmacokinetics of TLR9 as a drug. |
| popPK | Liu_2026_3 | irrelevant | 0 | 0 | The paper focuses on a nanomaterial's therapeutic mechanism for airway inflammation involving TLR9 inhibition, not the pharmacokinetics of TLR9 itself. |
| popPK | Lv_2014 | irrelevant | 0 | 0 | The paper investigates the immunological effects of nanoparticles on HBV infection in mice via the TLR9 pathway and does not report any pharmacokinetic parameters for a drug named toll_like_receptor_9. |
| popPK | Martin-Armas_2006 | irrelevant | 0 | 0 | The study is mechanistic/in vitro and focuses on TLR9 as a receptor in mouse liver cells, not as a pharmacokinetic subject drug. |
| popPK | Medina_2023 | irrelevant | 0 | 0 | The paper is a review of Hepatitis C treatments and mentions TLR-9 only in the context of gene polymorphisms and immune response, containing no pharmacokinetic data for TLR9. |
| popPK | Miles_2017 | irrelevant | 0 | 0 | The paper investigates immune tolerance and B cell biology in autoimmune diseases, not the pharmacokinetics of toll_like_receptor_9. |
| popPK | Miyazato_2009 | irrelevant | 0 | 0 | The paper investigates the immunological mechanism of TLR9 activation by Candida DNA in dendritic cells, not the pharmacokinetic disposition of a drug. |
| popPK | Mostafa_2026 | irrelevant | 0 | 0 | The paper studies the effects of a Toll-like receptor 9 agonist (CpG ODN) on prion disease in mice, not the pharmacokinetics of toll_like_receptor_9 (which is a receptor protein, not a drug). |
| popPK | Ng_2020 | irrelevant | 0 | 0 | The study investigates the immunological effects of mesenchymal stromal cells and a TLR9 agonist (CpG) on sepsis outcomes in mice, rather than the pharmacokinetics of a drug named toll_like_receptor_9. |
| popPK | Ng_2023 | irrelevant | 0 | 0 | The paper is an immunological study on trained immunity in mice and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for toll_like_receptor_9 or its agonists. |
| popPK | Nishikawa_2014 | irrelevant | 0 | 0 | The paper studies a DNA hydrogel delivery system and mentions Toll-like receptor 9 (TLR9) as a biological target for immunomodulation, but it is not a pharmacokinetic study of TLR9 and reports no PK parameters for TLR9. |
| popPK | Oliveira_2012 | irrelevant | 0 | 0 | The paper is a review of innate immune signaling pathways and Brucella infection, not a pharmacokinetic study of toll_like_receptor_9. |
| PGx | Oliveira_2013 | not_relevant | 0 | 0 | The paper investigates the association between a TLR9 gene polymorphism and HPV infection outcomes (risk, clearance, persistence), not the pharmacokinetic or pharmacodynamic parameters of a drug. |
| popPK | Paul_2018 | irrelevant | 2 | 0 | The study focuses on the development of TLR9 antagonists and reports in vivo efficacy in mice, but the provided evidence contains no quantitative pharmacokinetic parameter values (CL, V, ka) for the drug candidates or the target itself. |
| popPK | Peluso_2026 | irrelevant | 0 | 0 | The study is an immunological trial regarding HIV control where lefitolimod (a TLR9 agonist) is an adjunct therapy, not the subject of a pharmacokinetic analysis. |
| popPK | Plitas_2008 | irrelevant | 0 | 0 | The paper is an immunological study on Toll-like receptor 9 (TLR9) function in sepsis using mice, not a pharmacokinetic study of a drug named "toll_like_receptor_9". |
| popPK | Puttur_2016 | irrelevant | 0 | 0 | The paper studies the immunological role of Toll-like receptor 9 (TLR9) in viral immunity, not the pharmacokinetics of a drug named toll_like_receptor_9. |
| popPK | Rainsford_2015 | irrelevant | 0 | 0 | The paper is a review of hydroxychloroquine and chloroquine, where toll_like_receptor_9 is only mentioned as a mechanism of action target, not as the subject drug. |
| popPK | Revelo_2016 | irrelevant | 0 | 0 | The paper describes immunological mechanisms of inflammation in mice using Toll-like receptors (TLR9) as biological targets/pathways, not the pharmacokinetics of a drug named 'toll_like_receptor_9'. |
| popPK | Roesel_2020 | irrelevant | 0 | 0 | The paper is a transcriptomic study on insect immunity and mentions Toll-like receptor 9 only as a gene/protein, not as a drug for pharmacokinetic analysis. |
| popPK | Russo_2023 | irrelevant | 0 | 0 | The paper studies a SARS-CoV-2 vaccine and does not report pharmacokinetic parameters for Toll-like receptor 9. |
| PGx | Russo_2023 | not_relevant | 0 | 0 | The paper reports the efficacy of a vaccine containing a TLR9 agonist but does not investigate pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of the target gene. |
| popPK | Sancho-Araiz_2021 | irrelevant | 0 | 0 | The study is a mechanistic tumor growth model in mice and does not report pharmacokinetic parameters for toll_like_receptor_9. |
| PGx | Sato_2012 | not_relevant | 0 | 0 | The study investigates genetic associations with the efficacy of a surgical procedure (tonsillectomy) and steroid therapy, not the pharmacokinetic or pharmacodynamic parameters of a drug where TLR9 is the target. |
| popPK | Scholtzova_2009 | irrelevant | 0 | 0 | The paper is a mechanistic immunology study using a TLR9 ligand to treat Alzheimer's in mice, containing no pharmacokinetic parameters or data for toll_like_receptor_9 as a drug. |
| popPK | Scholtzova_2017 | irrelevant | 0 | 0 | The paper describes the efficacy of a TLR9 agonist (CpG ODN) in treating Alzheimer's pathology in mice, not the pharmacokinetic parameters of the receptor or the drug itself. |
| popPK | Sekheri_2020 | irrelevant | 0 | 0 | The paper investigates the immunological role of TLR9 in inflammation and phagocytosis, containing no pharmacokinetic data, parameters, or models for TLR9 or any other drug. |
| popPK | Sekheri_2022 | irrelevant | 0 | 0 | The paper is an immunological study on TLR9-mediated inflammation and resolution in mice/human cells, containing no pharmacokinetic parameters for TLR9. |
| popPK | Shi_2011 | irrelevant | 0 | 0 | The paper is an immunology study on Pneumocystis infection in mice where TLR-9 is used as a mechanistic ligand (ODN M362), and it contains no pharmacokinetic data or models for toll_like_receptor_9. |
| PGx | Song_2018 | not_relevant | 0 | 0 | The paper reports on an animal model for HLA-B*57:01-mediated abacavir toxicity and does not report pharmacogenomic effects on the PK or PD parameters of Toll-like Receptor 9 itself. |
| popPK | Soto_2020 | irrelevant | 0 | 0 | The paper is a review on dendritic cells and immune response to viruses, focusing on TLR9 as a receptor, not the pharmacokinetics of a drug named toll_like_receptor_9. |
| popPK | Thompson_2009 | irrelevant | 5 | 0 | The study investigates a TLR9 agonist (PF-3512676) rather than the TLR9 receptor itself, and no quantitative PK parameter values are present in the provided evidence. |
| popPK | Tsujihana_2022 | irrelevant | 0 | 0 | The paper investigates the immunological role of CXCL14 and TLR9 in innate immunity, not the pharmacokinetics of a drug named toll_like_receptor_9. |
| popPK | Upasani_2021 | irrelevant | 0 | 0 | The paper is a review on B cell immunology and TLR signaling in viral infections, not a pharmacokinetic study of Toll-like receptor 9 as a drug. |
| popPK | Vicari_2007 | irrelevant | 5 | 0 | The study investigates a TLR9 agonist (CPG 10101) rather than a drug specifically targeting TLR9 as a disposition subject, and no quantitative pharmacokinetic values (CL, V, etc.) are present in the provided evidence. |
| popPK | Vollmer_2004 | irrelevant | 0 | 0 | The paper describes immunological activities of CpG oligodeoxynucleotides related to TLR9 but contains no pharmacokinetic data or quantitative disposition parameters for the receptor or any drug subject. |
| popPK | Wang_2013 | irrelevant | 0 | 0 | The study is a genetic association analysis of a TLR9 promoter polymorphism in Alzheimer's disease, not a pharmacokinetic study of a drug. |
| PGx | Wang_2013 | not_relevant | 0 | 0 | The paper reports an association between a TLR9 variant and Alzheimer's disease risk, not the effect of the variant on the PK or PD parameters of a drug. |
| popPK | Wang_2017 | irrelevant | 0 | 0 | The paper studies the expression of the TLR9 protein as a marker of inflammation in a microbiota transplantation study and does not report pharmacokinetic parameters for a drug. |
| PGx | Wei_2014 | not_relevant | 0 | 0 | The paper reports genetic associations with clinical outcomes (HCV clearance/chronic infection) rather than the effect of a gene variant on the pharmacokinetics or pharmacodynamics of a specific drug. |
| popPK | Weihrauch_2015 | irrelevant | 0 | 0 | The paper describes a Phase I safety and pharmacodynamics study for an immunomodulator (MGN1703), not the pharmacokinetics of toll-like receptor 9 itself, and provides no quantitative PK parameters. |
| popPK | Wu_2012 | irrelevant | 0 | 0 | The paper investigates genetic polymorphisms in the toll_like_receptor_9 gene and their association with viral clearance in patients, not the pharmacokinetic disposition of a drug named toll_like_receptor_9. |
| popPK | Xiong_2026 | irrelevant | 0 | 0 | The paper is a narrative review of DNA nanostructures for cancer immunotherapy and does not report pharmacokinetic parameters for toll_like_receptor_9. |
| popPK | Yamada_2010 | irrelevant | 2 | 1 | The paper studies a TLR9 agonist (PF-3512676), not TLR9 itself, and provides only a mean half-life range without clearances, volumes, or a compartmental model. |
| popPK | Yamazaki_2010 | irrelevant | 0 | 0 | The paper studies immunological signaling mechanisms of TLR9 in B-cells and does not report any pharmacokinetic parameters or drug disposition data. |
| popPK | Yan_2026 | irrelevant | 0 | 0 | The paper is a review of TLR agonists (ligands) rather than a pharmacokinetic study of the toll_like_receptor_9 protein itself, and it contains no quantitative PK parameter values. |
| PGx | Yang_2013 | not_relevant | 2 | 5 | This paper investigates the association between a TLR-9 gene variant and susceptibility to End-Stage Renal Disease (ESRD) and its effect on downstream inflammatory markers (IL-6), rather than the pharmacokinetic or pharmacodynamic parameters of a specific therapeutic drug. |
| popPK | Zeng_2026 | irrelevant | 0 | 0 | The paper describes the immunological mechanism and efficacy of a TLR9 agonist (CpG) in a vaccine context, reporting no pharmacokinetic disposition parameters (CL, V, etc.) for toll_like_receptor_9. |
| popPK | Zhou_2020 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on the antiviral activity of dihydromyricetin via TLR9 suppression, not a pharmacokinetic study of TLR9. |
| popPK | Zinkernagel_2012 | irrelevant | 0 | 0 | The paper is a mechanistic immunology study of TLR9 function in host defense against bacteria, not a pharmacokinetic study of a drug. |
| popPK | van_2016 | irrelevant | 0 | 0 | The paper is an immunology study investigating the role of the Toll-like receptor 9 protein in MRSA pneumonia, not a pharmacokinetic study of a drug named toll_like_receptor_9. |
| popPK | Águila_2026 | irrelevant | 0 | 0 | The paper is a mechanistic study on miR-146a and platelet thrombosis, involving no pharmacokinetic analysis of toll_like_receptor_9. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btoll_like_receptor_9%5D&amp;body=Drug%3A%20toll_like_receptor_9%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_toll_like_receptor_9%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
