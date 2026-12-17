<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Citrus junos fruit&quot;}]"></div>

# Citrus junos fruit

- **generic name:** Citrus junos fruit
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14348](https://go.drugbank.com/drugs/DB14348) · **PubChem:** none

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
| 2026-12-15 00:49 | 13:56 | 0/0/0 | 0/0/0 | 0/0/0 | 612,143/79,605 | einfracz / qwen3.8-27b | 13 | 1/12 | 13/0 | 0 |

## Coverage

- **PubMed hits:** 459 matched, 150 returned
- **screened:** 12  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_10 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Bodenlenz_2012.pdf` | Bodenlenz M et al., Dermal PK/PD of a lipophilic topical dr…, European journal of pharmac… (2012) | pd | 5 | [10.1016/j.ejpb.2012.04.009](https://doi.org/10.1016/j.ejpb.2012.04.009) | [22554768](https://www.ncbi.nlm.nih.gov/pubmed/22554768) | metadata signals extractable PD data (PK/PD) |
| `Demana_1997.pdf` | Demana PH et al., Evaluation of the proposed FDA pilot do…, Pharmaceutical research (1997) | pd | 5 | [10.1023/a:1012089803281](https://doi.org/10.1023/a:1012089803281) | [9098871](https://www.ncbi.nlm.nih.gov/pubmed/9098871) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Singh_1999.pdf` | Singh GJ et al., Development of in vivo bioequivalence m…, Clinical pharmacology and t… (1999) | pd | 5 | [10.1053/cp.1999.v66.a101209](https://doi.org/10.1053/cp.1999.v66.a101209) | [10546918](https://www.ncbi.nlm.nih.gov/pubmed/10546918) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Fontes_2022.pdf` | Fontes Barbosa M et al., Cholinesterase inhibitors assessment of…, Bioorganic chemistry (2022) | pd | 4 | [10.1016/j.bioorg.2021.105593](https://doi.org/10.1016/j.bioorg.2021.105593) | [35114523](https://www.ncbi.nlm.nih.gov/pubmed/35114523) | metadata signals extractable PD data (IC50) |
| `Rath_2022.pdf` | Rath S et al., Application of Emax model to assess the…, Basic & clinical pharmacolo… (2022) | pd | 4 | [10.1111/bcpt.13759](https://doi.org/10.1111/bcpt.13759) | [35639025](https://www.ncbi.nlm.nih.gov/pubmed/35639025) | metadata signals extractable PD data (Emax) |
| `Tsai_2004.pdf` | Tsai JC et al., Evaluation of in vivo bioequivalence me…, Journal of pharmaceutical s… (2004) | pd | 4 | [10.1002/jps.10536](https://doi.org/10.1002/jps.10536) | [14648650](https://www.ncbi.nlm.nih.gov/pubmed/14648650) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Zang_2016.pdf` | Zang YN et al., Use of a dose-response model to guide f…, International journal of cl… (2016) | pd | 4 | [10.5414/CP202486](https://doi.org/10.5414/CP202486) | [26709597](https://www.ncbi.nlm.nih.gov/pubmed/26709597) | metadata signals extractable PD data (Emax) |
| `Achterbergh_2016.pdf` | Achterbergh R et al., A short-term high fat diet increases ex…, Expert opinion on drug meta… (2016) | pgx | 7 | [10.1080/17425255.2016.1192126](https://doi.org/10.1080/17425255.2016.1192126) | [27216294](https://www.ncbi.nlm.nih.gov/pubmed/27216294) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Achterbergh_2022.pdf` | Achterbergh R et al., Short-Term High-Fat Diet Alters Acetami…, Therapeutic drug monitoring (2022) | pgx | 7 | [10.1097/FTD.0000000000000993](https://doi.org/10.1097/FTD.0000000000000993) | [35500453](https://www.ncbi.nlm.nih.gov/pubmed/35500453) | metadata signals extractable PGX data (CYP2E1, PK/PD-context) |
| `Nikrandt_2022.pdf` | Nikrandt G et al., Functional single-nucleotide polymorphi…, Nutrition research (New Yor… (2022) | pgx | 5 | [10.1016/j.nutres.2022.06.003](https://doi.org/10.1016/j.nutres.2022.06.003) | [35905656](https://www.ncbi.nlm.nih.gov/pubmed/35905656) | metadata signals extractable PGX data (CYP1A2) |

<sub>queue written 2026-12-15 00:48 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdul_2025 | irrelevant | 0 | 0 | The study is a clinical trial protocol for lignocaine (lidocaine) and does not involve the drug citrus_junos_fruit. |
| popPK | Achterbergh_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of midazolam, omeprazole, metoprolol, S-warfarin, and caffeine, not citrus_junos_fruit. |
| PGx | Achterbergh_2016 | not_relevant | 0 | 0 | The paper studies the effect of diet on midazolam and omeprazole, not a pharmacogenomic effect on citrus_junos_fruit. |
| popPK | Achterbergh_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of acetaminophen, not citrus_junos_fruit. |
| PGx | Achterbergh_2022 | not_relevant | 0 | 0 | The paper studies acetaminophen metabolism, not citrus_junos_fruit. |
| popPK | Ackermann_1998 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of 5-aminolaevulinic acid (ALA) and its metabolite protoporphyrin IX, not citrus_junos_fruit. |
| popPK | Al-Madhagy_2026 | irrelevant | 0 | 0 | The paper is a clinical trial on scar prevention using botulinum toxin, laser, and silicone, and does not involve the drug citrus_junos_fruit or any pharmacokinetic analysis. |
| PGx | Al-Subaiyel_2024 | not_relevant | 0 | 0 | The paper reports on the synthesis and wound-healing efficacy of silver nanoparticles derived from Trigonella foenum-graecum, not the pharmacogenomics of citrus_junos_fruit. |
| popPK | Amini_2026 | irrelevant | 0 | 0 | The study investigates pain reduction from topical analgesics (piroxicam, diclofenac, EMLA) and does not involve citrus_junos_fruit or report any pharmacokinetic parameters. |
| popPK | Ashford_2025 | irrelevant | 0 | 0 | The study investigates cerebral blood flow responses to heavy cream ingestion and does not report pharmacokinetic parameters for citrus_junos_fruit. |
| popPK | Balfour_1992 | irrelevant | 0 | 0 | The paper is a review of terbinafine, which is a different drug from the subject citrus_junos_fruit. |
| popPK | Berr_1992 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of retinyl palmitate-labeled chylomicron remnants, not the drug citrus_junos_fruit. |
| popPK | Bertuccioli_2026 | irrelevant | 0 | 0 | The paper is a nutritional study on ice cream formulations and does not involve the drug citrus_junos_fruit or any pharmacokinetic parameters. |
| popPK | Bidawid_2000 | irrelevant | 0 | 0 | The paper studies the thermal inactivation of hepatitis A virus in dairy products, not the pharmacokinetics of citrus_junos_fruit. |
| PGx | Bieber_2023 | not_relevant | 0 | 0 | The paper studies the genetic modulation of a disease model (psoriasis) in mice, not the pharmacokinetics or pharmacodynamics of citrus_junos_fruit. |
| popPK | Bodenlenz_2012 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of a p-38 inhibitor (BCT194) in psoriatic patients, not citrus_junos_fruit. |
| popPK | Bodenlenz_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of clobetasol-17-propionate (CP-17), not citrus_junos_fruit. |
| popPK | Bolatkyzy_2025 | irrelevant | 0 | 0 | The paper is a review of phytochemistry and pharmacology of medicinal plants for skin disorders and does not contain any pharmacokinetic data for citrus_junos_fruit. |
| PGx | Byrne_2017 | not_relevant | 0 | 0 | The paper studies the polymorphism of fusidic acid, not the pharmacogenomics of citrus_junos_fruit. |
| popPK | Chen_2017 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics and chemical composition of a Chinese herbal formula in rats, with no mention of citrus_junos_fruit or its pharmacokinetic parameters. |
| PGx | Chibwesha_2025 | not_relevant | 0 | 0 | The paper describes a clinical trial for cervical cancer treatment and does not mention citrus_junos_fruit or any pharmacogenomic effects. |
| PGx | Chibwesha_2026 | not_relevant | 0 | 0 | The paper reports clinical trial outcomes for 5-fluorouracil in cervical precancer and does not involve citrus_junos_fruit or pharmacogenomic analysis. |
| PGx | Chibwesha_2026_2 | not_relevant | 0 | 0 | The paper is a clinical trial protocol for cervical cancer treatment and does not involve citrus_junos_fruit or pharmacogenomics. |
| PGx | Cohen_2026 | not_relevant | 0 | 0 | The paper is a case report on the treatment of basal cell carcinoma with imiquimod and does not mention citrus_junos_fruit or any pharmacogenomic effects. |
| popPK | Cuzin_2016 | irrelevant | 0 | 0 | The paper discusses alprostadil cream for erectile dysfunction and does not involve citrus_junos_fruit or its pharmacokinetics. |
| popPK | De_2026 | irrelevant | 0 | 0 | The paper describes the development of a nanobody-based immunotracer for CD69 imaging in mice and does not report pharmacokinetic parameters for citrus_junos_fruit. |
| PGx | Dede_2007 | not_relevant | 0 | 0 | The paper studies the effect of HPV genotype on the clinical outcome of imiquimod therapy, not the effect of a human gene variant on the PK/PD of citrus_junos_fruit. |
| popPK | Demana_1997 | irrelevant | 0 | 0 | The study evaluates bioequivalence methodology for topical betamethasone 17-valerate, not the pharmacokinetics of citrus_junos_fruit. |
| popPK | Dorr_1985 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of vinca alkaloids (vinblastine, vindesine, vincristine) in mice, not citrus_junos_fruit. |
| popPK | Ekstrand_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cannabidiol (CBD) and cannabidiolic acid (CBDA) in horses, not citrus_junos_fruit. |
| popPK | Faergemann_2002 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effects of thyroid hormone analogues on skin atrophy in mice and does not involve citrus_junos_fruit or report any pharmacokinetic parameters. |
| popPK | Figueiredo_2020 | irrelevant | 0 | 0 | The paper studies the wound healing activity of Sorocea guilleminiana, not the pharmacokinetics of citrus_junos_fruit. |
| popPK | Fontes_2022 | irrelevant | 0 | 0 | The paper studies cholinesterase inhibition by alkaloids from Annona crassiflora, not the pharmacokinetics of citrus_junos_fruit. |
| popPK | García_1992 | irrelevant | 0 | 0 | The study focuses on the antifungal drug flutrimazole, not citrus_junos_fruit, and reports MICs and efficacy data rather than PK parameters for the target drug. |
| popPK | Ghonia_2026 | irrelevant | 0 | 0 | The paper describes in vitro anticancer activity of novel compounds against MCF-7 cells and does not involve citrus_junos_fruit or pharmacokinetic parameters. |
| popPK | Goodman_1992 | irrelevant | 0 | 0 | The paper is an epidemiological study on diet and lung cancer risk, containing no pharmacokinetic data for citrus_junos_fruit. |
| PGx | Goorney_2004 | not_relevant | 0 | 0 | The paper reports a clinical case of treating Bowenoid papulosis with imiquimod and does not involve citrus_junos_fruit or any pharmacogenomic analysis. |
| popPK | Gossai_2009 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of chocolate flavanols (catechin and epicatechin) in rats, not citrus_junos_fruit. |
| popPK | Gowans_2026 | irrelevant | 0 | 0 | The paper is a review on organ-on-chip technologies for long-acting therapeutics and does not report any pharmacokinetic parameters for citrus_junos_fruit. |
| popPK | Greene_2017 | irrelevant | 0 | 0 | The paper is a toxicity review of methyl salicylate, not a pharmacokinetic study of citrus_junos_fruit. |
| popPK | Griffiths_1993 | irrelevant | 0 | 0 | The paper describes an in vivo assay for topical retinoic acid in human skin and does not involve citrus_junos_fruit or report any pharmacokinetic parameters. |
| popPK | Hafez_2024 | irrelevant | 0 | 0 | The paper is a review of Vachellia nilotica (Acacia) and does not study citrus_junos_fruit or report any pharmacokinetic parameters. |
| popPK | Hakk_2016 | irrelevant | 0 | 0 | The study focuses on the distribution of seven unrelated animal drugs (e.g., penicillin G, ivermectin) in cow milk and does not involve citrus_junos_fruit. |
| popPK | Haroutiunian_2010 | irrelevant | 0 | 0 | The paper is a review of topical NSAIDs and does not report pharmacokinetic parameters for citrus_junos_fruit. |
| popPK | Hu_2014 | irrelevant | 0 | 0 | The paper is a meta-analysis on the association between dairy foods and stroke risk, containing no pharmacokinetic data for citrus_junos_fruit. |
| popPK | Hwang_2026 | irrelevant | 0 | 0 | The paper is a review of intravaginal formulations for vaginal disorders and does not report pharmacokinetic parameters for citrus_junos_fruit. |
| popPK | Isakov_2026 | irrelevant | 0 | 0 | The study evaluates the glycemic response to brazzein-sweetened ice cream and does not report pharmacokinetic parameters for citrus_junos_fruit. |
| popPK | Ito_1991 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of clonidine, not citrus_junos_fruit. |
| PGx | Jasso-Olivares_2025 | not_relevant | 0 | 0 | The paper reports clinical outcomes of roflumilast for nail psoriasis and does not mention citrus_junos_fruit or any pharmacogenomic effects on PK/PD parameters. |
| popPK | Jett_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for tapinarof, not citrus_junos_fruit. |
| popPK | Kim_2026 | irrelevant | 0 | 0 | The study investigates tooth discoloration from coffee and is unrelated to the pharmacokinetics of citrus_junos_fruit. |
| popPK | Kucukbagriacik_2026 | irrelevant | 0 | 0 | The study investigates coffee-derived nanoparticles in a rat model of Alzheimer's disease and does not report pharmacokinetic parameters for citrus_junos_fruit. |
| PGx | Kumar_2014 | not_relevant | 0 | 0 | The paper is a clinical trial comparing treatments for anogenital warts and does not involve citrus_junos_fruit or pharmacogenomic analysis. |
| popPK | Lammers_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of midazolam, not citrus_junos_fruit. |
| PGx | Lammers_2018 | not_relevant | 0 | 0 | The paper studies the effect of nutritional status (fasting/diet) on midazolam pharmacokinetics, not the effect of a gene variant on citrus_junos_fruit. |
| popPK | Leohr_2020 | irrelevant | 0 | 0 | The study investigates sensory perception of sweet and fat preferences in humans and contains no pharmacokinetic data for citrus_junos_fruit. |
| popPK | Leohr_2021 | irrelevant | 0 | 0 | The paper is a sensory science study on dairy solutions and does not involve the drug citrus_junos_fruit or pharmacokinetics. |
| popPK | Li_2023 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of lidocaine/prilocaine, not citrus_junos_fruit. |
| PGx | Li_2026 | not_relevant | 0 | 0 | The paper discusses the genetics of myopia and refractive errors, not the pharmacogenomics of citrus_junos_fruit. |
| popPK | Litvin_2026 | irrelevant | 0 | 0 | The paper is a study on retinal electrophysiology in retinitis pigmentosa and does not involve the drug citrus_junos_fruit or any pharmacokinetic analysis. |
| PGx | Lorincz_2018 | not_relevant | 0 | 0 | The paper discusses Wilson disease and copper metabolism disorders, not the pharmacokinetics or pharmacodynamics of citrus_junos_fruit. |
| popPK | Loughrey_2026 | irrelevant | 0 | 0 | The paper is a study on Leishmania donovani parasite dissemination in mice and does not involve the drug citrus_junos_fruit or any pharmacokinetic parameters. |
| popPK | Luger_2001 | irrelevant | 0 | 0 | The paper is a clinical efficacy and safety study for SDZ ASM 981 (an ascomycin derivative) in atopic dermatitis, not a pharmacokinetic study of citrus_junos_fruit. |
| popPK | MacDermott-Opeskin_2026 | irrelevant | 0 | 0 | The paper is a computational blind challenge on coronavirus drug discovery and does not involve citrus_junos_fruit or any pharmacokinetic parameters. |
| popPK | Magnano_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of sildenafil, not citrus_junos_fruit. |
| popPK | Mahomed_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetics for HIV monoclonal antibodies (PGDM1400LS, VRC07-523LS, PGT121.414.LS), not citrus_junos_fruit. |
| popPK | Maleki_2024 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for brepocitinib, not citrus_junos_fruit. |
| popPK | Mary_2022 | irrelevant | 0 | 0 | The paper is a clinical trial regarding menopause and pain syndrome, not a pharmacokinetic study of citrus_junos_fruit. |
| popPK | Matharoo_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of adapalene, not citrus_junos_fruit. |
| popPK | Mazzetti_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of clascoterone, not citrus_junos_fruit. |
| PGx | Mehta_2011 | not_relevant | 0 | 0 | The paper evaluates the clinical efficacy of tazarotene for psoriasis and does not involve citrus_junos_fruit or any pharmacogenomic analysis. |
| popPK | Meinke_2012 | irrelevant | 0 | 0 | The paper studies the photoprotective and antioxidant effects of hyperforin (from St. John's Wort), not the pharmacokinetics of citrus_junos_fruit. |
| PGx | Micali_2008 | not_relevant | 0 | 0 | The paper reports on the clinical efficacy of imiquimod for lentigo maligna and does not involve citrus_junos_fruit or any pharmacogenomic analysis. |
| popPK | Mirra_2024 | irrelevant | 0 | 0 | The study investigates the nociceptive withdrawal reflex in pigs under propofol anesthesia and does not report pharmacokinetic parameters for citrus_junos_fruit. |
| popPK | Moreno_2026 | irrelevant | 0 | 0 | The paper is a clinical trial evaluating the efficacy of topical betulinic acid for equine tumors and does not report any pharmacokinetic parameters for citrus_junos_fruit. |
| popPK | Murillo_2019 | irrelevant | 0 | 0 | The paper describes the antileishmanial activity and cytotoxicity of ent-beyerene diterpenoids, not the pharmacokinetics of citrus_junos_fruit. |
| popPK | Muñoz_2019 | irrelevant | 0 | 0 | The study evaluates the therapeutic efficacy of topical pentamidine in mice and does not report pharmacokinetic parameters for citrus_junos_fruit. |
| popPK | Naeem_2024 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of sunitinib, not citrus_junos_fruit. |
| PGx | Naeem_2024 | not_relevant | 0 | 0 | The paper studies sunitinib, not citrus_junos_fruit. |
| popPK | Naganarasimha_2025 | irrelevant | 0 | 0 | The paper studies coconut milk-derived peptides for anti-diabetic activity and does not involve the drug citrus_junos_fruit or its pharmacokinetics. |
| popPK | Nakijoba_2025 | irrelevant | 0 | 0 | The paper is a cross-sectional survey on medicine use during breastfeeding and does not report pharmacokinetic parameters for citrus_junos_fruit. |
| PGx | Nikrandt_2022 | not_relevant | 0 | 0 | The paper studies the effect of CYP1A2 genotype on coffee intake, not the pharmacokinetics or pharmacodynamics of citrus_junos_fruit. |
| popPK | OConnor_2022 | irrelevant | 0 | 0 | The paper is a clinical trial on executive function in preadolescents and does not involve the drug citrus_junos_fruit or any pharmacokinetic analysis. |
| popPK | Obrador_2026 | irrelevant | 0 | 0 | The paper is a review of radiomitigators for radiation injury and does not contain any pharmacokinetic data for citrus_junos_fruit. |
| popPK | Ozdin_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of acyclovir, not citrus_junos_fruit. |
| PGx | Ozolins_2010 | not_relevant | 0 | 0 | The paper concerns basal cell carcinoma treatment and does not involve citrus_junos_fruit. |
| popPK | Paddison_2012 | irrelevant | 0 | 0 | The paper is a health services research study on case-mix adjustment in primary care surveys and contains no pharmacokinetic data for citrus_junos_fruit. |
| popPK | Pai_2026 | irrelevant | 0 | 0 | The paper is a review of extemporaneous formulations for pediatric patients and does not report any pharmacokinetic parameters for citrus_junos_fruit. |
| popPK | Peng_2017 | irrelevant | 0 | 0 | The study investigates the anti-melanogenic properties of 10-hydroxy-2-decenoic acid (10-HDA) in cells and mice, not the pharmacokinetics of citrus_junos_fruit. |
| popPK | Pershing_1992 | irrelevant | 0 | 0 | The study investigates the bioavailability of betamethasone dipropionate, not citrus_junos_fruit. |
| popPK | Pershing_1994 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ketoconazole and miconazole, not citrus_junos_fruit. |
| popPK | Phillips_2004 | irrelevant | 0 | 0 | The paper is a nutritional epidemiology study regarding snack food intake and weight status, containing no pharmacokinetic data for citrus_junos_fruit. |
| popPK | Punwani_2012 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and efficacy of INCB018424, not citrus_junos_fruit. |
| popPK | Punwani_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of INCB018424, not citrus_junos_fruit. |
| popPK | Queille-Roussel_2016 | irrelevant | 0 | 0 | The study is a pharmacodynamic vasoconstriction study of calcipotriol and betamethasone, not a pharmacokinetic study of citrus_junos_fruit. |
| popPK | Ramírez-Carrillo_2026 | irrelevant | 0 | 0 | The paper is a review on lignan production and biological activities, containing no pharmacokinetic data for citrus_junos_fruit. |
| popPK | Rani_2026 | irrelevant | 0 | 0 | The paper is a review of quercetin for burn healing and does not involve citrus_junos_fruit or report any pharmacokinetic parameters. |
| popPK | Rath_2020 | irrelevant | 0 | 0 | The study investigates the dermatopharmacokinetics of metronidazole, not citrus_junos_fruit. |
| popPK | Rath_2022 | irrelevant | 0 | 0 | The study evaluates the potency of topical corticosteroids (clobetasol propionate and mometasone furoate) using an Emax model, which is unrelated to the pharmacokinetics of citrus_junos_fruit. |
| popPK | Rav_2026 | irrelevant | 0 | 0 | The paper is a clinical study on the efficacy of topical analgesics (amitriptyline, ketamine, lidocaine) for pain control and does not involve the drug citrus_junos_fruit or report any pharmacokinetic parameters. |
| popPK | Rhee_2026 | irrelevant | 0 | 0 | The paper describes a GPCR antagonism strategy using bispecific antibodies and does not report pharmacokinetic parameters for citrus_junos_fruit. |
| popPK | Roberts_2004 | irrelevant | 0 | 0 | The paper discusses a general compartmental model for skin reservoirs of topically applied solutes (specifically steroids) and does not report pharmacokinetic parameters for citrus_junos_fruit. |
| popPK | Robledo_2015 | irrelevant | 0 | 0 | The paper studies the antileishmanial activity of a flavanone from Picramnia gracilis fruit, not the pharmacokinetics of citrus_junos_fruit. |
| popPK | Rodrigues_2008 | irrelevant | 0 | 0 | The paper studies the antimicrobial peptide gomesin in melanoma models, not the pharmacokinetics of citrus_junos_fruit. |
| popPK | Sakuramoto_2018 | irrelevant | 0 | 0 | The paper describes the physical properties (viscosity, adhesiveness) of a dental paste for stomatitis and does not contain any pharmacokinetic data for citrus_junos_fruit. |
| popPK | Samuel_2005 | irrelevant | 0 | 0 | The paper is a review of interventions for photodamaged skin and does not contain any pharmacokinetic data for citrus_junos_fruit. |
| popPK | Semnani-Azad_2020 | irrelevant | 0 | 0 | The paper is a meta-analysis of epidemiological studies on metabolic syndrome and diet, containing no pharmacokinetic data for citrus_junos_fruit. |
| popPK | She_2025 | irrelevant | 0 | 0 | The paper investigates the antimicrobial activity of bunamidine hydrochloride against bacteria, not the pharmacokinetics of citrus_junos_fruit. |
| popPK | Shin_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of parabens (methyl-, ethyl-, and propylparaben), not citrus_junos_fruit. |
| popPK | Singh_1999 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamic modeling of dermatologic corticosteroids and does not involve the drug citrus_junos_fruit. |
| popPK | Smith_1997 | irrelevant | 0 | 0 | The paper discusses histopathologic features of sulfur mustard exposure in animal models and does not involve the drug citrus_junos_fruit or any pharmacokinetic parameters. |
| popPK | Snow_1980 | irrelevant | 0 | 0 | The paper describes the enzymatic kinetics of bovine milk fat globule membrane 5'-nucleotidase and is unrelated to the pharmacokinetics of citrus_junos_fruit. |
| popPK | Soo_2025 | irrelevant | 0 | 0 | The paper is a review of tranexamic acid delivery systems for melasma and does not involve citrus_junos_fruit or report any pharmacokinetic parameters. |
| PGx | Spenny_2007 | not_relevant | 0 | 0 | The paper reports clinical outcomes of imiquimod treatment for lentigo maligna and does not involve citrus_junos_fruit or pharmacogenomic analysis. |
| popPK | Storgaard_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Δ9-tetrahydrocannabinol (THC), not citrus_junos_fruit. |
| popPK | Sukhram_2026 | irrelevant | 0 | 0 | The paper is a scoping review on ketamine in diabetes and does not report pharmacokinetic parameters for citrus_junos_fruit. |
| popPK | Sun_2024 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of desonide, not citrus_junos_fruit. |
| popPK | Szederkényi_2024 | irrelevant | 0 | 0 | The paper studies the transdermal delivery of caffeine and anti-inflammatory drugs (dexamethasone, piroxicam, indomethacin, diclofenac) in mouse and rat skin, and does not mention or study citrus_junos_fruit. |
| popPK | Talwar_2008 | irrelevant | 0 | 0 | The paper describes a polyherbal microbicide (Basant) and its antimicrobial/antiviral activity, not the pharmacokinetics of citrus_junos_fruit. |
| popPK | Te_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of oestriol (E3), not citrus_junos_fruit. |
| PGx | Tegeder_2002 | not_relevant | 0 | 0 | The paper reports pharmacokinetics of 8-methoxypsoralen in healthy subjects but does not investigate any gene variants or pharmacogenomic effects. |
| popPK | Thi_2025 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of buprenorphine in rabbits, not citrus_junos_fruit. |
| popPK | Thompson_1993 | irrelevant | 0 | 0 | The paper is a clinical trial on the efficacy of sunscreen in preventing solar keratoses and contains no pharmacokinetic data for citrus_junos_fruit. |
| popPK | Tsai_2004 | irrelevant | 0 | 0 | The study evaluates the pharmacodynamics of clobetasol 17-propionate, not the pharmacokinetics of citrus_junos_fruit. |
| PGx | Vale_2003 | not_relevant | 0 | 0 | The paper discusses pharmacogenomic effects of ethnicity on anesthetic and other drugs, but does not mention citrus_junos_fruit. |
| popPK | Wang_2010 | irrelevant | 0 | 0 | The study investigates the dermatopharmacokinetics of Liangfu Cream ingredients (paeonol, dictamnine, etc.) in rats, not citrus_junos_fruit. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for ciprofol, not citrus_junos_fruit. |
| popPK | Worm_2022 | irrelevant | 0 | 0 | The paper is a clinical efficacy trial for delgocitinib in chronic hand eczema and does not report pharmacokinetic parameters for citrus_junos_fruit. |
| popPK | Wu_2016 | irrelevant | 0 | 0 | The study investigates the neurotoxic effects of hydroquinone, isotretinoin, and tacrolimus in mice, and does not involve citrus_junos_fruit or its pharmacokinetics. |
| PGx | Yarandi_2014 | not_relevant | 0 | 0 | The paper discusses copper deficiency and a gene variant (MTHFR) in the context of a case report, not a pharmacogenomic effect on the PK/PD of citrus_junos_fruit. |
| popPK | Yazdanparast_2006 | irrelevant | 0 | 0 | The paper studies the effect of thyroid hormone analogues on skin atrophy in mice and does not involve the drug citrus_junos_fruit or any pharmacokinetic parameters. |
| popPK | Zang_2016 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics (dose-response) of benvitimod cream for psoriasis, not the pharmacokinetics of citrus_junos_fruit. |
| popPK | Zhao_2022 | irrelevant | 0 | 0 | The study is a cross-sectional epidemiological analysis of dairy intake and chronic diseases, containing no pharmacokinetic data for citrus_junos_fruit. |
| popPK | unknown_1983 | irrelevant | 0 | 0 | The paper is a carcinogenicity study of allyl isovalerate in rats and mice, not a pharmacokinetic study of citrus_junos_fruit. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcitrus_junos_fruit%5D&amp;body=Drug%3A%20citrus_junos_fruit%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_citrus_junos_fruit%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
