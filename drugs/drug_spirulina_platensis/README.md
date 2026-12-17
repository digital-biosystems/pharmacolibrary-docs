<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Spirulina platensis&quot;}]"></div>

# Spirulina platensis

- **generic name:** Spirulina platensis
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14744](https://go.drugbank.com/drugs/DB14744) · **PubChem:** none

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM popPK screen).">in vitro</span> | [Al-Badwy_2023_CPE](drugs/drug_spirulina_platensis/pd_Al_Badwy_2023_CPE.md) | Hep-G2 cell viability ← PSP · direct sigmoid Emax (Hill) effect | — | Al-Badwy AH et al., Polysaccharides from Spirulina platensi…, Microbial cell factories (2023) | [10.1186/s12934-023-02257-1](https://doi.org/10.1186/s12934-023-02257-1) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 07:05 | 19:05 | 0/0/0 | 1/0/0 | 0/0/0 | 527,200/15,819 | einfracz / qwen3.8-27b | 20 | 9/11 | 20/0 | 0 |

## Coverage

- **PubMed hits:** 136 matched, 94 returned
- **screened:** 18  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_11 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Moorthy_2022.pdf` | Moorthy AK et al., Application of Microalgal Physiological…, Bulletin of environmental c… (2022) | pd | 5 | [10.1007/s00128-022-03525-3](https://doi.org/10.1007/s00128-022-03525-3) | [35441856](https://www.ncbi.nlm.nih.gov/pubmed/35441856) | metadata signals extractable PD data (EC50) |
| `Ying_2016.pdf` | Ying J et al., Transcriptome analysis of phycocyanin i…, Gene (2016) | pd | 5 | [10.1016/j.gene.2016.03.023](https://doi.org/10.1016/j.gene.2016.03.023) | [26995654](https://www.ncbi.nlm.nih.gov/pubmed/26995654) | metadata signals extractable PD data (IC50) |
| `Zhou_2024.pdf` | Zhou Y et al., Stability and bioactivities evaluation…, Journal of food science (2024) | pd | 5 | [10.1111/1750-3841.16931](https://doi.org/10.1111/1750-3841.16931) | [38258911](https://www.ncbi.nlm.nih.gov/pubmed/38258911) | metadata signals extractable PD data (EC50) |
| `Bellahcen_2020.pdf` | Bellahcen TO et al., Evaluation of Moroccan microalgae: Spir…, Journal of complementary &… (2020) | pd | 4 | [10.1515/jcim-2019-0036](https://doi.org/10.1515/jcim-2019-0036) | [32549178](https://www.ncbi.nlm.nih.gov/pubmed/32549178) | metadata signals extractable PD data (IC50) |
| `Cherdkiatikul_2014.pdf` | Cherdkiatikul T et al., Production of the α and β Subunits of S…, Journal of biomolecular scr… (2014) | pd | 4 | [10.1177/1087057113520565](https://doi.org/10.1177/1087057113520565) | [24464435](https://www.ncbi.nlm.nih.gov/pubmed/24464435) | metadata signals extractable PD data (IC50) |
| `Ismaiel_2024.pdf` | Ismaiel MMS et al., Cooperative antioxidative defense of th…, Environmental pollution (Ba… (2024) | pd | 4 | [10.1016/j.envpol.2023.123002](https://doi.org/10.1016/j.envpol.2023.123002) | [38000724](https://www.ncbi.nlm.nih.gov/pubmed/38000724) | metadata signals extractable PD data (EC50) |
| `Rangsayator_2002.pdf` | Rangsayator N et al., Phytoremediation potential of Spirulina…, Environmental pollution (Ba… (2002) | pd | 4 | [10.1016/s0269-7491(01)00324-4](https://doi.org/10.1016/s0269-7491(01)00324-4) | [12125728](https://www.ncbi.nlm.nih.gov/pubmed/12125728) | metadata signals extractable PD data (IC50) |
| `Seyhaneyıldız_2025.pdf` | Seyhaneyıldız Can Ş, Effects of Grobiotic-A on the biomass,…, Journal of food science and… (2025) | pd | 4 | [10.1007/s13197-024-06161-3](https://doi.org/10.1007/s13197-024-06161-3) | [40386195](https://www.ncbi.nlm.nih.gov/pubmed/40386195) | metadata signals extractable PD data (IC50) |
| `Wang_2016.pdf` | Wang Z et al., Inhibitory effects of small molecular p…, Food & function (2016) | pd | 4 | [10.1039/c5fo01186h](https://doi.org/10.1039/c5fo01186h) | [26584028](https://www.ncbi.nlm.nih.gov/pubmed/26584028) | metadata signals extractable PD data (IC50) |
| `Wang_2021.pdf` | Wang K et al., Novel antioxidant and ACE inhibitory pe…, Food research international… (2021) | pd | 4 | [10.1016/j.foodres.2020.109908](https://doi.org/10.1016/j.foodres.2020.109908) | [33509476](https://www.ncbi.nlm.nih.gov/pubmed/33509476) | metadata signals extractable PD data (EC50) |
| `Wulandari_2018.pdf` | Wulandari DA et al., Evaluation of antiplasmodial properties…, Natural product research (2018) | pd | 4 | [10.1080/14786419.2017.1360880](https://doi.org/10.1080/14786419.2017.1360880) | [28768428](https://www.ncbi.nlm.nih.gov/pubmed/28768428) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-15 07:04 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abbas_2026 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro characterization of iron oxide nanoparticles using Arthrospira sp. extract, not the pharmacokinetics of spirulina_platensis. |
| popPK | Andonova_2024 | irrelevant | 0 | 0 | The study is an in silico and spectroscopic characterization of phycocyanin from Spirulina, lacking any quantitative in vivo or in vitro pharmacokinetic parameter measurements (CL, V, ka, etc.). |
| PGx | Awad_2023 | not_relevant | 0 | 0 | The study investigates the immunological effects of Spirulina platensis in chickens and does not report any pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Ayehunie_1998 | irrelevant | 0 | 0 | The study reports in vitro antiviral activity (EC50/IC50) of an extract, not pharmacokinetic disposition parameters. |
| popPK | Chen_2003 | irrelevant | 0 | 0 | The paper is a toxicology study measuring the toxicity of hexavalent chromium on the growth of Spirulina platensis, not a pharmacokinetic study of Spirulina platensis as a drug. |
| popPK | Chen_2016 | irrelevant | 0 | 0 | The study investigates the immunological effects of Spirulina in shrimp, not its pharmacokinetic parameters. |
| popPK | Dave_2026 | irrelevant | 0 | 0 | The study investigates microplastic ingestion in Daphnia magna, not the pharmacokinetics of spirulina_platensis. |
| popPK | Davran_2026 | irrelevant | 0 | 0 | The paper is a review of marine bioactive compounds and does not report pharmacokinetic parameters for spirulina_platensis. |
| popPK | Deshmukh_2027 | irrelevant | 0 | 0 | The paper is a review of electrospun nanofibers for biomedical applications and does not contain pharmacokinetic data for spirulina_platensis. |
| popPK | Djearamane_2018 | irrelevant | 0 | 0 | The paper investigates the cytotoxic effects of zinc oxide nanoparticles on Spirulina platensis, not the pharmacokinetics of Spirulina platensis as a drug. |
| popPK | Gobets_2001 | irrelevant | 0 | 0 | The paper describes a biophysical compartmental model of energy transfer in photosystem I of cyanobacteria, not the pharmacokinetics of a drug. |
| popPK | Gupta_2013 | irrelevant | 2 | 0 | The study focuses on the pharmacokinetics of glitazones (pioglitazone/rosiglitazone) with spirulina as a co-administered agent, and no specific numeric PK parameter values for spirulina are provided in the evidence. |
| popPK | Hanafi_2026 | irrelevant | 0 | 0 | The study investigates the antimicrobial and anti-inflammatory effects of Spirulina platensis in a rat endometritis model, reporting no pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Ismaiel_2024 | irrelevant | 0 | 0 | The paper is a toxicological/biochemical study on the alga Arthrospira platensis itself, not a pharmacokinetic study of a drug named spirulina_platensis. |
| popPK | Israni_2026 | irrelevant | 0 | 0 | The paper is a review of anti-inflammatory compounds and does not mention spirulina_platensis or report any pharmacokinetic parameters. |
| popPK | Jungclaus_2023 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the therapeutic efficacy of a topical cream for molluscum contagiosum and does not report any pharmacokinetic parameters. |
| popPK | Kaamoush_2022 | irrelevant | 0 | 0 | The paper is an environmental toxicology study on algal growth and pigment content, not a pharmacokinetic study of spirulina_platensis as a drug. |
| popPK | Karimi_2025 | irrelevant | 0 | 0 | The study is a clinical trial assessing the effects of spirulina supplementation on inflammatory biomarkers and quality of life in multiple sclerosis patients, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Khan_2006 | irrelevant | 0 | 0 | The study investigates the nephroprotective effect of Spirulina on cyclosporine toxicity and does not report pharmacokinetic parameters (CL, V, ka, etc.) for Spirulina itself. |
| popPK | Kim_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of YH12852, not spirulina_platensis. |
| popPK | Kok_2011 | irrelevant | 0 | 0 | The study is an in-vitro antiviral assay measuring EBV DNA inhibition, not a pharmacokinetic study of Spirulina platensis. |
| popPK | Krishna_2021 | irrelevant | 0 | 0 | The study evaluates the toxicity of Methylene Blue on Spirulina platensis (an organism), not the pharmacokinetics of Spirulina platensis as a drug. |
| popPK | Kuhad_2006 | irrelevant | 0 | 0 | The study investigates the renoprotective effects of Spirulina fusiformis (a different species than spirulina_platensis) on cisplatin toxicity and does not report pharmacokinetic parameters for spirulina_platensis. |
| popPK | Kuhad_2006_2 | irrelevant | 0 | 0 | The study investigates the renoprotective effects of Spirulina fusiformis (not platensis) on gentamicin-induced toxicity, reporting renal function markers rather than pharmacokinetic parameters for the algae. |
| popPK | Lakshmikanthan_2026 | irrelevant | 0 | 0 | The paper is a review on the synthesis of silver nanoparticles and does not contain any pharmacokinetic data for spirulina_platensis. |
| popPK | Li_2025 | irrelevant | 0 | 0 | The study focuses on the extraction optimization and in vitro antioxidant/antibacterial activities of polysaccharides from Spirulina platensis, not on the pharmacokinetics of the organism or its compounds. |
| popPK | Liu_2023 | irrelevant | 0 | 0 | The paper focuses on the extraction and characterization of polysaccharides from Spirulina platensis, not on the pharmacokinetics of the organism itself. |
| popPK | Liu_2024 | irrelevant | 0 | 0 | The paper is a review on microalgae for tissue regeneration and does not report pharmacokinetic parameters for spirulina_platensis. |
| popPK | Marín-Prida_2023 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effects of Phycocyanobilin (a component of Spirulina) on arthritis in mice, not the pharmacokinetic parameters of spirulina_platensis. |
| popPK | Moorthy_2022 | irrelevant | 0 | 0 | The study evaluates the toxicity of a textile dye on Spirulina platensis as a test organism, not the pharmacokinetics of Spirulina platensis as a drug. |
| popPK | Newton_2022 | irrelevant | 0 | 0 | The study investigates the effect of Spirulina platensis supplementation on mineral concentrations in dairy cow milk and feces, not the pharmacokinetics of the algae itself. |
| popPK | Pane_2008 | irrelevant | 0 | 0 | The study investigates the bioaccumulation of heavy metals by Spirulina platensis and the subsequent cytotoxicity of the extracts on L929 cells, not the pharmacokinetics of Spirulina platensis as a drug. |
| popPK | Papadopoulou_2025 | irrelevant | 0 | 0 | The paper is a review on marine by-products for cosmetics and does not contain pharmacokinetic data for spirulina_platensis. |
| popPK | Pugh_2001 | irrelevant | 0 | 0 | The paper describes in-vitro immunostimulatory activity and isolation of polysaccharides, not pharmacokinetic parameters. |
| popPK | Rosales-Mendoza_2020 | irrelevant | 0 | 0 | The paper is a review on algal biotechnology for antivirals and biopharmaceuticals, containing no pharmacokinetic data for spirulina_platensis. |
| popPK | Rudi_2021 | irrelevant | 0 | 0 | The study investigates the accumulation and toxicity of silver nanoparticles functionalized with Spirulina platensis, not the pharmacokinetics of Spirulina platensis itself as a drug. |
| popPK | Rudi_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of silver nanoparticles, not spirulina_platensis, which is used only as a coating material. |
| popPK | Sati_2025 | irrelevant | 0 | 0 | The paper is a review of silver nanoparticles and does not contain any pharmacokinetic data for spirulina_platensis. |
| PGx | Savranoglu_2013 | not_relevant | 0 | 0 | The paper investigates the effect of Spirulina platensis on CYP enzymes, not the effect of a gene variant on the PK/PD of Spirulina platensis. |
| popPK | Soltani_2012 | irrelevant | 0 | 0 | The study evaluates the immunostimulatory and protective efficacy of Spirulina platensis against candidiasis, reporting cytokine levels and survival rates, but contains no pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Tayag_2010 | irrelevant | 0 | 0 | The study investigates the immunological effects of Spirulina platensis extract on shrimp, not the pharmacokinetic parameters of the drug itself. |
| popPK | Torabfam_2025 | irrelevant | 0 | 0 | The study focuses on quercetin derivatives for coronavirus inhibition and does not involve spirulina_platensis. |
| popPK | Torres-Durán_2012 | irrelevant | 0 | 0 | The study investigates the effect of Spirulina maxima on postprandial lipemia (triacylglycerol levels) and does not report pharmacokinetic parameters (CL, V, ka, etc.) for Spirulina platensis. |
| popPK | Wang_2021 | irrelevant | 0 | 0 | The study focuses on the identification and stability of antioxidant and ACE-inhibitory peptides from Arthrospira platensis protein, not on the pharmacokinetics of the organism or a specific drug. |
| popPK | Wang_2021_2 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of a synthetic photosensitizer (DYSP-C34) derived from chlorophyll, not the drug spirulina_platensis itself. |
| popPK | Yang_2026 | irrelevant | 0 | 0 | The study focuses on the therapeutic efficacy of Spirulina platensis in wound healing and inflammation, not on its pharmacokinetic disposition parameters. |
| popPK | Zhang_2025 | irrelevant | 0 | 0 | The study focuses on spirulina-derived carbon dots as a diagnostic imaging agent, not the pharmacokinetics of spirulina_platensis itself, and no quantitative PK parameters are reported. |
| popPK | Zhong_2020 | irrelevant | 0 | 0 | The paper describes Spirulina platensis as a drug delivery carrier for doxorubicin, not as the subject drug for pharmacokinetic parameter extraction. |
| popPK | Zhou_2021 | irrelevant | 0 | 0 | The study investigates the toxicological effects of chlortetracycline on the growth and biodegradation of Spirulina platensis, not the pharmacokinetics of Spirulina platensis as a drug. |
| popPK | Zhou_2024 | irrelevant | 0 | 0 | The paper investigates the chemical stability and in-vitro bioactivities of C-phycocyanin extracted from Spirulina platensis, not the pharmacokinetics of the organism or its components in a biological system. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bspirulina_platensis%5D&amp;body=Drug%3A%20spirulina_platensis%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_spirulina_platensis%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
