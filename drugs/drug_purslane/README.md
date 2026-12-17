<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Purslane&quot;}]"></div>

# Purslane

- **generic name:** Purslane
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14327](https://go.drugbank.com/drugs/DB14327) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Purslane">Wikipedia</a></small></p>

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
| 2026-12-15 00:35 | 22:18 | 0/0/0 | 0/0/0 | 0/0/0 | 941,505/25,584 | einfracz / qwen3.8-27b | 29 | 16/13 | 29/0 | 0 |

## Coverage

- **PubMed hits:** 361 matched, 167 returned
- **screened:** 29  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_15 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Cheng_2012.pdf` | Cheng Z et al., LC determination and pharmacokinetic st…, Natural product research (2012) | popPK | 10 | [10.1080/14786419.2011.648193](https://doi.org/10.1080/14786419.2011.648193) | [22250700](https://pubmed.ncbi.nlm.nih.gov/22250700) | The study reports pharmacokinetic parameters for purslane components in rats, but the specific numeric values are not present in the provided evidence. |
| `Ying_2018.pdf` | Ying Z et al., Pharmacokinetics and metabolism of oler…, Biomedical chromatography :… (2018) | popPK | 10 | [10.1002/bmc.4061](https://doi.org/10.1002/bmc.4061) | [28801971](https://pubmed.ncbi.nlm.nih.gov/28801971) | The study reports quantitative pharmacokinetic parameters (bioavailability, tmax) for olerciamide A, a major constituent of purslane, in rats, but specific clearance and volume values are not explicitly listed in the provided text. |
| `Chen_2016.pdf` | Chen L et al., Pharmacokinetics and Biodistribution of…, Journal of agricultural and… (2016) | popPK | 8 | [10.1021/acs.jafc.6b00470](https://doi.org/10.1021/acs.jafc.6b00470) | [27075043](https://pubmed.ncbi.nlm.nih.gov/27075043) | The study reports PK parameters for purslane's main active constituents (aurantiamide and aurantiamide acetate) in rats, but specific numeric values for clearance, volume, or half-life are not present in the provided evidence, only qualitative descriptions of Cmax timing. |
| `Bodenlenz_2012.pdf` | Bodenlenz M et al., Dermal PK/PD of a lipophilic topical dr…, European journal of pharmac… (2012) | pd | 5 | [10.1016/j.ejpb.2012.04.009](https://doi.org/10.1016/j.ejpb.2012.04.009) | [22554768](https://www.ncbi.nlm.nih.gov/pubmed/22554768) | metadata signals extractable PD data (PK/PD) |
| `Del_2023.pdf` | Del Rosso J et al., Is There a Clinically Relevant Risk of…, The Journal of clinical and… (2023) | pd | 5 |  | [37361363](https://www.ncbi.nlm.nih.gov/pubmed/37361363) | metadata signals extractable PD data (exposure-response) |
| `Demana_1997.pdf` | Demana PH et al., Evaluation of the proposed FDA pilot do…, Pharmaceutical research (1997) | pd | 5 | [10.1023/a:1012089803281](https://doi.org/10.1023/a:1012089803281) | [9098871](https://www.ncbi.nlm.nih.gov/pubmed/9098871) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Singh_1999.pdf` | Singh GJ et al., Development of in vivo bioequivalence m…, Clinical pharmacology and t… (1999) | pd | 5 | [10.1053/cp.1999.v66.a101209](https://doi.org/10.1053/cp.1999.v66.a101209) | [10546918](https://www.ncbi.nlm.nih.gov/pubmed/10546918) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Sun_2013.pdf` | Sun N et al., In vivo pharmacokinetics and in vitro a…, International journal of an… (2013) | pd | 5 | [10.1016/j.ijantimicag.2012.10.020](https://doi.org/10.1016/j.ijantimicag.2012.10.020) | [23298433](https://www.ncbi.nlm.nih.gov/pubmed/23298433) | metadata signals extractable PD data (concentration-effect) |
| `Manosroi_2020.pdf` | Manosroi J et al., In vivo anti-ageing activity of cream c…, International journal of co… (2020) | pd | 4 | [10.1111/ics.12658](https://doi.org/10.1111/ics.12658) | [32812663](https://www.ncbi.nlm.nih.gov/pubmed/32812663) | metadata signals extractable PD data (IC50) |
| `Rath_2022.pdf` | Rath S et al., Application of Emax model to assess the…, Basic & clinical pharmacolo… (2022) | pd | 4 | [10.1111/bcpt.13759](https://doi.org/10.1111/bcpt.13759) | [35639025](https://www.ncbi.nlm.nih.gov/pubmed/35639025) | metadata signals extractable PD data (Emax) |
| `Tsai_2004.pdf` | Tsai JC et al., Evaluation of in vivo bioequivalence me…, Journal of pharmaceutical s… (2004) | pd | 4 | [10.1002/jps.10536](https://doi.org/10.1002/jps.10536) | [14648650](https://www.ncbi.nlm.nih.gov/pubmed/14648650) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Zang_2016.pdf` | Zang YN et al., Use of a dose-response model to guide f…, International journal of cl… (2016) | pd | 4 | [10.5414/CP202486](https://doi.org/10.5414/CP202486) | [26709597](https://www.ncbi.nlm.nih.gov/pubmed/26709597) | metadata signals extractable PD data (Emax) |
| `Achterbergh_2016.pdf` | Achterbergh R et al., A short-term high fat diet increases ex…, Expert opinion on drug meta… (2016) | pgx | 7 | [10.1080/17425255.2016.1192126](https://doi.org/10.1080/17425255.2016.1192126) | [27216294](https://www.ncbi.nlm.nih.gov/pubmed/27216294) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Achterbergh_2022.pdf` | Achterbergh R et al., Short-Term High-Fat Diet Alters Acetami…, Therapeutic drug monitoring (2022) | pgx | 7 | [10.1097/FTD.0000000000000993](https://doi.org/10.1097/FTD.0000000000000993) | [35500453](https://www.ncbi.nlm.nih.gov/pubmed/35500453) | metadata signals extractable PGX data (CYP2E1, PK/PD-context) |
| `Nikrandt_2022.pdf` | Nikrandt G et al., Functional single-nucleotide polymorphi…, Nutrition research (New Yor… (2022) | pgx | 5 | [10.1016/j.nutres.2022.06.003](https://doi.org/10.1016/j.nutres.2022.06.003) | [35905656](https://www.ncbi.nlm.nih.gov/pubmed/35905656) | metadata signals extractable PGX data (CYP1A2) |

<sub>queue written 2026-12-15 00:34 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdollahi_2025 | irrelevant | 0 | 0 | The study is an in-silico molecular docking and dynamics simulation of phytochemicals (including those from Portulaca oleracea/purslane) for COX-2 inhibition, not a pharmacokinetic study reporting quantitative disposition parameters for the drug purslane. |
| popPK | Achterbergh_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of midazolam, omeprazole, metoprolol, S-warfarin, and caffeine, not purslane. |
| PGx | Achterbergh_2016 | not_relevant | 0 | 0 | The paper studies the effect of a high-fat diet on midazolam and omeprazole, not purslane, and does not report pharmacogenomic effects. |
| popPK | Achterbergh_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of acetaminophen, not purslane. |
| PGx | Achterbergh_2022 | not_relevant | 0 | 0 | The paper investigates the effect of diet on acetaminophen metabolism, not the effect of gene variants on purslane pharmacokinetics or pharmacodynamics. |
| popPK | Ackermann_1998 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of 5-aminolaevulinic acid (ALA) and its metabolite protoporphyrin IX, not purslane. |
| popPK | Agner_2024 | irrelevant | 0 | 0 | The paper is a review of ruxolitinib for vitiligo and does not contain pharmacokinetic data for purslane. |
| popPK | Ahmad_2024 | irrelevant | 0 | 0 | The paper describes a chitosan/silver nanoparticle wound healing formulation and does not involve the drug purslane or any pharmacokinetic parameters. |
| popPK | Al-Madhagy_2026 | irrelevant | 0 | 0 | The paper is a clinical trial on scar prevention using botulinum toxin, laser, and silicone, and contains no pharmacokinetic data for purslane. |
| PGx | Al-Subaiyel_2024 | not_relevant | 0 | 0 | The paper studies silver nanoparticles synthesized from Trigonella foenum-graecum for wound healing and does not involve purslane or any pharmacogenomic analysis. |
| popPK | Allam_2026 | irrelevant | 0 | 0 | The paper is a systematic review of clinical trials for kidney stone treatment and does not report pharmacokinetic parameters for purslane. |
| popPK | Amini_2026 | irrelevant | 0 | 0 | The study investigates pain reduction from topical NSAIDs and EMLA cream, not the pharmacokinetics of purslane. |
| popPK | Ashford_2025 | irrelevant | 0 | 0 | The study investigates cerebral blood flow responses to heavy cream ingestion and does not involve the drug purslane or any pharmacokinetic parameters. |
| popPK | Balfour_1992 | irrelevant | 0 | 0 | The paper is a review of terbinafine, a completely different drug, and contains no data for purslane. |
| popPK | Barry_1976 | irrelevant | 0 | 0 | The paper is a review of topical corticosteroid bioavailability and does not involve the drug purslane. |
| popPK | Berr_1992 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of retinyl palmitate-labeled chylomicron remnants, not the drug purslane. |
| popPK | Bertuccioli_2026 | irrelevant | 0 | 0 | The paper is a nutritional study on ice cream formulations and does not involve the drug purslane or pharmacokinetic parameters. |
| popPK | Bidawid_2000 | irrelevant | 0 | 0 | The paper studies the heat inactivation of hepatitis A virus in dairy products and does not involve the drug purslane or any pharmacokinetic parameters. |
| PGx | Bieber_2023 | not_relevant | 0 | 0 | The paper studies the role of the Itga11 gene in imiquimod-induced psoriasiform dermatitis in mice, not the pharmacokinetics or pharmacodynamics of purslane. |
| popPK | Bodenlenz_2012 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of a p-38 inhibitor (BCT194) in psoriatic patients, not purslane. |
| popPK | Bodenlenz_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of clobetasol-17-propionate (CP-17), not purslane. |
| PGx | Byrne_2017 | not_relevant | 0 | 0 | The paper studies the polymorphism of fusidic acid, not purslane, and does not involve pharmacogenomics. |
| popPK | Calvo_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of berberine, not purslane. |
| popPK | Chen_2016 | relevant | 8 | 2 | The study reports PK parameters for purslane's main active constituents (aurantiamide and aurantiamide acetate) in rats, but specific numeric values for clearance, volume, or half-life are not present in the provided evidence, only qualitative descriptions of Cmax timing. |
| popPK | Chen_2017 | irrelevant | 0 | 0 | The paper is a pharmacodynamic and chemical characterization study of a traditional Chinese herbal formula (RYNXC) in rats, containing no pharmacokinetic parameters for purslane. |
| popPK | Cheng_2012 | relevant | 10 | 0 | The study reports pharmacokinetic parameters for purslane components in rats, but the specific numeric values are not present in the provided evidence. |
| PGx | Chibwesha_2025 | not_relevant | 0 | 0 | The paper describes a clinical trial for cervical precancer treatment using 5-fluorouracil and does not involve purslane or pharmacogenomic analysis. |
| PGx | Chibwesha_2026 | not_relevant | 0 | 0 | The paper reports clinical trial outcomes for 5-fluorouracil in cervical precancer and does not involve purslane or pharmacogenomic analysis. |
| PGx | Chibwesha_2026_2 | not_relevant | 0 | 0 | The paper is a clinical trial protocol for cervical cancer treatment and does not involve purslane or pharmacogenomics. |
| popPK | Cohen_1988 | irrelevant | 0 | 0 | The study investigates serum triglyceride responses to fatty meals in humans and does not involve the drug purslane or its pharmacokinetics. |
| PGx | Cohen_2026 | not_relevant | 0 | 0 | The paper is a case report on the treatment of basal cell carcinoma with imiquimod and does not involve purslane or any pharmacogenomic analysis. |
| popPK | Cuzin_2016 | irrelevant | 0 | 0 | The paper discusses alprostadil cream for erectile dysfunction and does not contain any pharmacokinetic data for purslane. |
| PGx | Dede_2007 | not_relevant | 0 | 0 | The paper investigates the effect of HPV genotype on the clinical outcome of imiquimod therapy, not the effect of a human gene variant on the pharmacokinetics or pharmacodynamics of purslane. |
| popPK | Del_2023 | irrelevant | 0 | 0 | The paper discusses clascoterone, not purslane, and focuses on safety (hyperkalemia) rather than PK parameters for the target drug. |
| popPK | Demana_1997 | irrelevant | 0 | 0 | The study evaluates bioequivalence methodology for topical corticosteroids (betamethasone 17-valerate) and does not involve the drug purslane. |
| popPK | Dorr_1985 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of vinca alkaloids (vinblastine, vindesine, vincristine) in mice, not purslane. |
| popPK | Eslaminejad_2022 | irrelevant | 0 | 0 | The study evaluates clotrimazole delivery using bacterial ghosts and does not involve the drug purslane or any pharmacokinetic parameters. |
| popPK | García_1992 | irrelevant | 0 | 0 | The paper studies flutrimazole, not purslane, and reports antifungal activity rather than pharmacokinetic parameters. |
| popPK | Geetha_2015 | irrelevant | 0 | 0 | The study focuses on sesamol, not purslane, and does not report pharmacokinetic parameters for the target drug. |
| popPK | Geisse_2002 | irrelevant | 0 | 0 | The paper studies imiquimod, not purslane, and reports clinical efficacy rather than pharmacokinetic parameters. |
| popPK | Gijsbers_2016 | irrelevant | 0 | 0 | The paper is a meta-analysis of observational studies on dairy consumption and diabetes risk, containing no pharmacokinetic data for purslane. |
| popPK | Goodman_1992 | irrelevant | 0 | 0 | The paper is an epidemiological study on lung cancer risk factors and contains no pharmacokinetic data for purslane. |
| PGx | Goorney_2004 | not_relevant | 0 | 0 | The paper reports a clinical case of treating Bowenoid papulosis with imiquimod and does not discuss purslane or any pharmacogenomic effects on PK/PD parameters. |
| popPK | Gossai_2009 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of chocolate flavanols (catechin and epicatechin) in rats, not the drug purslane. |
| popPK | Greene_2017 | irrelevant | 0 | 0 | The paper is a review of methyl salicylate toxicity, not a pharmacokinetic study of purslane. |
| popPK | Griffiths_1993 | irrelevant | 0 | 0 | The paper describes an in vivo model for topical retinoic acid in human skin and does not involve the drug purslane or any pharmacokinetic parameters. |
| popPK | Gutierrez_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of enrofloxacin in dogs, not purslane. |
| popPK | Hafeez_2017 | irrelevant | 0 | 0 | The paper studies the formulation and in vitro release of dacarbazine nanoparticles, not the pharmacokinetics of purslane. |
| popPK | Hakk_2016 | irrelevant | 0 | 0 | The study focuses on the distribution of seven specific animal drugs (penicillin G, sulfadimethoxine, etc.) in milk fractions and does not involve purslane. |
| popPK | Holmbäck_2022 | irrelevant | 0 | 0 | The study focuses on sodium fusidate, not purslane, and involves in vitro/ex vivo permeability rather than systemic PK parameters. |
| popPK | Hu_2014 | irrelevant | 0 | 0 | The paper is a meta-analysis on the association between dairy foods and stroke risk, containing no pharmacokinetic data for purslane. |
| popPK | Hu_2020 | irrelevant | 0 | 0 | The paper is a case report on dermatological adverse effects of topical tretinoin and contains no pharmacokinetic data for purslane. |
| popPK | Iranshahy_2017 | irrelevant | 0 | 0 | The paper is a review of traditional uses, phytochemistry, and pharmacology of Portulaca oleracea (purslane) and does not report original quantitative pharmacokinetic parameters (CL, V, ka, etc.) for the plant or its constituents. |
| popPK | Isakov_2026 | irrelevant | 0 | 0 | The study investigates the glycemic response to brazzein-sweetened ice cream in humans and does not involve the drug purslane or any pharmacokinetic parameters. |
| popPK | Jafari_2023 | irrelevant | 0 | 0 | The paper is a systematic review and meta-analysis of clinical trials assessing the effects of purslane on glycemic and oxidative stress markers, not a pharmacokinetic study reporting disposition parameters. |
| PGx | Jasso-Olivares_2025 | not_relevant | 0 | 0 | The paper reports clinical outcomes of roflumilast for nail psoriasis and does not mention purslane or any pharmacogenomic analysis. |
| popPK | Jett_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of tapinarof, not purslane. |
| popPK | Kaur_2019 | irrelevant | 0 | 0 | The paper describes a topical formulation containing selenium and probiotics, not the drug purslane, and reports no pharmacokinetic parameters. |
| popPK | Kecskés_1992 | irrelevant | 0 | 0 | The study evaluates the topical efficacy of methylprednisolone aceponate, not the pharmacokinetics of purslane. |
| popPK | Kecskés_1993 | irrelevant | 0 | 0 | The paper investigates the topical anti-inflammatory activity of methylprednisolone aceponate, not the pharmacokinetics of purslane. |
| popPK | Khattak_2011 | irrelevant | 0 | 0 | The paper analyzes the nutrient composition and antioxidant activity of purslane leaves, containing no pharmacokinetic data. |
| popPK | Kim_2026 | irrelevant | 0 | 0 | The study investigates tooth discoloration from coffee and is unrelated to the pharmacokinetics of purslane. |
| popPK | Kocsis_2023 | irrelevant | 0 | 0 | The paper studies the transdermal delivery of alpha-aminophosphonates, not the drug purslane. |
| PGx | Kumar_2014 | not_relevant | 0 | 0 | The paper is a clinical trial comparing treatments for anogenital warts and does not involve purslane or pharmacogenomic analysis. |
| popPK | Kushla_1990 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of lidocaine, not the pharmacokinetics of purslane. |
| PGx | Kyriacou_2019 | not_relevant | 0 | 0 | The paper studies the effect of light spectra on the phytochemical composition of purslane microgreens, not the pharmacokinetics or pharmacodynamics of purslane as a drug in humans. |
| popPK | Lamas_2024 | irrelevant | 0 | 0 | The paper describes the development of a cosmetic cream using Arbutus unedo (strawberry tree) and beeswax, focusing on phytochemical analysis and in vitro antioxidant activity, with no pharmacokinetic data for purslane. |
| popPK | Lamie_2022 | irrelevant | 0 | 0 | The paper studies itraconazole and ascorbyl palmitate nanovectors for skin cancer, not the pharmacokinetics of purslane. |
| popPK | Lammers_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of midazolam, not purslane. |
| PGx | Lammers_2018 | not_relevant | 0 | 0 | The paper investigates the effect of nutritional status (fasting/diet) on midazolam pharmacokinetics, not the effect of a gene variant/genotype on purslane. |
| popPK | Li_2023 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of lidocaine/prilocaine, not purslane. |
| PGx | Li_2025 | not_relevant | 0 | 0 | The study analyzes the pharmacokinetic profile of purslane in rats but does not investigate the effect of any gene variant or genotype on these parameters. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The study focuses on the isolation and in-vitro bioactivity (antioxidant/cytoprotective) of purslane compounds, not on pharmacokinetic parameters. |
| popPK | Li_2026_2 | irrelevant | 0 | 0 | The paper is a review on polysaccharide hydrogels for colorectal cancer and does not contain pharmacokinetic data for purslane. |
| popPK | Liang_2017 | irrelevant | 0 | 0 | The study focuses on methyl salicylate, not purslane. |
| popPK | Lipipun_2011 | irrelevant | 0 | 0 | The study investigates the antiviral efficacy of oxyresveratrol in mice, not the pharmacokinetics of purslane. |
| PGx | Lorincz_2018 | not_relevant | 0 | 0 | The paper discusses Wilson disease and copper metabolism disorders, not the pharmacokinetics or pharmacodynamics of purslane. |
| popPK | Luger_2001 | irrelevant | 0 | 0 | The paper studies SDZ ASM 981 (a macrolactam derivative) for atopic dermatitis, not purslane, and contains no pharmacokinetic data. |
| popPK | Lundov_2011 | irrelevant | 0 | 0 | The paper investigates methylisothiazolinone contact allergy and dose-response relationships, not the pharmacokinetics of purslane. |
| popPK | Magnano_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of sildenafil, not purslane. |
| popPK | Maleki_2024 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of brepocitinib, not purslane. |
| popPK | Manosroi_2020 | irrelevant | 0 | 0 | The paper studies the anti-ageing activity of a cream containing purple glutinous rice extract, not the pharmacokinetics of purslane. |
| popPK | Mary_2022 | irrelevant | 0 | 0 | The paper is a clinical trial regarding menopause and pain syndrome, containing no pharmacokinetic data for purslane. |
| popPK | Mazzetti_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of clascoterone, not purslane. |
| PGx | Mehta_2011 | not_relevant | 0 | 0 | The paper evaluates the efficacy of tazarotene for psoriasis and does not involve purslane or any pharmacogenomic analysis. |
| popPK | Meinke_2012 | irrelevant | 0 | 0 | The study investigates the photoprotective and anti-inflammatory effects of hyperforin (from St. John's Wort), not the pharmacokinetics of purslane. |
| popPK | Meng_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of a specific alkaloid (oleracone) isolated from the plant, not the pharmacokinetics of the drug "purslane" itself. |
| PGx | Micali_2008 | not_relevant | 0 | 0 | The paper reports on the clinical efficacy of imiquimod for lentigo maligna and does not involve purslane or any pharmacogenomic analysis. |
| popPK | Moreno_2026 | irrelevant | 0 | 0 | The paper is a clinical trial evaluating the efficacy of topical betulinic acid for equine tumors and does not report any pharmacokinetic parameters for purslane. |
| popPK | Murillo_2019 | irrelevant | 0 | 0 | The paper describes the antileishmanial activity and cytotoxicity of ent-beyerene diterpenoids, not the pharmacokinetics of purslane. |
| popPK | Muñoz_2019 | irrelevant | 0 | 0 | The paper studies the therapeutic efficacy of a topical pentamidine formulation for leishmaniasis in mice and does not report pharmacokinetic parameters for purslane. |
| popPK | Naeem_2024 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of sunitinib, not purslane. |
| PGx | Naeem_2024 | not_relevant | 0 | 0 | The paper studies sunitinib, not purslane. |
| popPK | Naganarasimha_2025 | irrelevant | 0 | 0 | The paper studies coconut milk-derived peptides for anti-diabetic effects and does not involve the drug purslane or its pharmacokinetics. |
| popPK | Nicolas_2023 | irrelevant | 0 | 0 | The paper discusses roflumilast, not purslane, and provides no pharmacokinetic data for the target drug. |
| PGx | Nikrandt_2022 | not_relevant | 0 | 0 | The paper studies the effect of CYP1A2 genotype on coffee intake, not the pharmacokinetics or pharmacodynamics of purslane. |
| popPK | OConnor_2022 | irrelevant | 0 | 0 | The paper is a clinical trial on executive function in preadolescents and does not involve the drug purslane or any pharmacokinetic analysis. |
| popPK | Ozdin_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of acyclovir, not purslane. |
| PGx | Ozolins_2010 | not_relevant | 0 | 0 | The paper is a clinical trial protocol for basal cell carcinoma treatment and does not involve purslane or report pharmacogenomic effects on PK/PD parameters. |
| popPK | Paddison_2012 | irrelevant | 0 | 0 | The paper is a health services research study on case-mix adjustment in primary care patient surveys and contains no pharmacokinetic data for purslane. |
| popPK | Peng_2017 | irrelevant | 0 | 0 | The paper studies the melanogenesis-inhibiting properties of 10-hydroxy-2-decenoic acid (10-HDA) from royal jelly, not the pharmacokinetics of purslane. |
| popPK | Pershing_1992 | irrelevant | 0 | 0 | The study investigates the bioavailability of betamethasone dipropionate, not purslane. |
| popPK | Pershing_1994 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of topical ketoconazole and miconazole, not purslane. |
| popPK | Phillips_2004 | irrelevant | 0 | 0 | The paper is a nutritional epidemiology study on snack food intake and weight in adolescents, containing no pharmacokinetic data for purslane. |
| popPK | Polonini_2019 | irrelevant | 0 | 0 | The study investigates the topical permeation of monomethylsilanetriol (MMST), not the pharmacokinetics of purslane. |
| popPK | Punwani_2012 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and efficacy of INCB018424 (a JAK inhibitor), not purslane. |
| popPK | Punwani_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of INCB018424 (a JAK inhibitor), not purslane. |
| popPK | Queille-Roussel_2016 | irrelevant | 0 | 0 | The paper is a pharmacodynamic vasoconstriction study of calcipotriol/betamethasone for psoriasis and does not involve the drug purslane or report any pharmacokinetic parameters. |
| popPK | Ramirez_2019 | irrelevant | 0 | 0 | The study investigates GSK2646264, not purslane, and focuses on ex vivo histamine release rather than population pharmacokinetics of purslane. |
| popPK | Rath_2020 | irrelevant | 0 | 0 | The study investigates the bioequivalence of topical metronidazole, not purslane. |
| popPK | Rath_2022 | irrelevant | 0 | 0 | The study evaluates the potency of topical corticosteroids (clobetasol propionate and mometasone furoate) using an Emax model, and does not involve the drug purslane or its pharmacokinetics. |
| popPK | Rav_2026 | irrelevant | 0 | 0 | The paper studies topical amitriptyline, ketamine, and lidocaine for pain, not the pharmacokinetics of purslane. |
| popPK | Roberts_2004 | irrelevant | 0 | 0 | The paper discusses a general compartmental model for skin reservoirs of topically applied solutes (specifically steroids) and does not mention purslane or provide any pharmacokinetic parameters for it. |
| popPK | Robledo_2015 | irrelevant | 0 | 0 | The paper studies the antileishmanial activity of a flavanone from Picramnia gracilis, not the pharmacokinetics of purslane. |
| popPK | Sakuramoto_2018 | irrelevant | 0 | 0 | The paper evaluates the physical properties (viscosity, adhesiveness, elution) of a dental paste formulation and does not contain any pharmacokinetic data for purslane. |
| popPK | Samuel_2005 | irrelevant | 0 | 0 | The paper is a review of interventions for photodamaged skin and does not contain any pharmacokinetic data for purslane. |
| popPK | Sangthong_2022 | irrelevant | 0 | 0 | The paper investigates the cosmetic properties and biological activities of Volvariella volvacea polysaccharides, not the pharmacokinetics of purslane. |
| popPK | Semnani-Azad_2020 | irrelevant | 0 | 0 | The paper is a meta-analysis of epidemiological studies on fructose sources and metabolic syndrome, containing no pharmacokinetic data for purslane. |
| popPK | Shin_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of parabens (methyl-, ethyl-, and propylparaben), not purslane. |
| popPK | Shumack_2002 | irrelevant | 0 | 0 | The paper studies the efficacy of imiquimod for basal cell carcinoma and does not involve purslane or report pharmacokinetic parameters. |
| popPK | Signal_2018 | irrelevant | 0 | 0 | The paper is a systematic review on dairy consumption and testicular cancer risk, containing no pharmacokinetic data for purslane. |
| popPK | Singh_1999 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamic modeling of dermatologic corticosteroids and does not involve the drug purslane. |
| popPK | Sitthichai_2022 | irrelevant | 0 | 0 | The paper studies Kaempferia parviflora (black ginger) for anti-acne efficacy and contains no pharmacokinetic data for purslane. |
| popPK | Snow_1980 | irrelevant | 0 | 0 | The paper describes the enzymology of bovine milk fat globule membrane 5'-nucleotidase and is unrelated to the pharmacokinetics of purslane. |
| PGx | Spenny_2007 | not_relevant | 0 | 0 | The paper reports clinical outcomes of imiquimod treatment for lentigo maligna and does not mention purslane or any pharmacogenomic effects on PK/PD parameters. |
| popPK | Su_2023 | irrelevant | 2 | 0 | The study focuses on specific isolated alkaloids from purslane rather than the drug purslane itself, and no quantitative PK parameter values (CL, V, etc.) are provided in the evidence. |
| popPK | Sun_2013 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of iodiconazole, not purslane. |
| popPK | Szederkényi_2024 | irrelevant | 0 | 0 | The study investigates the transdermal pharmacokinetics of caffeine, dexamethasone, indomethacin, piroxicam, and diclofenac in mouse and rat skin, with no mention of purslane. |
| popPK | Talwar_2008 | irrelevant | 0 | 0 | The paper describes a polyherbal microbicide (Basant) and its antimicrobial/antiviral activity, containing no pharmacokinetic data for purslane. |
| popPK | Tanumihardjo_1990 | irrelevant | 0 | 0 | The study investigates vitamin A status using a dehydroretinol probe and does not involve the drug purslane. |
| popPK | Te_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of oestriol (E3), not purslane. |
| PGx | Tegeder_2002 | not_relevant | 0 | 0 | The paper reports pharmacokinetics of 8-methoxypsoralen in healthy subjects but does not investigate gene variants or pharmacogenomic effects. |
| popPK | Thompson_1993 | irrelevant | 0 | 0 | The paper is a clinical trial on the efficacy of sunscreen in preventing solar keratoses and contains no pharmacokinetic data for purslane. |
| popPK | Tsai_2004 | irrelevant | 0 | 0 | The study evaluates the pharmacodynamics of clobetasol 17-propionate, not the pharmacokinetics of purslane. |
| popPK | Tung_2021 | irrelevant | 0 | 0 | The paper is a cross-sectional epidemiological study on risk factors for vitamin D insufficiency in infants and does not involve the drug purslane or pharmacokinetic modeling. |
| PGx | Vale_2003 | not_relevant | 0 | 0 | The paper discusses pharmacogenomic effects of various anesthetics and drugs in different ethnic groups, but does not mention purslane. |
| popPK | Wang_2010 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Liangfu cream ingredients (paeonol, dictamnine, etc.) in rat skin, not purslane. |
| popPK | Wang_2016 | irrelevant | 0 | 0 | The paper is a meta-analysis of epidemiological studies on dairy consumption and non-Hodgkin lymphoma risk, containing no pharmacokinetic data for purslane. |
| popPK | Wang_2021 | irrelevant | 0 | 0 | The study investigates the antioxidant properties of purslane extract in rabbit meat patties, not the pharmacokinetics of the drug. |
| popPK | Worm_2022 | irrelevant | 0 | 0 | The provided text consists of abstracts regarding psoriasis, benzalkonium chloride allergy, androgenetic alopecia, and atopic eczema, with no mention of purslane or pharmacokinetic parameters. |
| popPK | Wu_2016 | irrelevant | 0 | 0 | The study investigates the neurotoxic effects of hydroquinone, isotretinoin, and tacrolimus in mice, and does not involve the drug purslane or any pharmacokinetic parameters. |
| popPK | Xiu_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of soyalkaloid A, a compound isolated from Portulaca oleracea, rather than the drug purslane itself. |
| popPK | Yang_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of oleracone C, a compound isolated from Portulaca oleracea, not the drug purslane itself. |
| PGx | Yarandi_2014 | not_relevant | 0 | 0 | The paper discusses copper deficiency and MTHFR polymorphism, not the pharmacokinetics or pharmacodynamics of purslane. |
| popPK | Yazdanparast_2006 | irrelevant | 0 | 0 | The paper studies the effect of thyroid hormone analogues on skin atrophy in mice and does not involve the drug purslane or any pharmacokinetic parameters. |
| popPK | Ye_2025 | irrelevant | 0 | 0 | The paper is a systems genetics study prioritizing Traditional Chinese Medicine ingredients for Alzheimer's disease and does not report pharmacokinetic parameters for purslane. |
| popPK | Ying_2018 | relevant | 10 | 2 | The study reports quantitative pharmacokinetic parameters (bioavailability, tmax) for olerciamide A, a major constituent of purslane, in rats, but specific clearance and volume values are not explicitly listed in the provided text. |
| popPK | Ying_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Oleracrylimide E, a specific alkaloid metabolite/constituent, rather than the drug 'purslane' itself, and no quantitative PK parameters for the parent drug are reported. |
| popPK | Zang_2016 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics (dose-response) of benvitimod, not the pharmacokinetics of purslane. |
| popPK | Zhang_2025 | irrelevant | 0 | 0 | The paper studies purslane as a target plant for herbicidal activity, not as a subject for pharmacokinetic analysis. |
| popPK | Zhao_2022 | irrelevant | 0 | 0 | The study is a cross-sectional epidemiological analysis of dairy intake and chronic diseases, containing no pharmacokinetic data for purslane. |
| popPK | unknown_1983 | irrelevant | 0 | 0 | The paper is a carcinogenicity study of allyl isovalerate in rats and mice, not a pharmacokinetic study of purslane. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpurslane%5D&amp;body=Drug%3A%20purslane%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_purslane%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
