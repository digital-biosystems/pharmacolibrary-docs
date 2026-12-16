<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Lacticaseibacillus rhamnosus&quot;}]"></div>

# Lacticaseibacillus rhamnosus

- **generic name:** Lacticaseibacillus rhamnosus
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB19282](https://go.drugbank.com/drugs/DB19282) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Lacticaseibacillus_rhamnosus">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Fahmitha_2026_cell_viability](drugs/drug_lacticaseibacillus_rhamnosus/pd_Fahmitha_2026_cell_viability.md) | cell viability ← Lacticaseibacillus rhamnosus GG cell-free supernatant · direct sigmoid Emax (Hill) effect | — | Fahmitha FF et al., In vitro cytotoxic and pro-apoptotic ef…, Frontiers in molecular bios… (2026) | [10.3389/fmolb.2026.1868859](https://doi.org/10.3389/fmolb.2026.1868859) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 12:02 | 27:09 | 0/0/0 | 1/0/0 | 0/0/0 | 1,031,648/23,025 | einfracz / qwen3.8-27b | 31 | 3/28 | 31/0 | 0 |

## Coverage

- **PubMed hits:** 140 matched, 113 returned
- **screened:** 27  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Hamad_2020.pdf` | Hamad GM et al., Commercial probiotic cell-free supernat…, Anaerobe (2020) | pd | 4 | [10.1016/j.anaerobe.2020.102181](https://doi.org/10.1016/j.anaerobe.2020.102181) | [32092413](https://www.ncbi.nlm.nih.gov/pubmed/32092413) | metadata signals extractable PD data (IC50) |
| `Hamme_2009.pdf` | Hamme V et al., Goat whey fermentation by Kluyveromyces…, The Journal of dairy resear… (2009) | pd | 4 | [10.1017/S0022029909990136](https://doi.org/10.1017/S0022029909990136) | [19650957](https://www.ncbi.nlm.nih.gov/pubmed/19650957) | metadata signals extractable PD data (IC50) |
| `Naghdi_2026.pdf` | Naghdi N et al., Probiotic potential and partial charact…, Microbial pathogenesis (2026) | pd | 4 | [10.1016/j.micpath.2025.108168](https://doi.org/10.1016/j.micpath.2025.108168) | [41224157](https://www.ncbi.nlm.nih.gov/pubmed/41224157) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-12 12:01 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abd_2026 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of anticancer activity (cytotoxicity, apoptosis, metabolomics) using cell supernatants, not a pharmacokinetic study of the bacterial drug itself. |
| popPK | Abdel-Nasser_2023 | irrelevant | 0 | 0 | The paper investigates the antifungal activity of metabolites from L. rhamnosus and is not a pharmacokinetic study of the organism itself. |
| popPK | Abou-Taleb_2025 | irrelevant | 0 | 0 | The study focuses on the production and material properties of polylactic acid bioplastic from Lactobacillus rhamnosus, not the pharmacokinetics of the bacterium as a drug. |
| popPK | Ahn_2020 | irrelevant | 0 | 0 | The paper is a meta-analysis of IBD outcomes (colon length, cytokines) in mice, not a pharmacokinetic study reporting disposition parameters for Lactobacillus rhamnosus. |
| popPK | Apan_2026 | irrelevant | 0 | 0 | The paper is a scoping review of dietary supplements in pregnancy and does not contain pharmacokinetic data for Lacticaseibacillus rhamnosus. |
| popPK | Aşık_2026 | irrelevant | 0 | 0 | The study is an in-vitro cytotoxicity and antibacterial assay where L. rhamnosus is used as a test organism to evaluate toothpaste efficacy, not as a subject drug for pharmacokinetic analysis. |
| popPK | Blažíčková_2024 | irrelevant | 0 | 0 | The paper investigates the antibacterial and anticancer effects of thymol derivatives on Lacticaseibacillus rhamnosus in vitro, but does not report any pharmacokinetic parameters (e.g., CL, V, ka) for the bacterium as a drug. |
| popPK | Boyle_2026 | irrelevant | 0 | 0 | The paper is a metabolomic study mapping glucuronidation fingerprints and does not report pharmacokinetic parameters for lacticaseibacillus_rhamnosus. |
| popPK | Buyukeren_2022 | irrelevant | 0 | 0 | This is a clinical microbiology study reporting on the eradication of VRE, not a pharmacokinetic study with quantitative disposition parameters. |
| popPK | Chan_2021 | irrelevant | 0 | 0 | This is an in-vitro bioactivity study of coffee metabolites, not a pharmacokinetic study. |
| popPK | Chatterjee_2027 | irrelevant | 0 | 0 | The study investigates a probiotic-loaded hydrogel for wound healing and reports no pharmacokinetic parameters for the organism. |
| popPK | Cheng_2014 | irrelevant | 0 | 0 | The paper describes a clinical case series for VRE decolonization where lacticaseibacillus rhamnosus is used as a probiotic, with no pharmacokinetic data or quantitative disposition parameters reported. |
| popPK | Debasmita_2023 | irrelevant | 0 | 0 | The paper is a mechanistic/cancer theranostics study focusing on the cytotoxicity of Lactobacillus rhamnosus-based 'bacbots' in cell lines, not a pharmacokinetic study reporting disposition parameters like clearance or volume of distribution. |
| PGx | Debasmita_2023 | not_relevant | 0 | 0 | The paper describes a bacteriotherapy system using L. rhamnosus as a delivery vehicle for methotrexate, but does not investigate how human gene variants affect the PK or PD parameters of the bacterial treatment itself. |
| popPK | Desrouillères_2020 | irrelevant | 0 | 0 | The paper investigates the anticancer efficacy of Lactobacillus rhamnosus cell wall components in vitro, not its pharmacokinetic profile. |
| popPK | EFSA_2026 | irrelevant | 0 | 0 | This is an EFSA safety assessment document regarding Qualified Presumption of Safety status for microorganisms; it does not contain pharmacokinetic data for Lactobacillus rhamnosus. |
| popPK | Etezadinia_2024 | irrelevant | 0 | 0 | The study is an in-vitro investigation of probiotic mouthwash properties and antibacterial effects, not a pharmacokinetic study reporting disposition parameters (CL, V, etc.) for L. rhamnosus. |
| popPK | Fahmitha_2026 | irrelevant | 0 | 0 | The study investigates in vitro cytotoxic and pro-apoptotic effects of L. rhamnosus GG cell-free supernatant on cancer cells, not the pharmacokinetics of the bacteria itself. |
| PGx | Fang_2022 | not_relevant | 0 | 0 | The paper analyzes evolutionary relationships between host genes and oral microbiota composition in cancer, reporting no pharmacokinetic or pharmacodynamic data for L. rhamnosus. |
| popPK | Feng_2026 | irrelevant | 0 | 0 | The study investigates the generation and bioactivity of peptides from fermented hempseed cake, using Lactobacillus rhamnosus only as a fermentation agent rather than as a drug subject for pharmacokinetic analysis. |
| PGx | Ferro_2026 | not_relevant | 0 | 0 | The study investigates the effect of dietary choices on infant gut microbiome composition, not the effect of genetic variants on the pharmacokinetics or pharmacodynamics of Lactobacillus rhamnosus. |
| popPK | Ge_2026 | irrelevant | 0 | 0 | The paper is an oncology study evaluating L. rhamnosus as an oncolytic probiotic (therapeutic agent), not a pharmacokinetic study reporting disposition parameters (CL, V, ka) for the bacterium as a drug subject. |
| popPK | Gill_2001 | irrelevant | 0 | 0 | The paper investigates the immunological effects (phagocytosis, antibody response) of L. rhamnosus HN001 in mice and does not report any pharmacokinetic parameters such as clearance, volume of distribution, or compartmental models. |
| popPK | Gong_2026 | irrelevant | 0 | 0 | The study evaluates immunomodulatory effects and bacterial clearance in an infection model, not the pharmacokinetic disposition parameters of lacticaseibacillus_rhamnosus. |
| popPK | Guarino_2008 | irrelevant | 0 | 0 | The study investigates the in-vitro effect of L. rhamnosus GG on colonic smooth muscle contractility and does not report any pharmacokinetic parameters. |
| popPK | Hamad_2020 | irrelevant | 0 | 0 | The study investigates in vitro antibacterial and antioxidant properties of probiotic supernatants, not the pharmacokinetics of the probiotic organism itself. |
| popPK | Hamme_2009 | irrelevant | 0 | 0 | The paper describes in vitro fermentation and bioactive peptide release, not the pharmacokinetics of Lacticaseibacillus rhamnosus. |
| popPK | He_2010 | irrelevant | 0 | 0 | The study investigates the effects of probiotic fermentation on the functional properties of a plant extract, not the pharmacokinetics of L. rhamnosus. |
| popPK | He_2011 | irrelevant | 0 | 0 | The study focuses on the biological and pharmacological activities of fermented Codonopsis lanceolata using probiotics, not the pharmacokinetics of Lactobacillus rhamnosus. |
| popPK | Hindieh_2022 | irrelevant | 0 | 0 | The study is an in vitro microbiology assay measuring antimicrobial susceptibility (MIC/IC50) of bacteria to lysozyme, not a pharmacokinetic study of the bacteria as a drug. |
| popPK | Hsieh_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug florfenicol, while Lacticaseibacillus rhamnosus is used only as a probiotic co-administration agent to test for drug interactions. |
| popPK | Islam_2022 | irrelevant | 0 | 0 | The paper is a review on immune system measures and medicinal plants for coronavirus infection and contains no pharmacokinetic data for Lacticaseibacillus rhamnosus. |
| popPK | Jach_2026 | irrelevant | 0 | 0 | The paper is a narrative review on the synergistic mechanisms of probiotics and plant bioactives, containing no original pharmacokinetic data or quantitative disposition parameters for Lacticaseibacillus rhamnosus. |
| popPK | Jin_2026 | irrelevant | 0 | 0 | The study is an in vivo efficacy and mechanism study regarding probiotic protection against Salmonella infection in chickens, and does not report pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Karlsson_2012 | irrelevant | 0 | 0 | The study investigates the immunological effects (TLR4 and NF-kappaB activation) of L. rhamnosus in vitro, not its pharmacokinetic disposition. |
| popPK | Kaur_2019 | irrelevant | 0 | 0 | The study is a formulation evaluation focusing on UV protection and physicochemical properties, not on the pharmacokinetic disposition parameters of L. rhamnosus. |
| popPK | Kim_2018 | irrelevant | 0 | 0 | The study reports the pharmacokinetics of acetaminophen, a model drug, while L. rhamnosus is used as a probiotic/co-administered agent, not the subject drug. |
| popPK | Kirjavainen_1999 | irrelevant | 0 | 0 | The study investigates the immunomodulatory effects (lymphocyte proliferation) of Lactobacillus rhamnosus GG in mice, not its pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Kozics_2025 | irrelevant | 0 | 0 | The paper is an in-vitro study of essential oil effects on cell lines and bacteria, containing no pharmacokinetic data for L. rhamnosus. |
| popPK | Lai_2019 | irrelevant | 0 | 0 | The paper investigates the cellular mechanisms of probiotics on autophagy and inflammation in vitro, containing no pharmacokinetic data. |
| popPK | Le_2011 | irrelevant | 0 | 0 | The paper discusses sugar metabolism and virulence in enterobacteria (E. coli), not the pharmacokinetics of Lacticaseibacillus rhamnosus. |
| PGx | Lei_2016 | not_relevant | 0 | 0 | The paper reports the effects of a probiotic (L. rhamnosus GG) on norovirus infection in pigs but contains no pharmacogenomic analysis (gene variant/genotype effects on PK/PD). |
| popPK | Lesniewska_2006 | irrelevant | 0 | 0 | The study investigates the effect of dietary synbiotics (including L. rhamnosus) on intestinal motility and microflora composition, not the pharmacokinetic parameters (CL, V, t1/2) of the bacterium as a drug. |
| PGx | Li_2022 | not_relevant | 0 | 0 | The paper investigates the therapeutic effects of Lacticaseibacillus rhamnosus on hyperuricemia in rats, reporting no association between human gene variants/genotypes and the pharmacokinetic or pharmacodynamic parameters of the probiotic. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper is a mechanistic review of probiotic extracellular vesicles and macrophage immunometabolism, containing no pharmacokinetic parameters or quantitative disposition data for Lactobacillus rhamnosus. |
| popPK | Lin_2020 | irrelevant | 0 | 0 | The paper is a mechanistic/immune response study in mice investigating the effects of probiotics on H. pylori infection and metabolites, not a pharmacokinetic study reporting disposition parameters for L. rhamnosus. |
| popPK | Lin_2026 | irrelevant | 0 | 0 | The study is a mechanistic multi-omics analysis of LGG's protective effects on gut microbiota and host transcriptomics in mice, reporting no pharmacokinetic parameters. |
| popPK | Liu_2021 | irrelevant | 0 | 0 | The study investigates the effect of Lactobacillus rhamnosus on the pharmacokinetics of verapamil (the subject drug), not the PK of Lactobacillus rhamnosus itself. |
| popPK | Lozano_2025 | irrelevant | 0 | 0 | The study investigates the reproductive and neurobehavioral effects of sertraline and probiotics in mice, containing no pharmacokinetic parameters for Lactobacillus rhamnosus. |
| popPK | López_2024 | irrelevant | 0 | 0 | The study evaluates immunological effects (myelopoiesis) of a probiotic in mice, not pharmacokinetic parameters (CL, V, t1/2) of the organism itself. |
| popPK | Ma_2026 | irrelevant | 0 | 0 | The study focuses on the clearance of the pathogen C. auris, and Lactobacillus rhamnosus is only a co-administered probiotic without any pharmacokinetic parameters reported. |
| popPK | Manley_2007 | irrelevant | 0 | 0 | The paper is a clinical trial investigating the clinical efficacy of LGG in clearing vancomycin-resistant enterococci, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Martelli_2027 | irrelevant | 0 | 0 | The study focuses on the antimicrobial and metabolic effects of lactic acid bacteria fermentation extracts on blue crab carapace, not the pharmacokinetics of Lacticaseibacillus rhamnosus itself. |
| popPK | McCallin_2026 | irrelevant | 0 | 0 | The study is a clinical case series on phage therapy and FMT for UTI; *Lacticaseibacillus rhamnosus* is only mentioned as a commensal organism detected in vaginal samples, with no pharmacokinetic data reported for it. |
| popPK | Morakabi_2026 | irrelevant | 0 | 0 | The paper investigates the antimicrobial and antioxidant properties of postbiotics from Lacticaseibacillus rhamnosus in vitro, not the pharmacokinetic disposition of the organism itself. |
| popPK | Muñoz_2024 | irrelevant | 0 | 0 | The paper focuses on the antibiotic lolamicin and its effects on the microbiome, not on the pharmacokinetics of Lacticaseibacillus rhamnosus. |
| popPK | Naghdi_2026 | irrelevant | 0 | 0 | The study characterizes exopolysaccharides and probiotic properties (antibacterial, hemocompatibility) of *Lacticaseibacillus rhamnosus*, but does not report pharmacokinetic disposition parameters (CL, V, ka, t1/2). |
| popPK | Obrador_2026 | irrelevant | 0 | 0 | The paper is a review of radiation countermeasures and does not contain any pharmacokinetic data or mention of Lacticaseibacillus rhamnosus. |
| popPK | Ou_2019 | irrelevant | 0 | 0 | This is a clinical trial evaluating probiotic efficacy for HPV clearance and cervical smear quality, containing no pharmacokinetic data (CL, V, etc.). |
| popPK | Ouwehand_2017 | irrelevant | 0 | 0 | The paper is a review of dose-response relationships for health outcomes (e.g., diarrhea, immune markers) and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for Lacticaseibacillus rhamnosus. |
| popPK | Pagnini_2018 | irrelevant | 0 | 0 | The study investigates mucosal adhesion and anti-inflammatory cytokine modulation of LGG, not pharmacokinetic parameters like clearance, volume, or half-life. |
| popPK | Palma_2018 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the therapeutic efficacy of *Lactobacillus rhamnosus* BMX 54 for HPV infection and bacterial vaginosis, and does not report any pharmacokinetic parameters such as clearance, volume, or half-life for the organism. |
| popPK | Parra_2023 | irrelevant | 0 | 0 | The study investigates neuroprotective and immunomodulatory behavioral effects of probiotics in a Parkinson's disease model, not pharmacokinetic parameters. |
| PGx | Pir_2026 | not_relevant | 0 | 0 | The paper discusses a probiotic used as a suppressor in an animal model but does not report how a specific human gene variant changes the pharmacokinetics or pharmacodynamics of that probiotic. |
| popPK | Ranmeechai_2026 | irrelevant | 0 | 0 | This is an in-vitro fermentation and functional food study focusing on probiotic viability, antimicrobial activity, and antioxidant properties, containing no pharmacokinetic disposition parameters for Lacticaseibacillus rhamnosus. |
| popPK | Rodríguez-Sorrento_2020 | irrelevant | 0 | 0 | The study evaluates the efficacy of a probiotic strain (Lactobacillus rhamnosus HN001) as a treatment for Salmonella infection in pigs, rather than analyzing its pharmacokinetic disposition parameters (CL, V, ka, etc.). |
| popPK | Rosales-Mendoza_2020 | irrelevant | 0 | 0 | The paper is a review on algal biotechnology for antivirals and mentions Lactobacillus rhamnosus only as a host for producing griffithsin, not as a subject for pharmacokinetic study. |
| popPK | Rubin_2022 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the efficacy of Lactobacillus rhamnosus GG in eradicating VRE colonization and does not report any pharmacokinetic parameters. |
| popPK | Rukavishnikov_2023 | irrelevant | 0 | 0 | The study is an in-vitro investigation of the antimicrobial effects of antidepressants on L. rhamnosus, not a pharmacokinetic study of L. rhamnosus itself. |
| popPK | Rupasinghe_2019 | irrelevant | 0 | 0 | The study is an in vitro investigation of the biotransformation of cranberry polyphenols by L. rhamnosus and the cytotoxicity of the resulting metabolites in cancer cells, not a pharmacokinetic study of L. rhamnosus itself. |
| popPK | Sakr_2025 | irrelevant | 0 | 0 | The study is an in-vitro evaluation of functional food properties and enzyme inhibition, reporting no pharmacokinetic parameters (CL, V, ka, etc.) for the organism. |
| popPK | Salimon_2026 | irrelevant | 0 | 0 | The paper is a review on azo-dye adulteration of palm oil and does not involve lacticaseibacillus_rhamnosus pharmacokinetics. |
| popPK | Salva_2017 | irrelevant | 0 | 0 | The paper is a review discussing microbiota and immunobiotics (likely including *L. rhamnosus*) in the context of immunology and granulopoiesis, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, etc.) for the bacteria itself. |
| popPK | Shi_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of glycyrrhetinic acid (a metabolite of glycyrrhizic acid) in rats, using Lacticaseibacillus rhamnosus only as a probiotic intervention to modulate gut microbiota, not as the subject drug. |
| popPK | Shree_2026 | irrelevant | 0 | 0 | The paper describes in-vitro functional characterization (survival, hydrophobicity, inhibition) of probiotic isolates, not pharmacokinetic disposition parameters. |
| popPK | Taglieri_2025 | irrelevant | 0 | 0 | The paper is a review on colorectal organoids and does not contain pharmacokinetic data for lacticaseibacillus_rhamnosus. |
| popPK | Tan_2026 | irrelevant | 0 | 0 | The paper is a review on bacterial extracellular vesicles in aging and does not contain quantitative pharmacokinetic parameters for Lactobacillus rhamnosus. |
| popPK | Tian_2024 | irrelevant | 0 | 0 | The study focuses on the preparation and functional properties of xylooligosaccharides (XOS) and their in-vitro growth effects on probiotics, not the pharmacokinetics of Lactobacillus rhamnosus. |
| popPK | Tkaczenko_2026 | irrelevant | 0 | 0 | The paper is a review of beetroot fermentation and does not report pharmacokinetic parameters for lacticaseibacillus_rhamnosus. |
| popPK | Todorov_2008 | irrelevant | 0 | 0 | The study evaluates probiotic properties and in vitro characteristics (survival, cytotoxicity, adhesion) of lactic acid bacteria from boza, with no pharmacokinetic modeling or quantitative disposition parameters reported. |
| popPK | Tremblay_2021 | irrelevant | 0 | 0 | The study is a microbiological safety and persistence trial for a multi-strain probiotic, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, ka, etc.) for lacticaseibacillus_rhamnosus. |
| popPK | Valentin_2025 | irrelevant | 0 | 0 | The study is an immunological investigation of probiotic effects on immune response and metabolism, not a pharmacokinetic study reporting disposition parameters for lacticaseibacillus_rhamnosus. |
| popPK | Van_2017 | irrelevant | 0 | 0 | The paper describes molecular biology tools (riboswitches) and gene regulation in mycobacteria, not the pharmacokinetics of Lactobacillus rhamnosus. |
| popPK | Ventola_2012 | irrelevant | 0 | 0 | The paper is a mechanistic study on rotavirus infection outcomes (weight, PCR load) and does not report any quantitative pharmacokinetic parameters (CL, V, ka, etc.) for the probiotic. |
| popPK | Vergis_2019 | irrelevant | 0 | 0 | The study evaluates the antimicrobial efficacy of Indolicidin against E. coli, with L. rhamnosus only serving as a control for beneficial flora safety, not as a subject of pharmacokinetic analysis. |
| popPK | Wali_2026 | irrelevant | 0 | 0 | The paper is a narrative review of microbiome mechanisms in breast cancer and does not report any pharmacokinetic parameters (clearance, volume, etc.) for *Lacticaseibacillus rhamnosus*. |
| PGx | Wang_2024 | not_relevant | 0 | 0 | The paper investigates the effect of probiotics on uric acid levels in mice, not how a human genetic variant affects the pharmacokinetic or pharmacodynamic parameters of Lactobacillus rhamnosus. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The study investigates the immunological mechanisms of preterm birth using Lactobacillus rhamnosus culture supernatant as a treatment, but it does not report any pharmacokinetic parameters (e.g., clearance, volume, half-life) for the bacteria itself. |
| popPK | Wasuwanich_2025 | irrelevant | 0 | 0 | This is a clinical case report of an infection (bacteremia/endocarditis) caused by the bacterium Lactobacillus rhamnosus, not a pharmacokinetic study of the organism as a drug. |
| popPK | Wolff_2019 | irrelevant | 0 | 0 | The study evaluates the impact of probiotics on urinary microbiome composition (U/L ratio) and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for Lactobacillus rhamnosus. |
| popPK | Wu_2025 | irrelevant | 0 | 0 | The study focuses on immunological effects and safety (toxicology) rather than pharmacokinetic parameters like clearance or volume. |
| popPK | Xie_2020 | irrelevant | 0 | 0 | This is a behavioral neuroscience study investigating the cognitive and anxiety effects of a probiotic strain in a Parkinson's disease rat model; it does not contain pharmacokinetic or pharmacodynamic data for Lacticaseibacillus rhamnosus. |
| PGx | Xie_2026 | not_relevant | 0 | 0 | The paper describes the engineering of a probiotic strain for dairy fermentation and does not report pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Yang_2023 | irrelevant | 0 | 0 | The paper is an overview of systematic reviews regarding the clinical efficacy of probiotics for diarrhea, containing no pharmacokinetic or disposition parameters. |
| popPK | Yli-Knuuttila_2006 | irrelevant | 0 | 0 | The study investigates bacterial colonization of the oral cavity and does not report quantitative pharmacokinetic parameters (CL, V, ka) for lacticaseibacillus_rhamnosus. |
| popPK | You_2026 | irrelevant | 0 | 0 | The paper is an in silico bioinformatics study on hyperuricemia and TLR4 targets, and does not contain pharmacokinetic data for Lacticaseibacillus rhamnosus. |
| popPK | Yu_2017 | irrelevant | 0 | 0 | The study is a mechanistic immunology investigation in pigs focusing on inflammatory responses and Salmonella clearance, not a pharmacokinetic analysis of Lactobacillus rhamnosus disposition parameters (CL, V, etc.). |
| PGx | Yu_2017 | not_relevant | 0 | 0 | The paper investigates the anti-inflammatory mechanism of Lactobacillus rhamnosus GG in pigs but does not report any human pharmacogenomic variants affecting its PK or PD parameters. |
| popPK | Yuan_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of glycyrrhizic acid (GL) in rats, with Lactobacillus rhamnosus serving only as a comparator strain and not the subject drug. |
| popPK | Zelaya_2015 | irrelevant | 0 | 0 | The study investigates the immunological and protective effects of Lactobacillus rhamnosus against influenza virus in mice, rather than its pharmacokinetic disposition parameters. |
| popPK | Zhang_2019 | irrelevant | 0 | 0 | The study investigates the toxicokinetics of aflatoxin B1 in calves, with Lactobacillus rhamnosus serving only as a co-administered modifier rather than the subject drug for PK parameter modeling. |
| popPK | Zhao_2006 | irrelevant | 0 | 0 | The study measures the susceptibility of Lactobacillus rhamnosus biofilms to traditional Chinese drugs, rather than the pharmacokinetics of L. rhamnosus itself. |
| PGx | Zhao_2022 | not_relevant | 0 | 0 | The paper studies the efficacy of the probiotic Lacticaseibacillus rhamnosus Fmb14 in a mouse model but does not report any genetic variants or pharmacogenomic effects on its pharmacokinetic or pharmacodynamic parameters. |
| popPK | Zhou_2026 | irrelevant | 0 | 0 | The paper is a cancer immunotherapy study using Lactobacillus rhamnosus GG as a probiotic component in a nanodrug biohybrid, with no population pharmacokinetic parameters reported. |
| popPK | Zhu_2024 | irrelevant | 0 | 0 | The study focuses on the immunological mechanism of phagocytosis by extracellular vesicles rather than the pharmacokinetic disposition parameters (CL, V, ka) of the bacterium itself. |
| popPK | Çoğulu_2025 | irrelevant | 0 | 0 | The paper is an in-vitro cytotoxicity and antibacterial study of mouthwashes where Lactobacillus rhamnosus serves only as a test organism for microbial sensitivity, not as the subject drug for pharmacokinetic analysis. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blacticaseibacillus_rhamnosus%5D&amp;body=Drug%3A%20lacticaseibacillus_rhamnosus%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_lacticaseibacillus_rhamnosus%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
