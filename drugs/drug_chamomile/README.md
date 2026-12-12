<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Chamomile&quot;}]"></div>

# Chamomile

- **generic name:** Chamomile
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14357](https://go.drugbank.com/drugs/DB14357) · **PubChem:** none
- **groups:** approved

## About

**Description.** Chamomile is a plant/plant extract used in some OTC (over-the-counter) products. It is not an approved drug.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB14357">DrugBank DB14357</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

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
| 2026-12-11 18:04 | 14:13 | 0/0/0 | 0/0/0 | 0/0/0 | 527,075/29,752 | einfracz / qwen3.8-27b | 15 | 1/14 | 15/0 | 0 |

## Coverage

- **PubMed hits:** 223 matched, 97 returned
- **screened:** 15  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_6 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Gu_2023.pdf` | Gu ZW et al., Time-dependent hormetic dose responses…, The Science of the total en… (2023) | pd | 5 | [10.1016/j.scitotenv.2023.166651](https://doi.org/10.1016/j.scitotenv.2023.166651) | [37647971](https://www.ncbi.nlm.nih.gov/pubmed/37647971) | metadata signals extractable PD data (EC50) |
| `El_2024.pdf` | El Kady WM et al., Valorization of Citrus peels: GC/MS-bas…, Archiv der Pharmazie (2024) | pd | 4 | [10.1002/ardp.202300742](https://doi.org/10.1002/ardp.202300742) | [38290054](https://www.ncbi.nlm.nih.gov/pubmed/38290054) | metadata signals extractable PD data (IC50) |
| `Guimarães_2016.pdf` | Guimarães R et al., Wild Roman chamomile extracts and pheno…, Food & function (2016) | pd | 4 | [10.1039/c5fo00586h](https://doi.org/10.1039/c5fo00586h) | [26446815](https://www.ncbi.nlm.nih.gov/pubmed/26446815) | metadata signals extractable PD data (IC50) |
| `Hajaji_2017.pdf` | Hajaji S et al., Correlation of radical-scavenging capac…, Experimental parasitology (2017) | pd | 4 | [10.1016/j.exppara.2017.09.011](https://doi.org/10.1016/j.exppara.2017.09.011) | [28919332](https://www.ncbi.nlm.nih.gov/pubmed/28919332) | metadata signals extractable PD data (IC50) |
| `Kim_2021.pdf` | Kim ST et al., Identification of multi-concentration a…, Analytical methods : advanc… (2021) | pd | 4 | [10.1039/d1ay00788b](https://doi.org/10.1039/d1ay00788b) | [34617937](https://www.ncbi.nlm.nih.gov/pubmed/34617937) | metadata signals extractable PD data (concentrationeffect) |
| `da_2025.pdf` | da Silveira TFF et al., Unveiling the impact of thermal water i…, Food chemistry (2025) | pd | 4 | [10.1016/j.foodchem.2024.141481](https://doi.org/10.1016/j.foodchem.2024.141481) | [39366097](https://www.ncbi.nlm.nih.gov/pubmed/39366097) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-11 18:03 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Acharya_2025 | irrelevant | 0 | 0 | The paper is an ethnobiological study of animal-based traditional medicine, not a pharmacokinetic study of chamomile. |
| popPK | Al-Dabbagh_2019 | irrelevant | 0 | 0 | The study reports in vitro antioxidant and anticancer activities (DPPH, MTT) but contains no pharmacokinetic or disposition parameters (CL, V, ka) for chamomile. |
| popPK | Al-Otaibi_2019 | irrelevant | 0 | 0 | The study evaluates the antitumor and hepatoprotective effects of Mitomycin C combined with chamomile oil, not the pharmacokinetics of chamomile itself. |
| popPK | Apraj_2016 | irrelevant | 0 | 0 | The paper studies the in vitro antioxidant and anti-enzyme properties of Citrus reticulata peel, not the pharmacokinetics of chamomile. |
| popPK | Baranauskienė_2022 | irrelevant | 0 | 0 | The paper is a study on the chemical composition and antioxidant properties of Roman chamomile fractions (botanical processing/phytochemistry), not a pharmacokinetic study. |
| popPK | Bensch_2011 | irrelevant | 0 | 0 | The study investigates the antiadhesive activity of herbal extracts against bacteria in vitro and contains no pharmacokinetic data for chamomile. |
| popPK | Boudon_2018 | irrelevant | 0 | 0 | The paper concerns peptide inhibitors of 11β-HSD1 and contains no pharmacokinetic data or parameters for chamomile. |
| PGx | Budzinski_2000 | not_relevant | 0 | 0 | The paper evaluates in vitro CYP3A4 inhibition by chamomile, which is a pharmacokinetic interaction mechanism, but does not report a pharmacogenomic effect where a gene variant changes a PK/PD parameter of chamomile. |
| popPK | Byler_2020 | irrelevant | 0 | 0 | The paper describes in silico virtual screening of natural products against SARS-CoV-2 targets and contains no pharmacokinetic data for chamomile. |
| popPK | Calvo-Gomez_2025 | irrelevant | 0 | 0 | The paper is a review of endophytic bioactive compounds for wound healing and contains no pharmacokinetic data for chamomile. |
| popPK | Chen_2009 | irrelevant | 0 | 0 | The paper studies the melanogenesis inhibitory effects of gallotannins in cell culture, not the pharmacokinetics of chamomile. |
| PGx | Colombo_2014 | not_relevant | 0 | 0 | The paper discusses drug-herb interactions (cyclosporine and chamomile) but does not report a pharmacogenomic effect based on gene variants. |
| popPK | Costello_2023 | irrelevant | 0 | 0 | The paper investigates the morphometric changes in human skin structure related to aging and photoexposure, and contains no pharmacokinetic data for chamomile. |
| popPK | Cuenca-León_2022 | irrelevant | 0 | 0 | This is a bibliographic review on phytotherapy for antifungal resistance and does not contain any quantitative pharmacokinetic data for chamomile. |
| popPK | Dardano_2026 | irrelevant | 0 | 0 | The paper is a review on gut microbiota and epilepsy that does not report any pharmacokinetic parameters for chamomile. |
| popPK | EFSA_2025 | irrelevant | 0 | 0 | The paper is a toxicological risk assessment of bromide and does not contain pharmacokinetic data for chamomile. |
| popPK | El-Saadony_2026 | irrelevant | 0 | 0 | The paper is a comprehensive review of flavonoids in general and does not report specific quantitative pharmacokinetic parameters for chamomile. |
| popPK | El_2024 | irrelevant | 0 | 0 | The paper studies Citrus peels and their antiaging properties in vitro/in silico, not the pharmacokinetics of chamomile. |
| popPK | Elsebai_2022 | irrelevant | 0 | 0 | The paper is a review of essential oils for antiviral activity against SARS-CoV-2 and contains no pharmacokinetic data for chamomile. |
| PGx | Fan_2016 | not_relevant | 0 | 0 | The paper discusses plant specialized metabolites and metabolic pathways, not human pharmacogenomics or the PK/PD of chamomile in humans. |
| popPK | Franco_2020 | irrelevant | 0 | 0 | The paper is an in-vitro study focusing on the enzymatic modification of chamomile infusions and their antioxidant/enzyme inhibitory properties, containing no pharmacokinetic data (CL, V, ka, etc.). |
| PGx | Friedman_2023 | not_relevant | 0 | 0 | The paper is a cross-sectional survey on supplement usage patterns and potential drug interactions; it does not report pharmacogenomic effects on PK or PD parameters of chamomile. |
| popPK | Gangneux_2019 | irrelevant | 0 | 0 | no_text gate: only 297 chars of text extracted (&lt; 400) |
| PGx | Ganzera_2006 | not_relevant | 0 | 0 | The study investigates the in vitro inhibitory effects of chamomile constituents on cytochrome P450 enzymes and does not report any pharmacogenomic effects (gene variants) on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Ginwala_2019 | irrelevant | 0 | 0 | The paper is a review of the anti-inflammatory mechanisms of flavonoids (specifically apigenin) and does not contain pharmacokinetic data for chamomile. |
| popPK | Govindaram_2022 | irrelevant | 0 | 0 | The study focuses on in-vitro cytotoxicity and formulation characteristics of polyherbal phytosomes, not pharmacokinetic disposition parameters. |
| popPK | Gu_2023 | irrelevant | 0 | 0 | The study investigates the toxicological hormetic effects of skin care product mixtures on a bacterial species (Vibrio qinghaiensis), not the pharmacokinetics of chamomile. |
| popPK | Guimarães_2016 | irrelevant | 0 | 0 | no_text gate: only 131 chars of text extracted (&lt; 400) |
| popPK | Habib_2021 | irrelevant | 0 | 0 | The study focuses on the biological activities of citral (from lemongrass) and does not involve the drug chamomile or its pharmacokinetics. |
| popPK | Hajaji_2017 | irrelevant | 0 | 0 | The study investigates the antimicrobial and antioxidant activity of chamomile in vitro, reporting IC50 values, not pharmacokinetic parameters. |
| popPK | Hajaji_2018 | irrelevant | 0 | 0 | The paper reports in-vitro phytochemical and anti-parasitic activity of chamomile, not pharmacokinetic parameters. |
| PGx | Haykal_2025 | not_relevant | 0 | 0 | The paper discusses general SNP profiling in cosmetic dermatology and does not investigate pharmacokinetic or pharmacodynamic parameters of chamomile. |
| PGx | Ikeda_2026 | not_relevant | 0 | 0 | The paper reports the effect of chamomile extract on CYP enzyme expression, but does not investigate how a specific gene variant or genotype alters the pharmacokinetic or pharmacodynamic parameters of chamomile itself. |
| popPK | Inui_2012 | irrelevant | 0 | 0 | The paper discusses the pharmacokinetics of nalfurafine, not chamomile. |
| popPK | Jach_2026 | irrelevant | 0 | 0 | The paper is a narrative review on probiotics and plant bioactives that does not contain original pharmacokinetic data for chamomile. |
| popPK | Kaur_2019 | irrelevant | 0 | 0 | The study focuses on the formulation and photoprotective efficacy of a selenium-based synbiotic cream, not the pharmacokinetics of chamomile. |
| popPK | Kim_2021 | irrelevant | 0 | 0 | The paper is about electronic nose signal processing for fragrance identification and contains no pharmacokinetic data or parameters. |
| popPK | Kondža_2021 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of CYP3A4 enzyme inhibition by flavonoids found in chamomile (e.g., apigenin), not a pharmacokinetic study reporting disposition parameters (CL, V, etc.) for chamomile. |
| PGx | Kondža_2021 | not_relevant | 0 | 0 | The study investigates the enzymatic inhibition of CYP3A4 by flavonoids found in chamomile but does not report any pharmacogenomic effects or changes in pharmacokinetic/pharmacodynamic parameters associated with specific gene variants or genotypes. |
| PGx | Kováčik_2010 | not_relevant | 0 | 0 | The paper studies plant physiology (copper uptake in chamomile) and is not about the pharmacogenomics of a drug's PK/PD. |
| popPK | Koyama_2026 | irrelevant | 0 | 0 | The paper is a review on plant-derived products for dementia and does not report quantitative pharmacokinetic parameters for chamomile. |
| popPK | Kretschmer_2025 | irrelevant | 0 | 0 | The paper is a methodological study on machine learning dataset coverage bias and does not report pharmacokinetic parameters for chamomile. |
| popPK | Kulkarni_2026 | irrelevant | 0 | 0 | This is a systematic review of Ayurvedic treatments for insomnia that does not report pharmacokinetic parameters for chamomile. |
| popPK | Lamas_2024 | irrelevant | 0 | 0 | The study focuses on the cosmetic formulation and in vitro antioxidant properties of strawberry tree berries and beeswax, with no pharmacokinetic data or mention of chamomile. |
| popPK | Lax_2022 | irrelevant | 0 | 0 | The paper is a review of topical corticosteroid use for eczema and does not involve the drug chamomile or report pharmacokinetic parameters. |
| popPK | Ledwoń_2023 | irrelevant | 0 | 0 | The study investigates tyrosinase inhibitors in murine melanoma cells and does not involve chamomile or pharmacokinetic analysis. |
| popPK | Liang_2019 | irrelevant | 0 | 0 | The paper analyzes the nutritional composition and in-vitro antioxidant activity of Moringa oleifera, not the pharmacokinetics of chamomile. |
| popPK | Lo_2009 | irrelevant | 0 | 0 | The study investigates the tyrosinase inhibition activity of Sophora japonica compounds in melanocytes, not the pharmacokinetics of chamomile. |
| popPK | Ludwig_2021 | irrelevant | 0 | 0 | The study investigates heart rate changes in preterm infants following a nursing intervention and does not involve chamomile or pharmacokinetics. |
| popPK | Luo_2026 | irrelevant | 0 | 0 | The paper is a meta-analysis of placebo responses in acne treatment and contains no pharmacokinetic data or parameters for chamomile. |
| PGx | Maliakal_2001 | not_relevant | 1 | 1 | The study measures the effect of drinking chamomile tea on rat liver enzyme activities (in vitro), rather than how a genetic variant affects the PK/PD parameters of chamomile itself. |
| popPK | Mansouri_2026 | irrelevant | 0 | 0 | This is a review of botanical adjuvants in oncology that does not focus on chamomile and contains no pharmacokinetic parameters for the subject drug. |
| popPK | Mo_2025 | irrelevant | 0 | 0 | The paper focuses on the mechanism of echinacoside (from Cistanche) inhibiting TRPV3 channels, not chamomile pharmacokinetics, and contains no PK data for chamomile. |
| popPK | Obrador_2026 | irrelevant | 0 | 0 | The paper is a review on radiomitigators and does not contain pharmacokinetic data or mention chamomile. |
| popPK | Oka_2026 | irrelevant | 0 | 0 | The paper is a clinical trial regarding physical therapy interventions for lower-limb lymphedema and contains no pharmacokinetic data for chamomile. |
| popPK | Papadopoulou_2025 | irrelevant | 0 | 0 | The paper is a review on marine by-products in cosmetics and does not contain pharmacokinetic data for chamomile. |
| popPK | Pei_2024 | irrelevant | 0 | 0 | The study investigates allergenic potencies of skin-contact products using an in-vitro cell activation test, not the pharmacokinetics of chamomile. |
| popPK | Peng_2017 | irrelevant | 0 | 0 | The paper investigates the anti-melanogenic properties of 10-hydroxy-2-decenoic acid from royal jelly, not the pharmacokinetics of chamomile. |
| PGx | Prasher_2025 | not_relevant | 0 | 0 | The paper is a review of the anticancer properties and pharmacokinetics of bisabolol, mentioning CYP metabolism generally but reporting no specific pharmacogenomic effects (gene variant -&gt; PK/PD change). |
| popPK | Priyanka_2026 | irrelevant | 0 | 0 | The paper is a review of Azadirachta indica (Neem) and does not study chamomile or provide any pharmacokinetic data. |
| popPK | Qasem_2022 | irrelevant | 0 | 0 | The study investigates the chemical composition and biological activities (antioxidant, antimicrobial, etc.) of chamomile essential oils, but contains no pharmacokinetic parameters. |
| popPK | Rodriguez-Fragoso_2008 | irrelevant | 0 | 0 | This is a general review of herbal medicine safety and efficacy without specific quantitative pharmacokinetic parameter values for chamomile. |
| popPK | Safayhi_1994 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of chamazulene's inhibition of leukotriene formation and does not report any pharmacokinetic parameters. |
| popPK | Saptarini_2026 | irrelevant | 0 | 0 | The study focuses on moringa-derived phytosterols and does not investigate the pharmacokinetics of chamomile. |
| popPK | Sato_2024 | irrelevant | 0 | 0 | The paper investigates the hyaluronidase inhibition activity of alpha-ketoglutarate produced by lactic acid bacteria and contains no pharmacokinetic data for chamomile. |
| popPK | Schinckel_2021 | irrelevant | 0 | 0 | The study investigates regional ventilation patterns in neonates and does not report pharmacokinetic parameters for chamomile or any drug. |
| PGx | Shahrokni_2009 | not_relevant | 0 | 0 | The paper discusses the pharmacogenomic effect of TYMS on 5-fluorouracil, not chamomile. |
| popPK | Sheikholeslami_2025 | irrelevant | 0 | 0 | The study focuses on pharmacodynamic anticonvulsant effects and dose-response modeling, not pharmacokinetic parameters like clearance or volume. |
| popPK | Sheydaei_2025 | irrelevant | 0 | 0 | The paper is an ethnobotanical and phytochemical study of Tripleurospermum disciforme (a chamomile species) focusing on traditional uses, chemical profiling, and in vitro antioxidant/cytotoxicity assays, with no pharmacokinetic parameters reported. |
| popPK | Shishido_2026 | irrelevant | 0 | 0 | The paper investigates the effects of bed baths on skin barrier function in older patients and does not involve chamomile or pharmacokinetic parameters. |
| popPK | Stevens_2023 | irrelevant | 0 | 0 | This is a systematic review on nanoparticle delivery of flavonoids and cytokine regulation, containing no specific pharmacokinetic parameters for chamomile. |
| popPK | Stoll_2026 | irrelevant | 0 | 0 | The paper investigates transepidermal water loss and skin hydration in preterm infants and does not report pharmacokinetic parameters for chamomile. |
| popPK | Surendran_2021 | irrelevant | 0 | 0 | The paper is a review of myrcene (a monoterpene) and does not report pharmacokinetic parameters for chamomile. |
| popPK | Sušjan-Leite_2026 | irrelevant | 0 | 0 | The paper is a review about small activating RNAs (saRNAs) and contains no pharmacokinetic data for chamomile. |
| popPK | Taheri_2011 | irrelevant | 0 | 0 | This is a general review on herbs in dentistry that mentions chamomile only in the context of its therapeutic applications, containing no pharmacokinetic data or models. |
| popPK | Taliwe_2026 | irrelevant | 0 | 0 | The paper is a review of mechanisms and therapeutic targets of Asteraceae botanicals, focusing on inflammation and cancer signaling pathways, and contains no pharmacokinetic data or quantitative disposition parameters for chamomile. |
| popPK | Tan_2021 | irrelevant | 0 | 0 | The paper is a systematic review of warfarin interactions and does not report pharmacokinetic parameters for chamomile. |
| popPK | Tsai_2017 | irrelevant | 0 | 0 | The paper analyzes the chemical composition and in-vitro bioactivity of pomelo leaf essential oil, not the pharmacokinetics of chamomile. |
| popPK | Ueki_2013 | irrelevant | 0 | 0 | The paper investigates the anti-UV activity of synthesized azulene compounds in cell lines and contains no pharmacokinetic data for chamomile. |
| popPK | Varas_2026 | irrelevant | 0 | 0 | The paper evaluates essential oil dry shampoos for dermatological safety in dogs and mice, containing no pharmacokinetic data for chamomile. |
| popPK | Wali_2026 | irrelevant | 0 | 0 | The paper is a review of natural kinase inhibitors in lung cancer and does not contain pharmacokinetic studies or quantitative disposition parameters for chamomile. |
| popPK | Wang_2018 | irrelevant | 0 | 0 | The paper describes a mathematical method for fitting concentration-response curves (toxicity) for ionic liquids in bacteria, not a pharmacokinetic study of chamomile. |
| popPK | Wangthong_2010 | irrelevant | 0 | 0 | The study evaluates the safety and biological activities of Thanaka bark and does not involve the pharmacokinetics of chamomile. |
| PGx | Williams_2016 | not_relevant | 0 | 0 | The paper investigates the effects of phthalate exposure in Drosophila and does not involve chamomile or pharmacogenomics. |
| popPK | Wu_2018 | irrelevant | 0 | 0 | The paper describes the in vitro antioxidant activity of a peptide from pearl oyster, not the pharmacokinetics of chamomile. |
| popPK | Yonezawa_2024 | irrelevant | 0 | 0 | The study investigates the association between skin cytokines and symptoms in newborns and does not involve the drug chamomile or any pharmacokinetic analysis. |
| popPK | da_2025 | irrelevant | 0 | 0 | The study investigates the impact of thermal water on the phytochemical composition and bioactivity (antimicrobial/antioxidant) of chamomile infusions, but does not measure pharmacokinetic parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bchamomile%5D&amp;body=Drug%3A%20chamomile%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_chamomile%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
