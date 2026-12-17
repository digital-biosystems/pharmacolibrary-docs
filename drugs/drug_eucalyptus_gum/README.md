<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Eucalyptus gum&quot;}]"></div>

# Eucalyptus gum

- **generic name:** Eucalyptus gum
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15537](https://go.drugbank.com/drugs/DB15537) · **PubChem:** none

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Deweer_2023_spore_germination](drugs/drug_eucalyptus_gum/pd_Deweer_2023_spore_germination.md) | spore germination ← Eucalyptus · direct sigmoid Emax (Hill) effect | — | Deweer C et al., Anti-oomycete activities from essential…, Environmental science and p… (2023) | [10.1007/s11356-023-29270-6](https://doi.org/10.1007/s11356-023-29270-6) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span> | [Martins_2013_reproduction](drugs/drug_eucalyptus_gum/pd_Martins_2013_reproduction.md) | reproduction ← eucalyptus essential oil · inhibition effect | — | Martins C et al., Effects of essential oils from Eucalypt…, PloS one (2013) | [10.1371/journal.pone.0061233](https://doi.org/10.1371/journal.pone.0061233) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 04:39 | 22:15 | 0/0/0 | 2/0/0 | 0/0/0 | 801,466/57,752 | einfracz / qwen3.8-27b | 23 | 15/8 | 23/0 | 0 |

## Coverage

- **PubMed hits:** 265 matched, 158 returned
- **screened:** 22  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_4 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Beiranvand_2021.pdf` | Beiranvand S et al., Use of kinetic data to model potential…, Food chemistry (2021) | pd | 4 | [10.1016/j.foodchem.2020.128332](https://doi.org/10.1016/j.foodchem.2020.128332) | [33067037](https://www.ncbi.nlm.nih.gov/pubmed/33067037) | metadata signals extractable PD data (EC50) |
| `Gamboa-Gómez_2016.pdf` | Gamboa-Gómez CI et al., Antioxidant and Angiotensin-Converting…, Food technology and biotech… (2016) | pd | 4 | [10.17113/ftb.54.03.16.4622](https://doi.org/10.17113/ftb.54.03.16.4622) | [27956869](https://www.ncbi.nlm.nih.gov/pubmed/27956869) | metadata signals extractable PD data (IC50) |
| `Silva_2007.pdf` | Silva FT et al., Treatment of an ECF effluent by combine…, Water science and technolog… (2007) | pd | 4 | [10.2166/wst.2007.223](https://doi.org/10.2166/wst.2007.223) | [17486846](https://www.ncbi.nlm.nih.gov/pubmed/17486846) | metadata signals extractable PD data (EC50) |
| `Singh_2009.pdf` | Singh HP et al., Characterization and antioxidant activi…, Journal of agricultural and… (2009) | pd | 4 | [10.1021/jf9012407](https://doi.org/10.1021/jf9012407) | [19722579](https://www.ncbi.nlm.nih.gov/pubmed/19722579) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-15 04:35 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdallah_2026 | irrelevant | 0 | 0 | The paper is a review on biogenic nanoparticles for antibiotic resistance and does not contain pharmacokinetic data for eucalyptus gum. |
| popPK | Ahmad_2019 | irrelevant | 0 | 0 | The study investigates the insecticidal activity of plant materials against stored grain pests, not the pharmacokinetics of eucalyptus gum. |
| popPK | Al-Khalaifah_2026 | irrelevant | 0 | 0 | The paper is a narrative review on phytogenic feed additives in poultry nutrition and does not report pharmacokinetic parameters for eucalyptus gum. |
| popPK | Ali_2023 | irrelevant | 0 | 0 | The study focuses on phenolic compounds from native Australian plants (including Eucalyptus olida) and uses in silico prediction for general drug-likeness, not pharmacokinetic parameters for the drug eucalyptus_gum. |
| popPK | Alipanah_2022 | irrelevant | 0 | 0 | The study focuses on the chemical composition, formulation, and in-vitro antibacterial/larvicidal activity of eucalyptus oil nanoemulsions, containing no pharmacokinetic data. |
| popPK | Amaya-Rodriguez_2023 | irrelevant | 0 | 0 | The paper is a review of the TRPV1 channel and drug discovery tools, containing no pharmacokinetic data for eucalyptus_gum. |
| popPK | Angel-Isaza_2026 | irrelevant | 0 | 0 | The study investigates the immunological effects of essential oils on gene expression and viral load in chickens, not the pharmacokinetics of eucalyptus gum. |
| popPK | Araújo_2017 | irrelevant | 0 | 0 | The paper investigates the chemical composition and in-vitro biological activities (antioxidant, enzyme inhibition) of bee pollen, not the pharmacokinetics of eucalyptus gum. |
| PGx | Asao_2020 | not_relevant | 0 | 0 | The paper studies leaf trait variation in Eucalyptus camaldulensis and does not report pharmacogenomic effects on PK/PD parameters. |
| popPK | Azeredo_2014 | irrelevant | 0 | 0 | The study is an in vitro biological evaluation of essential oils against Trypanosoma cruzi and does not report pharmacokinetic parameters for eucalyptus gum. |
| popPK | Beiranvand_2021 | irrelevant | 0 | 0 | The study analyzes the antioxidant activity of eucalyptus honey, not the pharmacokinetics of the drug eucalyptus_gum. |
| popPK | Bennet-Jenkins_1996 | irrelevant | 0 | 0 | The paper discusses the anthelmintic potential of Eucalyptus-derived compounds in vitro and explicitly states that pharmacokinetic work is still required, providing no PK data. |
| popPK | Bhuyan_2018 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of cytotoxicity and apoptosis in cancer cells, not a pharmacokinetic study. |
| popPK | Boufeker_2025 | irrelevant | 0 | 0 | The study characterizes a phytolectin from Eucalyptus vicina fruits and its immunomodulatory effects, containing no pharmacokinetic data for eucalyptus_gum. |
| popPK | Breed_2015 | irrelevant | 0 | 0 | The paper is a study on plant population genetics and mating systems in Eucalyptus incrassata, not a pharmacokinetic study of the drug eucalyptus_gum. |
| popPK | Brezáni_2018 | irrelevant | 0 | 0 | The paper is an in-vitro phytochemical and pharmacological study of Eucalyptus compounds, reporting no pharmacokinetic parameters. |
| popPK | Cai_2023 | irrelevant | 0 | 0 | The study focuses on the formulation and anti-biofilm activity of eucalyptus essential oil nanoemulsion hydrogels for wound healing, not on the pharmacokinetic parameters of eucalyptus gum. |
| popPK | Chen_2011 | irrelevant | 0 | 0 | The paper studies environmental concentrations of Dechlorane Plus in eucalyptus plants, not the pharmacokinetics of eucalyptus gum as a drug. |
| popPK | Chen_2026 | irrelevant | 0 | 0 | The paper is an ecological study on plant invasion in Eucalyptus forests, not a pharmacokinetic study of the drug eucalyptus_gum. |
| popPK | Corrêa_2023 | irrelevant | 0 | 0 | The study focuses on d-limonene and essential oils for antiviral activity, not the pharmacokinetics of eucalyptus gum. |
| PGx | Costa_2009 | not_relevant | 0 | 0 | The paper studies physiological responses to cold stress in Eucalyptus globulus clones, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Cuenca-León_2022 | irrelevant | 0 | 0 | The paper is a review of phytotherapy for antifungal resistance and does not report pharmacokinetic parameters for eucalyptus gum. |
| popPK | DASTUGUE_1952 | irrelevant | 0 | 0 | no_text gate: only 65 chars of text extracted (&lt; 400) |
| PGx | Dahlhausen_2020 | not_relevant | 0 | 0 | The paper characterizes the genome of a koala gut bacterium and its potential role in metabolizing eucalyptus toxins, but it does not report a pharmacogenomic effect of a host gene variant on the PK or PD of a specific drug. |
| popPK | Deryabin_2021 | irrelevant | 0 | 0 | The paper is an in-vitro microbiology study on quorum sensing inhibition by plant compounds, not a pharmacokinetic study of eucalyptus gum. |
| popPK | Deweer_2023 | irrelevant | 0 | 0 | The paper reports in vitro anti-oomycete activity (IC50) of essential oils on a plant pathogen, not pharmacokinetic parameters for eucalyptus gum. |
| popPK | Dos_2025 | irrelevant | 0 | 0 | The study is an in vitro and in silico analysis of Eucalyptus essential oils, not a pharmacokinetic study of eucalyptus_gum as a subject drug with quantitative disposition parameters. |
| popPK | Duskaev_2020 | irrelevant | 0 | 0 | The study investigates the quorum-sensing inhibitory properties and physiological effects of gamma-octalactone (a compound from Eucalyptus) in broiler chickens, but does not report any pharmacokinetic parameters (CL, V, ka, etc.) for eucalyptus gum or its constituents. |
| popPK | Ebiloma_2017 | irrelevant | 0 | 0 | The paper reports in vitro antiparasitic activity (EC50) of plant extracts, not pharmacokinetic parameters for eucalyptus gum. |
| popPK | Elsebai_2022 | irrelevant | 0 | 0 | The paper is a review of essential oils' antiviral activity against SARS-CoV-2 and does not report pharmacokinetic parameters for eucalyptus gum. |
| popPK | Fayez_2023 | irrelevant | 0 | 0 | The paper is an in-vitro study on the chemical composition and antimicrobial/anti-inflammatory activities of Eucalyptus essential oils, containing no pharmacokinetic data. |
| popPK | Gamboa-Gómez_2016 | irrelevant | 0 | 0 | no_text gate: only 161 chars of text extracted (&lt; 400) |
| popPK | Gangneux_2019 | irrelevant | 0 | 0 | no_text gate: only 297 chars of text extracted (&lt; 400) |
| popPK | Ghareeb_2019 | irrelevant | 0 | 0 | The study is a toxicology/protective effect study in mice, not a pharmacokinetic study, and reports no PK parameters for eucalyptus gum. |
| popPK | Ginting_2023 | irrelevant | 0 | 0 | The paper is a bibliometric analysis of essential oil research and does not report any pharmacokinetic parameters for eucalyptus gum. |
| popPK | Govendir_2018 | irrelevant | 0 | 0 | The paper is a review of anti-infective medicines (enrofloxacin, chloramphenicol, etc.) in koalas, not a pharmacokinetic study of eucalyptus_gum. |
| popPK | Govendir_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of paracetamol in koalas, not eucalyptus_gum. |
| PGx | Gulfam_2026 | not_relevant | 0 | 0 | The paper is a review on gene editing for stress resistance in forest trees and does not report pharmacogenomic effects on PK/PD parameters. |
| popPK | Hinko-Najera_2019 | irrelevant | 0 | 0 | The paper is a dendroecology study on tree growth and climate, not a pharmacokinetic study of eucalyptus gum. |
| popPK | Huang_2019 | irrelevant | 0 | 0 | The study is an in vitro safety and efficacy evaluation of a nasal lavage solution, not a pharmacokinetic study, and reports no disposition parameters for eucalyptus gum. |
| popPK | Islam_2022 | irrelevant | 0 | 0 | The paper is a review on immune system rejuvenation and does not contain pharmacokinetic data for eucalyptus gum. |
| popPK | Jain_2024 | irrelevant | 0 | 0 | The study focuses on in vitro antibacterial activity and molecular docking of essential oils, not the pharmacokinetic disposition parameters of eucalyptus gum. |
| popPK | Jourand_2010 | irrelevant | 0 | 0 | The paper studies nickel tolerance in Eucalyptus globulus plants and is not a pharmacokinetic study of a drug named eucalyptus_gum. |
| popPK | Junot_2017 | irrelevant | 0 | 0 | The study investigates the renal effects of inhaled nitric oxide and ketoprofen in piglets, and does not report pharmacokinetic parameters for eucalyptus_gum. |
| popPK | Kalani_2014 | irrelevant | 0 | 0 | The study focuses on the anti-filarial activity of ursolic acid (a constituent of Eucalyptus) and provides only in silico ADME predictions, not experimental pharmacokinetic parameters for eucalyptus_gum. |
| popPK | Karunarathna_2025 | irrelevant | 0 | 0 | The paper is a review of the antimicrobial properties of Ganoderma (a medicinal mushroom) and does not contain pharmacokinetic data for eucalyptus gum. |
| popPK | Kimble_2014 | irrelevant | 0 | 0 | The study investigates the in vitro metabolism of meloxicam, not eucalyptus_gum. |
| popPK | Kolassa_2013 | irrelevant | 0 | 0 | The paper is a review discussing the pharmacological differences between terpenic derivatives (including eucalyptol) and menthol, focusing on toxicity mechanisms rather than reporting quantitative pharmacokinetic parameters for eucalyptus gum. |
| popPK | Koyama_2026 | irrelevant | 0 | 0 | The paper is a review of plant-derived natural products for dementia and does not report specific pharmacokinetic parameters for eucalyptus gum. |
| popPK | Kumar_2011 | irrelevant | 0 | 0 | The paper characterizes melanin from a fungus isolated from Eucalyptus soil and does not report any pharmacokinetic parameters for eucalyptus gum. |
| popPK | Lad_2026 | irrelevant | 0 | 0 | The study focuses on phytochemical characterization and in vitro bioactivities (antioxidant, antibacterial, etc.) of Eucalyptus globulus essential oil, with no pharmacokinetic parameters reported. |
| popPK | Lai_2014 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of mucociliary clearance and electrolyte transport, not a pharmacokinetic study reporting disposition parameters for eucalyptus gum. |
| popPK | Lal_2023 | irrelevant | 0 | 0 | The paper is a review of nanoemulgels for topical delivery and mentions eucalyptus oil only as a component, without reporting any quantitative pharmacokinetic parameters for eucalyptus gum. |
| popPK | Lamb_2010 | irrelevant | 0 | 0 | The paper investigates the phytotoxicity and lead accumulation in plant species, including Eucalyptus camaldulensis, but contains no pharmacokinetic data for the drug eucalyptus_gum. |
| popPK | Li_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamic mechanisms (transcriptomics/metabolomics) of Eucalyptus oil in a rat model, with no report of pharmacokinetic parameters (CL, V, ka, etc.). |
| PGx | Liang_2022 | not_relevant | 0 | 0 | The paper describes genome sequencing and SSR marker development in Eucalyptus cloeziana, with no mention of pharmacokinetics, pharmacodynamics, or drug response. |
| popPK | Lin_2018 | irrelevant | 0 | 0 | The study investigates pharmacological effects (anti-fatigue, antioxidant) of eucalyptus oil inhalation in rats, not pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Lindenmayer_2019 | irrelevant | 0 | 0 | The paper is an ecological study on bird species responses to forest disturbance in Eucalyptus regnans forests and contains no pharmacokinetic data. |
| popPK | Lu_2026 | irrelevant | 0 | 0 | The paper is a review of 1,8-cineole (a component of eucalyptus) and explicitly states that tumor-specific pharmacokinetic data are lacking, providing no original quantitative PK parameters. |
| popPK | López-Abán_2025 | irrelevant | 0 | 0 | The paper is a review of natural products for anthelmintic therapy and does not report pharmacokinetic parameters for eucalyptus gum. |
| PGx | López-Hidalgo_2018 | not_relevant | 0 | 0 | The paper describes a multi-omics analysis of Holm oak (Quercus ilex) and does not report any pharmacogenomic effects on PK/PD parameters for eucalyptus gum. |
| popPK | Maciel_2010 | irrelevant | 0 | 0 | The paper reports in vitro insecticidal activity of eucalyptus essential oils on sandflies, not pharmacokinetic parameters. |
| popPK | Madeddu_2021 | irrelevant | 0 | 0 | The paper is an in-vitro antiviral study of essential oils (including Eucalyptus globulus) against BVDV, reporting EC50/CC50 values, not pharmacokinetic parameters for eucalyptus_gum. |
| popPK | Majnooni_2020 | irrelevant | 0 | 0 | The paper is a review of phytochemicals for lung injury and does not report pharmacokinetic parameters for eucalyptus gum. |
| PGx | Mangwanda_2016 | not_relevant | 0 | 0 | The paper investigates fungal pathogenicity and host defense mechanisms in Eucalyptus, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Martins_2013 | irrelevant | 0 | 0 | The paper is an ecotoxicological study investigating the antifungal and toxic effects of eucalyptus essential oils on soil invertebrates and fungi, not a pharmacokinetic study of a drug. |
| popPK | Mazerand_2020 | irrelevant | 0 | 0 | The study evaluates antimicrobial and antiproliferative properties of plant decoctions in vitro and does not report any pharmacokinetic parameters for eucalyptus gum. |
| popPK | McLean_2007 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for 1,8-cineole (a metabolite/toxin of eucalyptus), not for the drug eucalyptus_gum itself. |
| popPK | Mekkaoui_2022 | irrelevant | 0 | 0 | The study focuses on the anti-inflammatory and antibacterial activities of essential oils and honey, not the pharmacokinetics of eucalyptus gum. |
| popPK | Mendonça_2024 | irrelevant | 0 | 0 | The paper focuses on in vitro antiviral activity and molecular docking of Myrtaceae extracts against SARS-CoV-2, containing no pharmacokinetic data for eucalyptus gum. |
| PGx | Michelon_2024 | not_relevant | 0 | 0 | The paper focuses on using multispectral imaging to distinguish hybrid forest seeds from their progenitors, not on pharmacogenomics or pharmacokinetics. |
| popPK | Mills_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ketoprofen in cattle, where eucalyptus oil is merely an excipient in the transdermal formulation, not the subject drug. |
| PGx | Miyazawa_2001 | not_relevant | 0 | 0 | The paper investigates the metabolism of 1,8-cineole (a natural compound) by CYP3A enzymes but does not report a pharmacogenomic effect (gene variant/genotype) on a PK/PD parameter of a specific drug. |
| PGx | Miyazawa_2001_2 | not_relevant | 0 | 0 | The paper studies the metabolism of 1,4-cineole (a component of eucalyptus) by CYP3A4 but does not report a pharmacogenomic effect (gene variant/genotype) on a PK or PD parameter. |
| PGx | Miyazawa_2003 | not_relevant | 0 | 0 | The paper studies the metabolism of (-)-verbenone (a component of eucalyptus oil) by CYP enzymes, but it does not report a pharmacogenomic effect on the PK/PD of eucalyptus gum as a therapeutic agent. |
| popPK | Moein_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for etrolizumab, not eucalyptus_gum. |
| popPK | More_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the drug Rhein, using eucalyptus oil only as an excipient in the formulation, not as the subject drug. |
| popPK | Muchembled_2018 | irrelevant | 0 | 0 | The study investigates the in vitro antifungal activity of eucalyptus essential oil on a fungus, not the pharmacokinetics of eucalyptus gum in a biological host. |
| popPK | Mukamparirwa_2024 | irrelevant | 0 | 0 | The paper is an ecological study on leaf litter decomposition rates and nutrient release, not a pharmacokinetic study of the drug eucalyptus_gum. |
| popPK | Narayan_2019 | irrelevant | 0 | 0 | The study measures physiological stress levels (cortisol metabolites) in koalas and does not report pharmacokinetic parameters for eucalyptus gum. |
| popPK | Ntalli_2011 | irrelevant | 0 | 0 | The paper reports nematicidal activity (EC50) of essential oils against nematodes, not pharmacokinetic parameters for eucalyptus gum. |
| popPK | Ottewell_2005 | irrelevant | 0 | 0 | The paper is a population genetics study on Eucalyptus leucoxylon, not a pharmacokinetic study of the drug eucalyptus_gum. |
| PGx | Ottewell_2005 | not_relevant | 0 | 0 | The paper describes microsatellite markers for population genetics in Eucalyptus leucoxylon and does not report any pharmacokinetic or pharmacodynamic effects of gene variants on a drug. |
| popPK | Ouyang_2018 | irrelevant | 0 | 0 | The paper reports the isolation and biological activity (antibacterial/cytotoxic) of fungal metabolites, not the pharmacokinetics of eucalyptus gum. |
| PGx | Padovan_2013 | not_relevant | 0 | 0 | The paper studies gene expression and SNPs in Eucalyptus trees regarding herbivore defense, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Panikar_2021 | irrelevant | 0 | 0 | The study is an in silico molecular docking analysis of eucalyptus essential oil components against Mpro, not a pharmacokinetic study of eucalyptus_gum. |
| popPK | Pass_2001 | irrelevant | 0 | 0 | The study is an in-vitro microsomal metabolism study of 1,8-cineole (a terpene), not a pharmacokinetic study of eucalyptus gum reporting disposition parameters like CL, V, or half-life. |
| popPK | Pass_2002 | irrelevant | 0 | 0 | The study examines the in-vitro microsomal metabolism of p-cymene (a component of eucalyptus), not the pharmacokinetics of eucalyptus_gum itself. |
| popPK | Pei_2026 | irrelevant | 0 | 0 | The study investigates the antibacterial mechanism of eucalyptus essential oil as a colistin adjuvant, not the pharmacokinetics of eucalyptus gum. |
| popPK | Pereira_2020 | irrelevant | 0 | 0 | The paper describes a DNA methylation detection method in Eucalyptus grandis trees and contains no pharmacokinetic data for eucalyptus gum. |
| popPK | Pham_2018 | irrelevant | 0 | 0 | The paper reports on the isolation and in-vitro cytotoxic activity of phloroglucinol derivatives from Eucalyptus globulus, containing no pharmacokinetic data. |
| popPK | Pimenta_2000 | irrelevant | 0 | 0 | The study evaluates the acute toxicity and genotoxicity of pyrolysis liquids from Eucalyptus grandis wood using in vitro and in vivo bioassays (Daphnia, bacteria), not the pharmacokinetics of eucalyptus gum. |
| PGx | Pinard_2019 | not_relevant | 0 | 0 | The paper reports on the genomic annotation of Eucalyptus grandis and does not discuss pharmacokinetics or pharmacodynamics of any drug. |
| popPK | Pinto_2023 | irrelevant | 0 | 0 | The paper reports antibacterial activity (MIC/IC50) of eucalyptus extract against bacteria, not pharmacokinetic parameters for the drug. |
| popPK | Prior_2014 | irrelevant | 0 | 0 | The paper is an ecological study on eucalypt tree growth and competition, not a pharmacokinetic study of the drug eucalyptus_gum. |
| popPK | Puig_2018 | irrelevant | 0 | 0 | The study investigates the phytotoxicity and chemical composition of Eucalyptus globulus extracts as a bioherbicide, not the pharmacokinetics of a drug. |
| popPK | Qindeel_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of methotrexate, with eucalyptus oil used only as a penetration enhancer, not as the subject drug. |
| popPK | Quentin_2012 | irrelevant | 0 | 0 | The paper is a plant physiology study on Eucalyptus globulus (a tree species) examining photosynthesis and water status, not a pharmacokinetic study of a drug named eucalyptus_gum. |
| popPK | Rantzsch_2009 | irrelevant | 0 | 0 | The study is an in vitro/ex vivo mechanistic investigation of anti-inflammatory effects on macrophages, not a pharmacokinetic study, and contains no PK parameters. |
| popPK | Rathod_2022 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the therapeutic efficacy and safety of essential oil nebulization for COVID-19 symptoms, not a pharmacokinetic study of eucalyptus gum. |
| popPK | Ravuri_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for ketoprofen, while eucalyptus oil is only used as a formulation excipient/permeation enhancer. |
| popPK | Roth_2024 | irrelevant | 0 | 0 | The paper studies plant physiology (adventitious rooting in Eucalyptus grandis) and is not a pharmacokinetic study of the drug eucalyptus_gum. |
| popPK | Sajjadi_2013 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of salicylic acid (the subject drug), with eucalyptus oil used only as a skin pre-treatment agent to enhance absorption, not as the drug being modeled. |
| popPK | Sati_2025 | irrelevant | 0 | 0 | The paper is a review of silver nanoparticles and does not contain any pharmacokinetic data for eucalyptus_gum. |
| popPK | Sequeira_2014 | irrelevant | 0 | 0 | The paper is a species distribution model for koalas in eucalypt forests and contains no pharmacokinetic data for eucalyptus gum. |
| popPK | Serri_2025 | irrelevant | 0 | 0 | The study is an in vitro investigation of gallstone dissolution efficacy and does not report pharmacokinetic parameters for eucalyptus_gum. |
| PGx | Shang_2022 | not_relevant | 0 | 0 | The paper analyzes transcriptomic responses to wind stress in Eucalyptus, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Shen_2013 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of tetramethylpyrazine (TMP), with eucalyptus oil serving only as a penetration enhancer, not the subject drug. |
| popPK | Shen_2013_2 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of tetramethylpyrazine (TMP), where eucalyptus oil is used only as a penetration enhancer, not as the subject drug. |
| popPK | Silva_2007 | irrelevant | 0 | 0 | The paper describes the treatment of industrial effluent from Eucalyptus pulp processing, not the pharmacokinetics of eucalyptus gum. |
| popPK | Singh_2009 | irrelevant | 0 | 0 | The paper is an in-vitro study on the chemical composition and antioxidant activity of essential oils, containing no pharmacokinetic data. |
| popPK | Souza_2024 | irrelevant | 0 | 0 | The study investigates the pharmacological activity (cytotoxicity and anti-platelet effects) of gamma-terpinene, not the pharmacokinetic parameters of eucalyptus gum. |
| popPK | Spring_2018 | irrelevant | 0 | 0 | The paper is about water resource management and conservation policy, not pharmacokinetics. |
| popPK | Tsakni_2025 | irrelevant | 0 | 0 | The study reports in vitro antimicrobial, antioxidant, and antiviral activities (MIC, IC50, EC50) of plant extracts, not pharmacokinetic parameters. |
| PGx | Unger_2004 | not_relevant | 0 | 0 | The paper reports in vitro CYP inhibition by eucalyptus oil, not a pharmacogenomic effect on the PK/PD of eucalyptus gum. |
| PGx | Valenzuela_2021 | not_relevant | 0 | 0 | The paper reports a GWAS for growth and wood quality traits in Eucalyptus cladocalyx, not a pharmacogenomic effect on a PK or PD parameter of a drug. |
| popPK | Vella_2020 | irrelevant | 0 | 0 | The paper is a chemometric and biological activity study of essential oils, not a pharmacokinetic study, and contains no disposition parameters for eucalyptus gum. |
| PGx | Villar_2011 | not_relevant | 0 | 0 | The paper studies plant transcriptomics in response to water deficit, not pharmacogenomics of a drug. |
| popPK | Vishwakarma_2024 | irrelevant | 0 | 0 | The study focuses on the synthesis and in vitro antitubercular activity of ursolic acid derivatives, not the pharmacokinetics of eucalyptus_gum. |
| PGx | Vishwakarma_2024 | not_relevant | 0 | 0 | The paper studies antitubercular activity of ursolic acid derivatives and does not involve eucalyptus_gum or pharmacogenomic effects on PK/PD parameters. |
| PGx | Wei_2016 | not_relevant | 0 | 0 | The paper assesses drug-drug interactions of etrolizumab on CYP3A activity in ulcerative colitis patients and does not report pharmacogenomic effects on the PK/PD of eucalyptus_gum. |
| popPK | Wei_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of etrolizumab, not eucalyptus_gum. |
| popPK | Weyers_1989 | irrelevant | 0 | 0 | The study focuses on 1,8-cineole (a component of eucalyptus oil) rather than the specific drug entity 'eucalyptus_gum', and no quantitative PK parameters (CL, V, etc.) are provided in the evidence. |
| PGx | Wierzbicki_2019 | not_relevant | 0 | 0 | The paper analyzes genetic variation in wood metabolism (xylan modification) in Eucalyptus, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Worth_2012 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the therapeutic efficacy of cineole (a constituent of eucalyptus oil) in asthma patients, reporting only pharmacodynamic outcomes (lung function, symptoms) and containing no pharmacokinetic parameters. |
| popPK | Xiao_2020 | irrelevant | 0 | 0 | The study investigates the antimicrobial activity of essential oils against Staphylococcus aureus in vitro and does not report any pharmacokinetic parameters for eucalyptus gum. |
| popPK | Yadav_2017 | irrelevant | 0 | 0 | The study investigates the anti-inflammatory mechanism of eucalyptus oil in cell lines and does not report any pharmacokinetic parameters. |
| PGx | Yang_2023 | not_relevant | 0 | 0 | The paper analyzes plant growth and transcriptomics in response to nutrient deficiency, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Yao_2021 | irrelevant | 0 | 0 | The paper reports in vitro antiviral activity (EC50) of eucalyptus compounds against Zika virus, not pharmacokinetic parameters. |
| popPK | You_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of specific wildfire smoke chemicals (palmitic acid, benzo[a]pyrene, catechol, benzaldehyde) in rats, not the drug eucalyptus_gum. |
| popPK | Zhang_2021 | irrelevant | 0 | 0 | The paper reports in-vitro anticancer activity and enzyme inhibition of compounds isolated from Eucalyptus globulus, not pharmacokinetic parameters for eucalyptus gum. |
| popPK | Zhou_2021 | irrelevant | 0 | 0 | The study focuses on chemical composition and in vitro pharmacological activities (antioxidant, antimicrobial, phytotoxic) of essential oils, not pharmacokinetics. |
| popPK | Zofou_2011 | irrelevant | 0 | 0 | The study reports in vitro antiplasmodial activity (IC50) and cytotoxicity, not pharmacokinetic parameters. |
| popPK | Zonfrillo_2022 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of immunological effects (phagocytosis and podosome formation) and does not report any pharmacokinetic parameters for eucalyptus gum. |
| popPK | de_2019 | irrelevant | 0 | 0 | The paper is an ecotoxicity study of pyroligneous acid derived from eucalyptus wood, not a pharmacokinetic study of eucalyptus gum. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Beucalyptus_gum%5D&amp;body=Drug%3A%20eucalyptus_gum%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_eucalyptus_gum%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
