<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Lactobacillus paracasei&quot;}]"></div>

# Lactobacillus paracasei

- **generic name:** Lactobacillus paracasei
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16551](https://go.drugbank.com/drugs/DB16551) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Lactobacillus_paracasei">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Sah_2016_cfu_g](drugs/drug_lactobacillus_paracasei/pd_Sah_2016_cfu_g.md) | net probiotic growth biomarker turnover ← lactobacillus_paracasei | — | Sah BN et al., Effect of pineapple waste powder on pro…, Journal of food science and… (2016) | [10.1007/s13197-015-2100-0](https://doi.org/10.1007/s13197-015-2100-0) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 17:11 | 15:29 | 0/0/0 | 1/0/0 | 0/0/0 | 596,701/13,128 | einfracz / qwen3.8-27b | 21 | 1/20 | 21/0 | 0 |

## Coverage

- **PubMed hits:** 70 matched, 57 returned
- **screened:** 20  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Lucena_2024.pdf` | Lucena BS et al., Phenolic Compounds, Antioxidant Activit…, Plant foods for human nutri… (2024) | pd | 4 | [10.1007/s11130-024-01246-y](https://doi.org/10.1007/s11130-024-01246-y) | [39644463](https://www.ncbi.nlm.nih.gov/pubmed/39644463) | metadata signals extractable PD data (IC50) |
| `Rodríguez-Hernández_2020.pdf` | Rodríguez-Hernández G et al., Effect of probiotic cultures on the ang…, Journal of food science and… (2020) | pd | 4 | [10.1007/s13197-020-04405-6](https://doi.org/10.1007/s13197-020-04405-6) | [32903884](https://www.ncbi.nlm.nih.gov/pubmed/32903884) | metadata signals extractable PD data (IC50) |
| `Sah_2016.pdf` | Sah BN et al., Effect of pineapple waste powder on pro…, Journal of food science and… (2016) | pd | 4 | [10.1007/s13197-015-2100-0](https://doi.org/10.1007/s13197-015-2100-0) | [27570295](https://www.ncbi.nlm.nih.gov/pubmed/27570295) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-12 17:10 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ahn_2020 | irrelevant | 0 | 0 | This is a meta-analysis of inflammatory bowel disease outcomes in murine models, not a pharmacokinetic study, and contains no disposition parameters for Lactobacillus paracasei. |
| popPK | Ajam_2019 | irrelevant | 0 | 0 | The paper is a clinical case report regarding an infection caused by Lactobacillus paracasei and does not contain any pharmacokinetic modeling or quantitative disposition parameters. |
| popPK | Atonal-Sánchez_2026 | irrelevant | 0 | 0 | The study investigates the anti-hypertensive efficacy of peptides produced by *Lactobacillus paracasei* fermentation, not the pharmacokinetics of the bacterium itself. |
| popPK | Belkacem_2017 | irrelevant | 0 | 0 | The paper investigates the immunological effects of L. paracasei in a mouse model of influenza, not its pharmacokinetics (no CL, V, ka, etc.). |
| PGx | Bi_2024 | not_relevant | 0 | 0 | The paper reports the general efficacy of a probiotic on hyperuricemia in rats but does not investigate the influence of any human gene variant or genotype on its pharmacokinetic or pharmacodynamic parameters. |
| popPK | Branson_2011 | irrelevant | 0 | 0 | no_text gate: only 39 chars of text extracted (&lt; 400) |
| popPK | Cambour_2026 | irrelevant | 0 | 0 | The paper is a clinical case report of infective endocarditis caused by the bacterium Lacticaseibacillus paracasei, not a pharmacokinetic study of a drug with this name. |
| popPK | Chan_2023 | irrelevant | 0 | 0 | The study is a clinical pilot assessing graft function and immunosuppressant levels after probiotic administration, with no pharmacokinetic modeling or quantitative disposition parameters for Lactobacillus paracasei. |
| popPK | Charde_2023 | irrelevant | 0 | 0 | The paper is a physicochemical and in-vitro characterization study of an Ayurvedic formulation, and Lactobacillus paracasei is only mentioned as a probiotic strain that grew in the presence of the formulation, with no pharmacokinetic data. |
| popPK | Christensen_2006 | irrelevant | 0 | 0 | The study is an immunomodulation trial measuring immune markers (IgA, cytokines) rather than pharmacokinetic parameters (CL, V, t1/2) for the probiotic strain. |
| popPK | Ciaccia_2026 | irrelevant | 0 | 0 | This is an in vitro metabolomics and antioxidant activity study of fermentation supernatants, not a pharmacokinetic study of L. paracasei as a drug. |
| PGx | Della_2026 | not_relevant | 0 | 0 | The paper describes metabolic phenotype-genotype relationships in L. paracasei but does not report pharmacogenomic effects on PK/PD parameters for a drug. |
| popPK | EFSA_2026 | irrelevant | 0 | 0 | The paper is an EFSA regulatory safety assessment regarding the Qualified Presumption of Safety status for microorganisms, not a pharmacokinetic study. |
| popPK | El-Maradny_2025 | irrelevant | 0 | 0 | This paper is a study on the prebiotic and antioxidant properties of mushroom extracts on Lactobacillus growth in vitro, not a pharmacokinetic study reporting disposition parameters. |
| popPK | El-Saadony_2026 | irrelevant | 0 | 0 | The paper is a comprehensive review of flavonoids and their bioavailability/delivery systems, and mentions *Lactobacillus paracasei* only in the context of flavonoid bioavailability, not as the subject of a pharmacokinetic study. |
| popPK | Estrada-Gil_2022 | irrelevant | 0 | 0 | The paper is a study on plant polyphenol extraction and in vitro bacterial growth, not a pharmacokinetic study of the drug lactobacillus_paracasei. |
| popPK | Fangous_2021 | irrelevant | 0 | 0 | The study is a microbiological efficacy trial in mice focusing on bacterial loads and survival, reporting no pharmacokinetic parameters for *L. paracasei*. |
| popPK | Feng_2018 | irrelevant | 0 | 0 | The study focuses on the solid-state fermentation of food and in-vitro enzyme inhibition, containing no pharmacokinetic parameters for the organism. |
| popPK | Florez_2025 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of amino acids derived from a plant-based meal, not the pharmacokinetic parameters (CL, V, t1/2) of the probiotic L. paracasei itself. |
| popPK | Forssten_2020 | irrelevant | 0 | 0 | The study is an in vitro simulation of gastro-intestinal passage measuring bacterial survival (CFU/gene copies) and metabolite production, not a pharmacokinetic study of lactobacillus_paracasei as a drug reporting parameters like clearance or volume. |
| popPK | Fukami_2019 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of Compound K (a ginseng metabolite) in humans, not the drug Lactobacillus paracasei itself, which serves only as the fermentation agent. |
| popPK | Gan_2022 | irrelevant | 0 | 0 | The paper describes the ex vivo/in vitro ability of the bacterium to remove mycotoxins, not the pharmacokinetics of the bacterium itself. |
| popPK | Grychowska_2025 | irrelevant | 0 | 0 | The study evaluates the antibacterial activity of quipazine derivatives against H. pylori, and L. paracasei is used only as a reference strain to assess selectivity, not as a subject for pharmacokinetic modeling. |
| popPK | Gu_2023 | irrelevant | 0 | 0 | The paper describes pharmacodynamic effects of a probiotic strain on T2DM in mice and does not report pharmacokinetic parameters. |
| popPK | Haji_2026 | irrelevant | 0 | 0 | The study is an in-vitro investigation of aflatoxin B1 detoxification efficacy and does not report pharmacokinetic parameters (e.g., clearance, volume, half-life) for Lactobacillus paracasei. |
| popPK | Hashem_2023 | irrelevant | 0 | 0 | The paper describes the physicochemical and antimicrobial properties of a probiotic formulation and does not report pharmacokinetic parameters for Lactobacillus paracasei. |
| popPK | He_2010 | irrelevant | 0 | 0 | The paper is a study on the functional properties (antioxidant, antimicrobial) of Codonopsis lanceolata fermented with various probiotics, including L. paracasei, and does not report any pharmacokinetic parameters for L. paracasei. |
| popPK | Huang_2021 | irrelevant | 0 | 0 | The study is a mechanistic assessment of probiotic effects on gut dysbiosis and CKD, not a pharmacokinetic study of the organism as a drug. |
| popPK | Jach_2026 | irrelevant | 0 | 0 | This is a narrative review on probiotic-phytochemical interactions and antimicrobial mechanisms, containing no pharmacokinetic disposition parameters (CL, V, t1/2) for Lactobacillus paracasei. |
| popPK | Kabploy_2022 | irrelevant | 0 | 0 | The paper is an in-vitro microbiology study investigating the growth and antibacterial activity of L. paracasei, not a pharmacokinetic study with disposition parameters. |
| popPK | Koirala_2020 | irrelevant | 0 | 0 | The study is a microbiological trial assessing the effect of Lactobacillus paracasei on vaginal microbiota composition and colonization, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Koo_2012 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of pathogen inhibition, not a pharmacokinetic study reporting disposition parameters for Lactobacillus paracasei. |
| popPK | Kou_2014 | irrelevant | 0 | 0 | The study investigates the isolation, tolerance, and immunoregulatory effects of Lactobacillus paracasei, but it does not report any pharmacokinetic parameters (e.g., clearance, volume, half-life). |
| popPK | Larsen_2006 | irrelevant | 0 | 0 | The study investigates the fecal recovery and gut effects of probiotic bacteria, not pharmacokinetic disposition parameters (CL, V, ka) for the drug lactobacillus_paracasei. |
| popPK | Le_2011 | irrelevant | 0 | 0 | The paper reviews sugar metabolism and virulence factors in enterobacteria (E. coli) and does not contain any pharmacokinetic data for Lactobacillus paracasei. |
| popPK | Lee_2025 | irrelevant | 0 | 0 | The study is a functional exercise performance trial measuring fatigue biomarkers (lactate, ammonia, etc.) rather than pharmacokinetic parameters (CL, V, half-life) of the probiotic itself. |
| PGx | Li_2025 | not_relevant | 0 | 0 | The paper characterizes a probiotic strain, not a pharmacogenomic effect on a pharmacokinetic or pharmacodynamic parameter. |
| popPK | Liu_2020 | irrelevant | 0 | 0 | The study focuses on the screening of L. paracasei strains for fermentation performance (acid production and flavor) in food products, not on the pharmacokinetic disposition of the organism as a drug. |
| popPK | Liu_2024 | irrelevant | 0 | 0 | The study investigates the immunomodulatory effects (Treg/Th1/Th2 balance) of Lactobacillus paracasei in an allergic skin model, with no reporting of pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Lucena_2024 | irrelevant | 0 | 0 | The study analyzes the biochemical properties (phenolic content, antioxidant activity, enzyme inhibition) of calafate juice fermented by L. paracasei, not the pharmacokinetics of the bacteria itself. |
| popPK | Michels_2021 | irrelevant | 0 | 0 | The study is an in-vitro immunology assay measuring cytokine responses in macrophages, not a pharmacokinetic study of Lactobacillus paracasei disposition parameters. |
| popPK | Oliveira_2025 | irrelevant | 0 | 0 | The paper is an in-vitro microbiology study on the antibacterial activity of 1,4-dihydropyridine derivatives, where Lactobacillus paracasei is used as a test bacterium, not as the subject drug for pharmacokinetic analysis. |
| popPK | Ouwehand_2014 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the efficacy of a probiotic combination on gastrointestinal symptoms, not a pharmacokinetic study measuring disposition parameters for lactobacillus paracasei. |
| popPK | Rodríguez-Hernández_2020 | irrelevant | 0 | 0 | no_text gate: only 119 chars of text extracted (&lt; 400) |
| popPK | Sah_2014 | irrelevant | 0 | 0 | The study investigates the proteolytic, antioxidant, and antimutagenic activities of Lactobacillus paracasei in yogurt, containing no pharmacokinetic or pharmacodynamic parameter values for the organism as a drug. |
| popPK | Sah_2016 | irrelevant | 0 | 0 | The study investigates the prebiotic effect of pineapple powder on probiotic growth in vitro/yogurt, not the pharmacokinetics of Lactobacillus paracasei. |
| popPK | Shimojo_2018 | irrelevant | 1 | 1 | The study examines Lactobacillus paracasei as a biological agent (probiotic) that modulates the bioavailability of the phytochemical kaempferol, rather than reporting pharmacokinetic parameters (CL, V, etc.) for the bacterium itself as a subject drug. |
| popPK | Sohn_2015 | irrelevant | 0 | 0 | The study investigates the immunological mechanisms of L. paracasei in a disease model, not its pharmacokinetic parameters. |
| PGx | Srinarong_2014 | not_relevant | 0 | 0 | The paper evaluates the efficacy of H. pylori eradication regimens and CYP2C19 genotype for proton pump inhibitors, but does not report pharmacokinetic or pharmacodynamic effects on *Lactobacillus paracasei*. |
| popPK | Stefanowicz-Hajduk_2024 | irrelevant | 0 | 0 | The paper is an in-vitro study on yamogenin's biological properties; Lactobacillus paracasei is listed only as a test organism in antimicrobial assays (MIC/MBC), not as a drug subject to pharmacokinetic analysis. |
| popPK | Timan_2014 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of isoflavones as the subject drug, with Lactobacillus paracasei serving only as a synbiotic intervention/comparator. |
| popPK | Tkaczenko_2026 | irrelevant | 0 | 0 | The paper is a review on beetroot fermentation and phytochemistry; it does not report pharmacokinetic parameters for lactobacillus_paracasei, which is not the subject of the study. |
| popPK | Vieira_2024 | irrelevant | 0 | 0 | The study is an in vitro antimicrobial activity assay (MIC/MBC) where Lactobacillus paracasei is a test bacterium, not the subject drug, and no pharmacokinetic parameters are reported. |
| popPK | Yilmaz_2026 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on the cytotoxic and apoptotic effects of Lactobacillus paracasei cell-free supernatants on cancer cell lines, containing no pharmacokinetic parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blactobacillus_paracasei%5D&amp;body=Drug%3A%20lactobacillus_paracasei%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_lactobacillus_paracasei%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
