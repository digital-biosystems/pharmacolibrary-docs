<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Pancrelipase amylase&quot;}]"></div>

# Pancrelipase amylase

- **generic name:** Pancrelipase amylase
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11065](https://go.drugbank.com/drugs/DB11065) · **PubChem:** none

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
| 2026-12-14 10:29 | 50:00 | 0/0/0 | 0/0/0 | 0/0/0 | 2,037,189/34,973 | einfracz / qwen3.8-27b | 66 | 39/27 | 66/0 | 0 |

## Coverage

- **PubMed hits:** 2740 matched, 215 returned
- **screened:** 56  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_25 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Azzopardi_2015.pdf` | Azzopardi EA et al., Development and validation of an in vit…, Antimicrobial agents and ch… (2015) | pd | 5 | [10.1128/AAC.03708-14](https://doi.org/10.1128/AAC.03708-14) | [25512401](https://www.ncbi.nlm.nih.gov/pubmed/25512401) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Baur_1998.pdf` | Baur X et al., Exposure-response relationships of occu…, Clinical and experimental a… (1998) | pd | 5 | [10.1046/j.1365-2222.1998.00276.x](https://doi.org/10.1046/j.1365-2222.1998.00276.x) | [9645589](https://www.ncbi.nlm.nih.gov/pubmed/9645589) | metadata signals extractable PD data (Exposure-response) |
| `Beach_1988.pdf` | Beach JE et al., Reversal of inhibition of prolactin sec…, The Journal of pharmacology… (1988) | pd | 4 |  | [3404446](https://www.ncbi.nlm.nih.gov/pubmed/3404446) | metadata signals extractable PD data (IC50) |
| `Cedro_2024.pdf` | Cedro PÉP et al., β(1,3) β(1,6) glucogalactan from Rhizop…, Anais da Academia Brasileir… (2024) | pd | 4 | [10.1590/0001-3765202420230073](https://doi.org/10.1590/0001-3765202420230073) | [38896737](https://www.ncbi.nlm.nih.gov/pubmed/38896737) | metadata signals extractable PD data (EC50) |
| `Ceylan_2016.pdf` | Ceylan R et al., GC-MS analysis and in vitro antioxidant…, Journal of enzyme inhibitio… (2016) | pd | 4 | [10.3109/14756366.2015.1077822](https://doi.org/10.3109/14756366.2015.1077822) | [26327330](https://www.ncbi.nlm.nih.gov/pubmed/26327330) | metadata signals extractable PD data (IC50) |
| `Chen_2023.pdf` | Chen J et al., Five New Phenolic Glycosides from Vibur…, Chemistry & biodiversity (2023) | pd | 4 | [10.1002/cbdv.202300246](https://doi.org/10.1002/cbdv.202300246) | [36896855](https://www.ncbi.nlm.nih.gov/pubmed/36896855) | metadata signals extractable PD data (IC50) |
| `Dat_2016.pdf` | Dat NT et al., New flavonoid and pentacyclic triterpen…, Natural product research (2016) | pd | 4 | [10.1080/14786419.2015.1057730](https://doi.org/10.1080/14786419.2015.1057730) | [26181100](https://www.ncbi.nlm.nih.gov/pubmed/26181100) | metadata signals extractable PD data (IC50) |
| `Dos_2025.pdf` | Dos Anjos RTKB et al., Commercial propolis extracts from Apis…, Natural product research (2025) | pd | 4 | [10.1080/14786419.2024.2385033](https://doi.org/10.1080/14786419.2024.2385033) | [39105418](https://www.ncbi.nlm.nih.gov/pubmed/39105418) | metadata signals extractable PD data (EC50) |
| `Kaeswurm_2019.pdf` | Kaeswurm JAH et al., Interaction of Structurally Diverse Phe…, Journal of agricultural and… (2019) | pd | 4 | [10.1021/acs.jafc.9b04798](https://doi.org/10.1021/acs.jafc.9b04798) | [31496243](https://www.ncbi.nlm.nih.gov/pubmed/31496243) | metadata signals extractable PD data (IC50) |
| `Kargin_2025.pdf` | Kargin Solmaz FO et al., Targeted Phenolic Profiling, Antioxidan…, Journal of food science (2025) | pd | 4 | [10.1111/1750-3841.70368](https://doi.org/10.1111/1750-3841.70368) | [40765313](https://www.ncbi.nlm.nih.gov/pubmed/40765313) | metadata signals extractable PD data (IC50) |
| `Kokila_2023.pdf` | Kokila NR et al., α-Amylase inhibitory potential of Thunb…, Journal of biomolecular str… (2023) | pd | 4 | [10.1080/07391102.2023.2190408](https://doi.org/10.1080/07391102.2023.2190408) | [36927385](https://www.ncbi.nlm.nih.gov/pubmed/36927385) | metadata signals extractable PD data (IC50) |
| `Liu_2017.pdf` | Liu S et al., Effect of steeping temperature on antio…, Food chemistry (2017) | pd | 4 | [10.1016/j.foodchem.2017.04.151](https://doi.org/10.1016/j.foodchem.2017.04.151) | [28551221](https://www.ncbi.nlm.nih.gov/pubmed/28551221) | metadata signals extractable PD data (EC50) |
| `Liu_2025.pdf` | Liu Y et al., Identification of Selected Flavonoids E…, International journal of me… (2025) | pd | 4 | [10.1615/IntJMedMushrooms.2025058111](https://doi.org/10.1615/IntJMedMushrooms.2025058111) | [40100232](https://www.ncbi.nlm.nih.gov/pubmed/40100232) | metadata signals extractable PD data (EC50) |
| `Luna-Vital_2019.pdf` | Luna-Vital DA et al., Activating Effects of Phenolics from Ap…, Journal of agricultural and… (2019) | pd | 4 | [10.1021/acs.jafc.8b06642](https://doi.org/10.1021/acs.jafc.8b06642) | [30785272](https://www.ncbi.nlm.nih.gov/pubmed/30785272) | metadata signals extractable PD data (IC50) |
| `Matowane_2022.pdf` | Matowane GR et al., Complexation potentiated promising anti…, Diabetic medicine : a journ… (2022) | pd | 4 | [10.1111/dme.14905](https://doi.org/10.1111/dme.14905) | [35748705](https://www.ncbi.nlm.nih.gov/pubmed/35748705) | metadata signals extractable PD data (IC50) |
| `Miao_2014.pdf` | Miao M et al., Phytonutrients for controlling starch d…, Food chemistry (2014) | pd | 4 | [10.1016/j.foodchem.2013.08.056](https://doi.org/10.1016/j.foodchem.2013.08.056) | [24128469](https://www.ncbi.nlm.nih.gov/pubmed/24128469) | metadata signals extractable PD data (IC50) |
| `Ngo_2025.pdf` | Ngo TN et al., Heptaellipside A, a rare new 2,28-bides…, Natural product research (2025) | pd | 4 | [10.1080/14786419.2024.2375311](https://doi.org/10.1080/14786419.2024.2375311) | [38962963](https://www.ncbi.nlm.nih.gov/pubmed/38962963) | metadata signals extractable PD data (IC50) |
| `Oboh_2014.pdf` | Oboh G et al., Inhibitory effect of polyphenolic-rich…, Asian Pacific journal of tr… (2014) | pd | 4 | [10.12980/APJTB.4.2014C75](https://doi.org/10.12980/APJTB.4.2014C75) | [25183118](https://www.ncbi.nlm.nih.gov/pubmed/25183118) | metadata signals extractable PD data (EC50) |
| `Ogasawara_2020.pdf` | Ogasawara M et al., Identification of guanine, guanosine, a…, Enzyme and microbial techno… (2020) | pd | 4 | [10.1016/j.enzmictec.2020.109693](https://doi.org/10.1016/j.enzmictec.2020.109693) | [33220872](https://www.ncbi.nlm.nih.gov/pubmed/33220872) | metadata signals extractable PD data (IC50) |
| `Pandey_2007.pdf` | Pandey S et al., Impact of cadmium and lead on Catharant…, Journal of environmental bi… (2007) | pd | 4 |  | [18380091](https://www.ncbi.nlm.nih.gov/pubmed/18380091) | metadata signals extractable PD data (EC50) |
| `Piras_2022.pdf` | Piras A et al., Supercritical extraction of volatile an…, Natural product research (2022) | pd | 4 | [10.1080/14786419.2020.1810031](https://doi.org/10.1080/14786419.2020.1810031) | [32820642](https://www.ncbi.nlm.nih.gov/pubmed/32820642) | metadata signals extractable PD data (EC50) |
| `Shibaoka_1975.pdf` | Shibaoka T et al., Substrate concentration dependence of t…, Journal of biochemistry (1975) | pd | 4 | [10.1093/oxfordjournals.jbchem.a130821](https://doi.org/10.1093/oxfordjournals.jbchem.a130821) | [808539](https://www.ncbi.nlm.nih.gov/pubmed/808539) | metadata signals extractable PD data (sigmoid) |
| `Teerapongpisan_2022.pdf` | Teerapongpisan P et al., α-Glucosidase inhibitory and α-amylase…, Natural product research (2022) | pd | 4 | [10.1080/14786419.2022.2041010](https://doi.org/10.1080/14786419.2022.2041010) | [35176917](https://www.ncbi.nlm.nih.gov/pubmed/35176917) | metadata signals extractable PD data (IC50) |
| `Vashishth_2022.pdf` | Vashishth R et al., Influence of processing on bioactive co…, Journal of food science and… (2022) | pd | 4 | [10.1007/s13197-022-05487-0](https://doi.org/10.1007/s13197-022-05487-0) | [35872724](https://www.ncbi.nlm.nih.gov/pubmed/35872724) | metadata signals extractable PD data (EC50) |
| `Zhang_2023.pdf` | Zhang L et al., Physicochemical characterizations, α-am…, International journal of bi… (2023) | pd | 4 | [10.1016/j.ijbiomac.2023.126047](https://doi.org/10.1016/j.ijbiomac.2023.126047) | [37517764](https://www.ncbi.nlm.nih.gov/pubmed/37517764) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-14 10:25 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abbas_2026 | irrelevant | 0 | 0 | The paper describes the synthesis and characterization of iron oxide nanoparticles, not the pharmacokinetics of pancrelipase_amylase. |
| PGx | Abramtsova_2021 | not_relevant | 0 | 0 | The paper studies the effect of mineral water on metabolic syndrome in rats and does not involve the drug pancrelipase_amylase or any pharmacogenomic analysis. |
| popPK | Adefegha_2015 | irrelevant | 0 | 0 | The paper is an in-vitro study on the enzyme inhibitory and antioxidant properties of Soursop fruit extracts, not a pharmacokinetic study of pancrelipase_amylase. |
| popPK | Adefegha_2017 | irrelevant | 0 | 0 | The paper investigates the antioxidant and enzyme inhibitory properties of plant essential oils, not the pharmacokinetics of pancrelipase_amylase. |
| popPK | Aksornchu_2020 | irrelevant | 0 | 0 | The paper is an in-vitro study on the inhibitory effects of a plant extract on enzymes and does not report pharmacokinetic parameters for pancrelipase_amylase. |
| popPK | Al-Ghorbani_2023 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on novel heterocyclic compounds as inhibitors of alpha-amylase and alpha-glycosidase, not a pharmacokinetic study of the drug pancrelipase_amylase. |
| popPK | Alaoui_2024 | irrelevant | 0 | 0 | The paper studies the phytochemical and biological properties of argan fruit extracts, not the pharmacokinetics of pancrelipase_amylase. |
| PGx | Ali_2025 | not_relevant | 0 | 0 | The paper investigates L-arginine nanoparticles for diabetes and does not mention pancrelipase_amylase or any pharmacogenomic effects on its PK/PD parameters. |
| PGx | Alrushaid_2016 | not_relevant | 0 | 0 | The paper studies the pharmacological activity of liquiritigenin, not the pharmacokinetics or pharmacodynamics of pancrelipase_amylase, and does not report any pharmacogenomic effects. |
| PGx | Amoah_2026 | not_relevant | 0 | 0 | The paper studies nitrogen effects on carbon metabolism in maize plants, not human pharmacogenomics or pancrelipase_amylase pharmacokinetics. |
| popPK | Andres_2024 | irrelevant | 0 | 0 | The paper is a neuroimaging study on fear extinction and L-DOPA, with no pharmacokinetic data for pancrelipase_amylase. |
| popPK | Araújo_2017 | irrelevant | 0 | 0 | The paper investigates the chemical composition and antioxidant/enzyme inhibitory properties of bee pollen extracts, not the pharmacokinetics of pancrelipase_amylase. |
| popPK | Assaggaf_2022 | irrelevant | 0 | 0 | The paper investigates the chemical composition and in vitro biological activities (antibacterial, antioxidant, enzyme inhibition) of Salvia officinalis essential oils, not the pharmacokinetics of pancrelipase_amylase. |
| popPK | Asseri_2026 | irrelevant | 0 | 0 | The paper studies the bacterial pigment indigoidine and its inhibition of digestive enzymes, not the pharmacokinetics of pancrelipase_amylase. |
| popPK | Ayoup_2024 | irrelevant | 0 | 0 | The paper describes in vitro synthesis and biological evaluation of sulfonamide derivatives as antidiabetic agents, with no pharmacokinetic data for pancrelipase_amylase. |
| popPK | Azhagesan_2024 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of polystyrene nanoplastics' effect on salivary alpha-amylase structure and activity, not a pharmacokinetic study of the drug pancrelipase. |
| popPK | Azzopardi_2015 | irrelevant | 0 | 0 | The study focuses on the in vitro pharmacokinetics of colistin (an antibiotic) released from a polymer conjugate, not the pharmacokinetics of pancrelipase_amylase. |
| popPK | Banu_2026 | irrelevant | 0 | 0 | The paper is a computational study on HMG-CoA reductase inhibitors (phytochemicals and atorvastatin) and does not involve pancrelipase_amylase or its pharmacokinetics. |
| popPK | Baum_1992 | irrelevant | 0 | 0 | The study investigates the role of cholecystokinin and loxiglumide on insulin levels, with pancreatin (pancrelipase) used only as a co-administered nutrient component to test digestive effects, not as the subject of pharmacokinetic analysis. |
| popPK | Baur_1998 | irrelevant | 0 | 0 | The paper discusses occupational exposure-response relationships for allergens (including fungal alpha-amylase) and does not report pharmacokinetic parameters for the drug pancrelipase_amylase. |
| popPK | Bencker_2026 | irrelevant | 0 | 0 | The paper is a study protocol regarding psychobiological stress and premenstrual symptoms, measuring salivary alpha-amylase as a biomarker, not the pharmacokinetics of the drug pancrelipase_amylase. |
| PGx | Bendjaballah_2026 | not_relevant | 0 | 0 | The paper is a review on industrial biocatalysts from Geobacillus and does not discuss pharmacogenomics or pancrelipase_amylase. |
| popPK | Benkhaira_2025 | irrelevant | 0 | 0 | The paper studies the pharmacokinetic properties of Ruta montana essential oil compounds, not the drug pancrelipase_amylase. |
| popPK | Bhowmik_2026 | irrelevant | 0 | 0 | The paper studies the phytochemicals and toxicity of plant extracts (Azadirachta indica and Coccinia grandis) in zebrafish, not the pharmacokinetics of pancrelipase_amylase. |
| popPK | Blanch_2010 | irrelevant | 0 | 0 | The study investigates the effects of acarbose (an alpha-amylase inhibitor) on ruminal fermentation in cows, not the pharmacokinetics of pancrelipase_amylase. |
| popPK | Boaduo_2014 | irrelevant | 0 | 0 | The paper is an in-vitro study on plant extracts for diabetes management and does not report pharmacokinetic parameters for pancrelipase_amylase. |
| popPK | Brisman_2004 | irrelevant | 0 | 0 | The paper is an epidemiological study on respiratory health outcomes in bakers exposed to alpha-amylase, not a pharmacokinetic study of the drug pancrelipase_amylase. |
| PGx | Bykova_2026 | not_relevant | 0 | 0 | The paper studies the expression of alpha-amylase genes in soybean plants, not the pharmacogenomics of the drug pancrelipase_amylase in humans. |
| PGx | Cang_2024 | not_relevant | 0 | 0 | The paper studies the probiotic properties of Bacteroides fragilis SNBF-1 and its effect on lipid/carbohydrate metabolism, not the pharmacogenomics of pancrelipase_amylase. |
| popPK | Caruso_2014 | irrelevant | 0 | 0 | The paper describes a viral inactivation study for pancreatin (a source of pancrelipase) and does not report any pharmacokinetic parameters. |
| popPK | Cedro_2024 | irrelevant | 0 | 0 | The paper studies the extraction and in-vitro amylase inhibitory activity of a fungal polysaccharide, not the pharmacokinetics of the drug pancrelipase. |
| popPK | Ceylan_2016 | irrelevant | 0 | 0 | no_text gate: only 158 chars of text extracted (&lt; 400) |
| popPK | Chen_1998 | irrelevant | 0 | 0 | The paper describes the immobilization of alpha-amylase for starch hydrolysis in a membrane reactor, which is a chemical engineering/biochemistry study, not a pharmacokinetic study of the drug pancrelipase. |
| popPK | Chen_2025 | irrelevant | 0 | 0 | The paper investigates the phytochemical composition and enzyme inhibition of tamarillo extracts, not the pharmacokinetics of pancrelipase_amylase. |
| PGx | Chi_2010 | not_relevant | 0 | 0 | The paper describes the engineering of a bacterial alpha-amylase for industrial detergent use, not the pharmacogenomics of the drug pancrelipase_amylase. |
| PGx | Chuesaard_2023 | not_relevant | 0 | 0 | The paper studies the effects of reactive species on rice seed germination and amylase activity in plants, not the pharmacogenomics of pancrelipase in humans. |
| popPK | Chukwuma_2021 | irrelevant | 0 | 0 | The paper studies a Zn(II)-cinnamic acid complex for antidiabetic properties and does not report pharmacokinetic parameters for pancrelipase_amylase. |
| popPK | Colin_2024 | irrelevant | 0 | 0 | The paper is a review of pharmacological activities (antidiabetic, antifungal, etc.) of the plant Cassia alata and does not report pharmacokinetic parameters for the drug pancrelipase_amylase. |
| PGx | Das_2021 | not_relevant | 0 | 0 | The paper studies the effects of green coconut mesocarp juice extract on diabetes in rats and does not involve the drug pancrelipase_amylase or any pharmacogenomic analysis of its PK/PD parameters. |
| popPK | Day_2011 | irrelevant | 0 | 0 | The paper is a comparative study of digestive enzyme activities in fish, not a pharmacokinetic study of the drug pancrelipase_amylase. |
| popPK | Dinu_2025 | irrelevant | 0 | 0 | The paper is a review of sulfonamide antidiabetic drugs (e.g., glimepiride, gliclazide) and their combinations with antioxidants, and does not study pancrelipase_amylase. |
| popPK | Dobretsov_2007 | irrelevant | 0 | 0 | The paper investigates the antifouling properties of enzymes on bryozoan larvae and does not report pharmacokinetic parameters for pancrelipase. |
| popPK | Dos_2025 | irrelevant | 0 | 0 | The paper studies the quality control and antioxidant properties of propolis extracts, not the pharmacokinetics of pancrelipase_amylase. |
| popPK | Drioiche_2025 | irrelevant | 0 | 0 | The paper investigates the phytochemical and biological properties of Juglans regia (walnut) and does not study the pharmacokinetics of pancrelipase_amylase. |
| popPK | Dugganaboyana_2023 | irrelevant | 0 | 0 | The paper describes the synthesis and characterization of silver nanoparticles and their in-vitro enzymatic inhibition of alpha-amylase, not the pharmacokinetics of the drug pancrelipase. |
| popPK | EFSA_2026 | irrelevant | 0 | 0 | The paper is an EFSA safety assessment of microorganisms (QPS list) and contains no pharmacokinetic data for pancrelipase_amylase. |
| popPK | El-Saadony_2026 | irrelevant | 0 | 0 | The paper is a review of flavonoids and their bioavailability, containing no data or mention of pancrelipase_amylase. |
| popPK | El_2026 | irrelevant | 0 | 0 | The paper investigates the phytochemical and antidiabetic properties of Teucrium polium, not the pharmacokinetics of pancrelipase_amylase. |
| popPK | Elmehalawy_2025 | irrelevant | 0 | 0 | The paper describes the synthesis and biological activity of silver nanoparticles, not the pharmacokinetics of pancrelipase_amylase. |
| PGx | Erukainure_2017 | not_relevant | 0 | 0 | The paper investigates the effects of Cola nitida infusion on hepatic toxicity and enzyme activity, not the pharmacogenomics of pancrelipase_amylase. |
| PGx | Fan_2024 | not_relevant | 0 | 0 | The paper describes the computational design and engineering of a bacterial enzyme (Bacillus licheniformis alpha-amylase) for industrial starch hydrolysis, not the pharmacogenomics of the drug pancrelipase_amylase in humans. |
| PGx | Farooq_2018 | not_relevant | 0 | 0 | The paper studies drought tolerance in chickpea genotypes and mentions alpha-amylase activity as a plant physiological marker, but it does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of the drug pancrelipase_amylase. |
| PGx | Fedota_2018 | not_relevant | 0 | 0 | The paper investigates the pharmacogenetics of methotrexate, not pancrelipase_amylase. |
| PGx | Fluri_2007 | not_relevant | 0 | 0 | The paper describes the development of xylanase reporter proteins for mammalian cells and does not mention pancrelipase_amylase or any pharmacogenomic effects on its PK/PD parameters. |
| popPK | Fusé_1999 | irrelevant | 0 | 0 | The study investigates the effect of neuropeptides on enzyme activity in cockroach midgut in vitro, not the pharmacokinetics of pancrelipase. |
| popPK | Gater_1982 | irrelevant | 0 | 0 | The paper is an in-vitro pharmacological study on substance P analogues and amylase release, not a pharmacokinetic study of the drug pancrelipase. |
| popPK | Genç_2026 | irrelevant | 0 | 0 | The paper is a sports science study on tennis performance and salivary biomarkers (including salivary alpha-amylase as a stress marker), not a pharmacokinetic study of the drug pancrelipase_amylase. |
| popPK | Gharge_2025 | irrelevant | 0 | 0 | The paper focuses on the synthesis and in vitro activity of novel rhodanine-thiazole hybrids, not the pharmacokinetics of pancrelipase_amylase. |
| PGx | Ghollasi_2010 | not_relevant | 0 | 0 | The paper describes the engineering of a bacterial enzyme for industrial use, not the pharmacogenomics of the drug pancrelipase_amylase in humans. |
| PGx | Goggin_2007 | not_relevant | 0 | 0 | The paper studies wheat genotypes and anoxia tolerance, not human pharmacogenomics or the drug pancrelipase_amylase. |
| popPK | Goulart_2020 | irrelevant | 0 | 0 | The study investigates ruminal kinetics and feed intake in beef cattle, not the pharmacokinetics of pancrelipase_amylase. |
| PGx | Haque_2023 | not_relevant | 0 | 0 | The paper discusses sweet potato breeding and starch content, not the pharmacogenomics of pancrelipase_amylase. |
| popPK | Harris_2002 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of amylase release in cell lines, not a pharmacokinetic study of the drug pancrelipase. |
| popPK | Hartmann_2022 | irrelevant | 0 | 0 | The study is an in vitro comparison of physical properties and enzymatic activity, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Hepsert_2026 | irrelevant | 0 | 0 | The paper investigates the effects of mental training on salivary biomarkers (including alpha-amylase) in tennis players, not the pharmacokinetics of the drug pancrelipase_amylase. |
| popPK | Höper_2022 | irrelevant | 0 | 0 | The study investigates the effects of vagus nerve stimulation on autonomic nervous system activity and brain oxygenation, and does not report pharmacokinetic parameters for pancrelipase_amylase. |
| popPK | Izu_2024 | irrelevant | 0 | 0 | The paper studies the in vitro effects of epicatechin on glucose uptake and ROS production, and does not report pharmacokinetic parameters for pancrelipase_amylase. |
| popPK | Jakubczyk_2021 | irrelevant | 0 | 0 | The paper investigates the bioactive properties of lovage plant extracts (phenolic content, enzyme inhibition, antimicrobial activity) and does not contain any pharmacokinetic data for pancrelipase_amylase. |
| PGx | Jing_2022 | not_relevant | 0 | 0 | The paper studies native alpha-amylase gene mutations in moth species, not the pharmacogenomics of the drug pancrelipase_amylase. |
| PGx | Joyet_1992 | not_relevant | 0 | 0 | The paper describes protein engineering of an industrial enzyme, not a pharmacogenomic effect on the PK/PD of the drug pancrelipase_amylase. |
| popPK | Karakus_2026 | irrelevant | 0 | 0 | The paper is a phytochemical and in-vitro enzyme inhibition study of a plant species, not a pharmacokinetic study of pancrelipase_amylase. |
| popPK | Kargin_2025 | irrelevant | 0 | 0 | The paper investigates the antioxidant and enzyme inhibition properties of plant extracts, not the pharmacokinetics of the drug pancrelipase_amylase. |
| popPK | Kerbab_2019 | irrelevant | 0 | 0 | The paper studies the chemical characterization and in vitro enzyme inhibition of Halimium halimifolium, not the pharmacokinetics of pancrelipase_amylase. |
| popPK | Khanal_2024 | irrelevant | 0 | 0 | The study investigates the in vitro enzyme inhibitory activity of barosmin on alpha-amylase, not the pharmacokinetics of the drug pancrelipase_amylase. |
| PGx | Kim_2016 | not_relevant | 0 | 0 | The paper discusses rice hexokinase and amylase gene regulation in plants, which is unrelated to human pharmacogenomics of pancrelipase. |
| popPK | Kim_2024 | irrelevant | 0 | 0 | The paper investigates astrocytic autophagy and Aβ clearance in Alzheimer's disease models, which is unrelated to the pharmacokinetics of pancrelipase_amylase. |
| popPK | Kokila_2023 | irrelevant | 0 | 0 | no_text gate: only 133 chars of text extracted (&lt; 400) |
| PGx | Kondhare_2014 | not_relevant | 0 | 0 | The paper studies plant physiology (wheat grain amylase) and hormone effects, not human pharmacogenomics of the drug pancrelipase. |
| PGx | Kumar_2025 | not_relevant | 0 | 0 | The paper focuses on wheat genetics and pre-harvest sprouting, not human pharmacogenomics or pancrelipase_amylase. |
| popPK | Kumari_2025 | irrelevant | 0 | 0 | The paper is a review of the plant Dioscorea oppositifolia and does not contain any pharmacokinetic data for pancrelipase_amylase. |
| popPK | Kurish_2023 | irrelevant | 0 | 0 | The study evaluates the clinical efficacy of pancreatic enzymes for clearing occluded feeding tubes and does not report any pharmacokinetic parameters. |
| PGx | Laila_2023 | not_relevant | 0 | 0 | The paper studies the anti-diabetic effects of fenugreek sprouts and does not involve pancrelipase_amylase or pharmacogenomics. |
| popPK | Lebang_2026 | irrelevant | 0 | 0 | The paper is a review of Clerodendrum plants for metabolic syndrome and does not study pancrelipase_amylase or report any pharmacokinetic parameters for it. |
| PGx | Li_2009 | not_relevant | 0 | 0 | The paper describes a bioassay for mycotoxins using engineered yeast and does not report pharmacogenomic effects on the PK/PD of pancrelipase_amylase. |
| PGx | Li_2018 | not_relevant | 0 | 0 | The paper investigates the mechanism of EGCG as an inhibitor of starch digestion and its metabolic effects in diabetic mice, not the pharmacogenomics of pancrelipase_amylase. |
| popPK | Linehan_1999 | irrelevant | 0 | 0 | no_text gate: only 94 chars of text extracted (&lt; 400) |
| popPK | Liu_2017 | irrelevant | 0 | 0 | The study investigates the in vitro inhibitory activity of green tea extracts on alpha-amylase, not the pharmacokinetics of the drug pancrelipase_amylase. |
| popPK | Liu_2025 | irrelevant | 0 | 0 | The paper studies flavonoids from Ganoderma species and their in vitro bioactivities (e.g., alpha-amylase inhibition), not the pharmacokinetics of the drug pancrelipase_amylase. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The paper is an in-vitro study on the extraction and antioxidant/enzyme inhibitory properties of polyphenols from Hericium erinaceus, containing no pharmacokinetic data for pancrelipase_amylase. |
| popPK | Luna-Vital_2019 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of maize phenolics on diabetes markers and amylase inhibition, not a pharmacokinetic study of the drug pancrelipase. |
| PGx | Luna-Vital_2019 | not_relevant | 0 | 0 | The paper studies the effects of phenolics from corn on free fatty acid receptor 1 and glucokinase, not the pharmacogenomics of pancrelipase_amylase. |
| popPK | Löhr_2009 | irrelevant | 2 | 0 | The study investigates the physicochemical properties (size, surface area, release kinetics) of pancreatin preparations rather than reporting quantitative population pharmacokinetic parameters (CL, V, ka) for the drug itself. |
| popPK | Mans_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of sorafenib, not pancrelipase_amylase. |
| popPK | Martinez_2026 | irrelevant | 0 | 0 | The paper is a review of the nutraceutical value of Tamarindus indica (tamarind) and does not contain pharmacokinetic data for pancrelipase_amylase. |
| popPK | Matowane_2022 | irrelevant | 0 | 0 | no_text gate: only 128 chars of text extracted (&lt; 400) |
| popPK | Matowane_2023 | irrelevant | 0 | 0 | The paper studies a zinc-caffeic acid complex for antidiabetic properties and does not report pharmacokinetic parameters for pancrelipase_amylase. |
| popPK | McDonald_2005 | irrelevant | 0 | 0 | The paper describes the production of recombinant alpha-1-antitrypsin in transgenic rice cells and does not report pharmacokinetic parameters for pancrelipase_amylase. |
| popPK | Monroy-García_2021 | irrelevant | 0 | 0 | The paper studies phenolic profiles and biological activities of wild fruit extracts, not the pharmacokinetics of pancrelipase_amylase. |
| popPK | Monroy-García_2024 | irrelevant | 0 | 0 | The paper investigates the antioxidant and enzyme inhibition properties of Arbutus arizonica fruit extract, not the pharmacokinetics of pancrelipase_amylase. |
| popPK | Morales_2025 | irrelevant | 0 | 0 | The paper studies the hypoglycemic effect of a plant extract (Acalypha argomuelleri) in rats and does not involve the drug pancrelipase_amylase or report any pharmacokinetic parameters for it. |
| popPK | Mosbah_2019 | irrelevant | 0 | 0 | The paper studies the biological activities of isoxazolidine derivatives, not the pharmacokinetics of pancrelipase_amylase. |
| popPK | Motloung_2020 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro antidiabetic/antioxidant properties of a Zn(II)-gallic acid complex, not the pharmacokinetics of pancrelipase_amylase. |
| popPK | Naeem_2026 | irrelevant | 0 | 0 | The paper is a review of the medicinal plant Terminalia arjuna and its effects on ulcerative colitis, containing no pharmacokinetic data for pancrelipase_amylase. |
| popPK | Naganarasimha_2025 | irrelevant | 0 | 0 | The study focuses on coconut milk-derived peptides and their in vitro inhibition of enzymes like alpha-amylase, not the pharmacokinetics of the drug pancrelipase_amylase. |
| popPK | Naji_2025 | irrelevant | 0 | 0 | The paper is a phytochemical and pharmacological study of a plant extract (Corallocarpus glomeruliflorus) and does not report pharmacokinetic parameters for the drug pancrelipase_amylase. |
| PGx | Natalia_2015 | not_relevant | 0 | 0 | The paper studies the stability and activity of a recombinant fungal alpha-amylase enzyme, not the pharmacogenomics of the drug pancrelipase. |
| popPK | Nieuwenhuijsen_1999 | irrelevant | 0 | 0 | The paper is an occupational hygiene study measuring airborne exposure to fungal alpha-amylase in bakeries, not a pharmacokinetic study of the drug pancrelipase_amylase. |
| popPK | Njanje_2017 | irrelevant | 0 | 0 | The study investigates the in-vitro alpha-amylase enzyme inhibition of a plant extract, not the pharmacokinetics of the drug pancrelipase. |
| popPK | Oboh_2014 | irrelevant | 0 | 0 | The study is an in-vitro investigation of enzyme inhibition by a plant extract, not a pharmacokinetic study of pancrelipase_amylase. |
| popPK | Obrador_2026 | irrelevant | 0 | 0 | The paper is a review of radiomitigators for radiation injury and does not contain any pharmacokinetic data for pancrelipase_amylase. |
| popPK | Ortaakarsu_2025 | irrelevant | 0 | 0 | The paper investigates the in vitro enzyme inhibition and molecular docking of a plant extract (Cardaria draba), not the pharmacokinetics of pancrelipase_amylase. |
| popPK | Oyebode_2018 | irrelevant | 0 | 0 | The paper is an in-vitro study on plant extracts inhibiting enzymes (amylase, glucosidase, lipase) and does not report pharmacokinetic parameters for the drug pancrelipase. |
| popPK | Padhi_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of L-DOPA (levodopa) produced by engineered bacteria, not pancrelipase_amylase. |
| popPK | Pandey_2007 | irrelevant | 0 | 0 | The paper is a phytoremediation study on heavy metal effects in plants and does not involve the drug pancrelipase_amylase or any pharmacokinetic parameters. |
| popPK | Parisis_2026 | irrelevant | 0 | 0 | The paper investigates salivary gland physiology in mice and does not involve pancrelipase_amylase or any pharmacokinetic parameters. |
| popPK | Patil_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of a prodrug stimulant (PRX-P4-003) and its parent fencamfamine, not pancrelipase_amylase. |
| popPK | Paun_2024 | irrelevant | 0 | 0 | The study evaluates the in vitro antioxidant and antidiabetic properties of plant extracts, not the pharmacokinetics of pancrelipase_amylase. |
| popPK | Pereira_2018 | irrelevant | 0 | 0 | The paper investigates the phytochemical composition and in vitro antioxidant/enzyme inhibitory properties of Salvia decoctions, not the pharmacokinetics of pancrelipase_amylase. |
| PGx | Pereira_2024 | not_relevant | 0 | 0 | The paper investigates the effects of heat waves on wheat grain starch quality and gene expression, which is unrelated to the pharmacogenomics of pancrelipase_amylase. |
| popPK | Pieczykolan_2021 | irrelevant | 0 | 0 | The paper investigates the phenolic acid composition and in vitro antioxidant/anti-diabetic enzyme inhibition of Aerva lanata, containing no pharmacokinetic data for pancrelipase_amylase. |
| popPK | Piras_2022 | irrelevant | 0 | 0 | no_text gate: only 132 chars of text extracted (&lt; 400) |
| popPK | Pokushalov_2026 | irrelevant | 0 | 0 | The paper is a clinical trial on stress reduction measuring cortisol and alpha-amylase, not a pharmacokinetic study of pancrelipase_amylase. |
| popPK | Popowska_2026 | irrelevant | 0 | 0 | The paper is an in-vitro study on acorn phenolics and their enzyme inhibition, not a pharmacokinetic study of the drug pancrelipase_amylase. |
| popPK | Qasem_2022 | irrelevant | 0 | 0 | The paper investigates the phytochemical composition and biological activities (antioxidant, antimicrobial, anti-inflammatory) of Matricaria chamomilla essential oil and honey, and does not study the pharmacokinetics of pancrelipase_amylase. |
| PGx | Quintero-Soto_2021 | not_relevant | 0 | 0 | The paper studies chickpea protein hydrolyzates and their antioxidant/antidiabetic properties, not the pharmacogenomics of pancrelipase_amylase. |
| popPK | Raghavendra_2026 | irrelevant | 0 | 0 | The paper describes the synthesis and in-vitro biological activity of nanoparticles, not the pharmacokinetics of pancrelipase_amylase. |
| popPK | Rakhymbayev_2026 | irrelevant | 0 | 0 | The paper is a review of the medicinal plant genus Abutilon and does not contain pharmacokinetic data for the drug pancrelipase_amylase. |
| popPK | Ramakrishnan_2024 | irrelevant | 0 | 0 | The paper describes the enzymatic activity of a bovine microbial enzyme (GH-B2) on bacterial biofilms and does not report pharmacokinetic parameters for pancrelipase_amylase. |
| popPK | Rankins_2026 | irrelevant | 0 | 0 | The study measures salivary alpha-amylase (sAA) as a biomarker of autonomic nervous system activation in autistic children, not the pharmacokinetics of the drug pancrelipase_amylase. |
| popPK | Rella_2026 | irrelevant | 0 | 0 | The paper is a review of Senna alexandrina (a plant) and does not contain any pharmacokinetic data for the drug pancrelipase_amylase. |
| popPK | Rodrigues_2022 | irrelevant | 0 | 0 | The paper investigates the in vitro antioxidant and enzyme inhibition properties of plant extracts, not the pharmacokinetics of pancrelipase_amylase. |
| popPK | Rojas-Cárdenas_2026 | irrelevant | 0 | 0 | The paper is a study protocol on academic stress and salivary alpha-amylase (sAA) activity, not a pharmacokinetic study of the drug pancrelipase_amylase. |
| popPK | Saddam_2026 | irrelevant | 0 | 0 | The paper is a review on herbal nanotechnology for urinary tract infections and does not contain any pharmacokinetic data for pancrelipase_amylase. |
| PGx | Sagbo_2018 | not_relevant | 0 | 0 | The paper investigates the antidiabetic activity of a plant extract and its effect on enzyme activities (including alpha-amylase) in vitro, but does not report pharmacogenomic effects on the PK/PD of the drug pancrelipase_amylase. |
| popPK | Saidi_2023 | irrelevant | 0 | 0 | The paper investigates the phytochemical and antidiabetic properties of Ajuga iva, using pancreatic alpha-amylase only as an enzyme for in vitro inhibition assays, not as a drug subject for pharmacokinetic analysis. |
| popPK | Saleem_2026 | irrelevant | 0 | 0 | The paper is an in-silico study on carvacrol as a TCF7L2 inhibitor and does not report pharmacokinetic parameters for pancrelipase_amylase. |
| popPK | Saravanakumar_2021 | irrelevant | 0 | 0 | The paper is a phytochemical and antioxidant study of Onosma plant extracts and does not contain any pharmacokinetic data for pancrelipase_amylase. |
| PGx | Sarkar_2021 | not_relevant | 0 | 0 | The paper is a review on plant-based phenolic bioactives for glycemic control and does not discuss pancrelipase_amylase or pharmacogenomic effects on its PK/PD parameters. |
| PGx | Satodiya_2025 | not_relevant | 0 | 0 | The paper focuses on ADHD management and mentions alpha-amylase only as a salivary biomarker for stress, not as the drug pancrelipase_amylase. |
| popPK | Shahzadi_2026 | irrelevant | 0 | 0 | The study investigates the antidiabetic effects of a plant extract (Fraxinus xanthoxyloides) and measures serum amylase levels as a biomarker, but does not report pharmacokinetic parameters for the drug pancrelipase_amylase. |
| PGx | Sharma_2024 | not_relevant | 0 | 0 | The paper studies plant physiology (peanut genotypes under waterlogging stress) and is unrelated to human pharmacogenomics or pancrelipase_amylase. |
| popPK | Shibaoka_1975 | irrelevant | 0 | 0 | The paper studies the enzyme kinetics of alpha-amylase in vitro, not the pharmacokinetics of the drug pancrelipase. |
| popPK | Shivakumar_2025 | irrelevant | 0 | 0 | The paper describes the synthesis of polycaprolactone nanofibers conjugated with enzymes (including pancreatin) for tissue engineering, not a pharmacokinetic study of pancrelipase_amylase. |
| popPK | Shori_2015 | irrelevant | 0 | 0 | The paper is a review of in-vitro enzyme inhibition (alpha-amylase) and antioxidant activity of medicinal plants, not a pharmacokinetic study of the drug pancrelipase. |
| popPK | Smith_1999 | irrelevant | 0 | 0 | no_text gate: only 94 chars of text extracted (&lt; 400) |
| PGx | Sowmya_2026 | not_relevant | 0 | 0 | The paper investigates the antidiabetic mechanism of selenium nanoparticles and their inhibition of alpha-amylase, but does not report pharmacogenomic effects on the PK/PD of the drug pancrelipase_amylase. |
| popPK | Springham_2021 | irrelevant | 0 | 0 | The paper studies salivary alpha-amylase as a biomarker in football players, not the pharmacokinetics of the drug pancrelipase. |
| popPK | Stumpf_2014 | irrelevant | 0 | 0 | The study evaluates the efficacy of pancreatic enzymes for clearing occluded feeding tubes and does not report any pharmacokinetic parameters. |
| popPK | Taniguchi_2016 | irrelevant | 0 | 0 | The paper studies the antimicrobial and endotoxin-neutralizing activity of a peptide derived from rice alpha-amylase, not the pharmacokinetics of the drug pancrelipase_amylase. |
| PGx | Tartar_2021 | not_relevant | 0 | 0 | The paper studies caffeine and cognitive performance in egamers, not pancrelipase_amylase. |
| popPK | Trentin_2025 | irrelevant | 0 | 0 | The paper is an in-vitro study on the antioxidant and enzyme inhibitory properties of algal extracts, not a pharmacokinetic study of pancrelipase_amylase. |
| popPK | Tsang_1994 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of cyclosporin, with pancrelipase (Creon) serving only as a co-administered agent to test its effect on cyclosporin bioavailability, not as the subject drug. |
| popPK | Vashishth_2022 | irrelevant | 0 | 0 | The paper studies the bioactive compounds and enzyme inhibition of a legume extract, not the pharmacokinetics of pancrelipase_amylase. |
| popPK | Vats_2025 | irrelevant | 0 | 0 | The paper is a review of the medicinal plant Tecomella undulata and does not contain any pharmacokinetic data for pancrelipase_amylase. |
| popPK | Visconti_2026 | irrelevant | 0 | 0 | The study measures salivary alpha-amylase as a stress biomarker in humans, not the pharmacokinetics of the drug pancrelipase_amylase. |
| popPK | Wahyuningsih_2026 | irrelevant | 0 | 0 | The paper is a review on nanocarrier delivery of phytochemicals for diabetic wound healing and does not contain pharmacokinetic data for pancrelipase_amylase. |
| popPK | Wu_2015 | irrelevant | 0 | 0 | The paper investigates the effect of nanoparticles on intestinal barrier function and alpha-amylase enzyme activity, not the pharmacokinetics of the drug pancrelipase. |
| popPK | Xu_2025 | irrelevant | 0 | 0 | The paper is a review of flavonoids for digestive diseases and does not contain pharmacokinetic data for pancrelipase_amylase. |
| PGx | Yadav_2021 | not_relevant | 0 | 0 | The paper focuses on metabolomics and genetics in pearl millet grains, not the pharmacokinetics or pharmacodynamics of the drug pancrelipase_amylase. |
| popPK | Yadav_2025 | irrelevant | 0 | 0 | The paper investigates the phytochemicals and biological activities of J. Marshi rice, not the pharmacokinetics of pancrelipase_amylase. |
| PGx | Yamada_2007 | not_relevant | 0 | 0 | The paper reviews the chemistry and microbial production of hydroxycitric acid and does not report pharmacogenomic effects on pancrelipase_amylase. |
| PGx | Yang_2025 | not_relevant | 0 | 0 | The paper studies dietary supplementation in sheep and does not involve the drug pancrelipase_amylase or human pharmacogenomics. |
| PGx | Yusuf_2013 | not_relevant | 0 | 0 | The paper discusses embryonic fibroblasts and stem cell differentiation, with no mention of pancrelipase_amylase pharmacokinetics or pharmacodynamics. |
| popPK | Zengin_2015 | irrelevant | 0 | 0 | The paper is an in-vitro study on the enzyme inhibitory and antioxidant properties of medicinal plants, not a pharmacokinetic study of pancrelipase_amylase. |
| PGx | Zhang_2026 | not_relevant | 0 | 0 | The paper focuses on the bioengineering of an alpha-amylase enzyme for industrial starch hydrolysis, not on the pharmacogenomics of the drug pancrelipase_amylase. |
| PGx | Zhao_2021 | not_relevant | 0 | 0 | The paper studies soybean genotypes and phosphorus tolerance, not the pharmacogenomics of pancrelipase_amylase. |
| popPK | Zhao_2026 | irrelevant | 0 | 0 | The study is an in-vitro investigation of dipyridamole's inhibitory effects on alpha-amylase, not a pharmacokinetic study of pancrelipase_amylase. |
| popPK | Zvara_2025 | irrelevant | 0 | 0 | The study measures salivary alpha-amylase (sAA) as a stress biomarker in infants, not the pharmacokinetics of the drug pancrelipase_amylase. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpancrelipase_amylase%5D&amp;body=Drug%3A%20pancrelipase_amylase%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_pancrelipase_amylase%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
