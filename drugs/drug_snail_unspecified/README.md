<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Snail, unspecified&quot;}]"></div>

# Snail, unspecified

- **generic name:** Snail, unspecified
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14245](https://go.drugbank.com/drugs/DB14245) · **PubChem:** none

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
| 2026-12-14 14:24 | 58:12 | 0/0/0 | 0/0/0 | 0/0/0 | 1,793,810/51,334 | einfracz / qwen3.8-27b | 61 | 35/26 | 61/0 | 0 |

## Coverage

- **PubMed hits:** 535 matched, 264 returned
- **screened:** 57  ·  **relevant:** 3
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_27 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Wilbrink_1990.pdf` | Wilbrink M et al., Comparative toxicokinetics of 2,2'- and…, Archives of environmental c… (1990) | popPK | 10 | [10.1007/BF01059076](https://doi.org/10.1007/BF01059076) | [2117428](https://pubmed.ncbi.nlm.nih.gov/2117428) | The paper reports quantitative toxicokinetic parameters (elimination rate constants, half-lives, and apparent clearance) for dichlorobiphenyls in the pond snail *Lymnaea stagnalis*. |
| `Asnicar_2026.pdf` | Asnicar D et al., Anti-sea lice products azamethiphos and…, Comparative biochemistry an… (2026) | pd | 5 | [10.1016/j.cbpc.2025.110392](https://doi.org/10.1016/j.cbpc.2025.110392) | [41241283](https://www.ncbi.nlm.nih.gov/pubmed/41241283) | metadata signals extractable PD data (EC50) |
| `Coeurdassier_2001.pdf` | Coeurdassier M et al., The garden snail (Helix aspersa) as a b…, Environmental toxicology an… (2001) | pd | 5 | [10.1897/1551-5028(2001)020&lt;1951:tgshaa&gt;2.0.co;2](https://doi.org/10.1897/1551-5028(2001)020<1951:tgshaa>2.0.co;2) | [11521821](https://www.ncbi.nlm.nih.gov/pubmed/11521821) | metadata signals extractable PD data (EC50) |
| `Druart_2010.pdf` | Druart C et al., Towards the development of an embryotox…, Journal of hazardous materi… (2010) | pd | 5 | [10.1016/j.jhazmat.2010.07.099](https://doi.org/10.1016/j.jhazmat.2010.07.099) | [20828931](https://www.ncbi.nlm.nih.gov/pubmed/20828931) | metadata signals extractable PD data (EC50) |
| `Johnston_2017.pdf` | Johnston CU et al., Embryonic exposure to model naphthenic…, Chemosphere (2017) | pd | 5 | [10.1016/j.chemosphere.2016.11.156](https://doi.org/10.1016/j.chemosphere.2016.11.156) | [27932040](https://www.ncbi.nlm.nih.gov/pubmed/27932040) | metadata signals extractable PD data (EC50) |
| `Prosser_2017.pdf` | Prosser RS et al., Effects of the herbicide surfactant MON…, Environmental toxicology an… (2017) | pd | 5 | [10.1002/etc.3571](https://doi.org/10.1002/etc.3571) | [27474811](https://www.ncbi.nlm.nih.gov/pubmed/27474811) | metadata signals extractable PD data (EC50) |
| `Qu_2020.pdf` | Qu H et al., How microplastics affect chiral illicit…, Environment international (2020) | pd | 5 | [10.1016/j.envint.2020.105480](https://doi.org/10.1016/j.envint.2020.105480) | [31962271](https://www.ncbi.nlm.nih.gov/pubmed/31962271) | metadata signals extractable PD data (EC50) |
| `Yin_2025.pdf` | Yin HF et al., Time-course physiological and transcrip…, Environmental pollution (Ba… (2025) | pd | 5 | [10.1016/j.envpol.2025.126601](https://doi.org/10.1016/j.envpol.2025.126601) | [40472879](https://www.ncbi.nlm.nih.gov/pubmed/40472879) | metadata signals extractable PD data (EC50) |
| `de_2006.pdf` | de Vaufleury A et al., How terrestrial snails can be used in r…, Environmental toxicology an… (2006) | pd | 5 | [10.1897/04-560r.1](https://doi.org/10.1897/04-560r.1) | [16566165](https://www.ncbi.nlm.nih.gov/pubmed/16566165) | metadata signals extractable PD data (EC50) |
| `Barnes_1994.pdf` | Barnes S et al., Modulation of ionic currents by dopamin…, The Journal of experimental… (1994) | pd | 4 | [10.1242/jeb.189.1.37](https://doi.org/10.1242/jeb.189.1.37) | [7964386](https://www.ncbi.nlm.nih.gov/pubmed/7964386) | metadata signals extractable PD data (EC50) |
| `Baurand_2015.pdf` | Baurand PE et al., Genotoxicity assessment of pesticides o…, Journal of hazardous materi… (2015) | pd | 4 | [10.1016/j.jhazmat.2015.05.051](https://doi.org/10.1016/j.jhazmat.2015.05.051) | [26160746](https://www.ncbi.nlm.nih.gov/pubmed/26160746) | metadata signals extractable PD data (EC50) |
| `Belan_1994.pdf` | Belan PV et al., The effect of acetylcholine and seroton…, Cellular signalling (1994) | pd | 4 | [10.1016/0898-6568(94)90009-4](https://doi.org/10.1016/0898-6568(94)90009-4) | [7818991](https://www.ncbi.nlm.nih.gov/pubmed/7818991) | metadata signals extractable PD data (IC50) |
| `Blandl_1997.pdf` | Blandl T et al., Metal-ion-binding properties of synthet…, The Biochemical journal (1997) | pd | 4 | [10.1042/bj3280777](https://doi.org/10.1042/bj3280777) | [9396720](https://www.ncbi.nlm.nih.gov/pubmed/9396720) | metadata signals extractable PD data (EC50) |
| `Bogoeva_2008.pdf` | Bogoeva VP et al., Fluorescence study of steroid hormone b…, Steroids (2008) | pd | 4 | [10.1016/j.steroids.2008.04.003](https://doi.org/10.1016/j.steroids.2008.04.003) | [18501393](https://www.ncbi.nlm.nih.gov/pubmed/18501393) | metadata signals extractable PD data (sigmoid) |
| `Criado_2005.pdf` | Criado M et al., Mutations of a conserved lysine residue…, Molecular pharmacology (2005) | pd | 4 | [10.1124/mol.105.015446](https://doi.org/10.1124/mol.105.015446) | [16129734](https://www.ncbi.nlm.nih.gov/pubmed/16129734) | metadata signals extractable PD data (EC50) |
| `Csóti_2001.pdf` | Csóti T et al., pH-dependent actions of aluminum on vol…, Neurotoxicology (2001) | pd | 4 | [10.1016/s0161-813x(00)00006-1](https://doi.org/10.1016/s0161-813x(00)00006-1) | [11307846](https://www.ncbi.nlm.nih.gov/pubmed/11307846) | metadata signals extractable PD data (EC50) |
| `Degtiar_1991.pdf` | Degtiar' VE et al., [Effect of ammonium perchlorate on calc…, Neirofiziologiia = Neurophy… (1991) | pd | 4 |  | [1652106](https://www.ncbi.nlm.nih.gov/pubmed/1652106) | metadata signals extractable PD data (EC50) |
| `García_2009.pdf` | García T et al., Pharmacological effects of two cytolysi…, Journal of biosciences (2009) | pd | 4 | [10.1007/s12038-009-0103-6](https://doi.org/10.1007/s12038-009-0103-6) | [20093742](https://www.ncbi.nlm.nih.gov/pubmed/20093742) | metadata signals extractable PD data (EC50) |
| `Gerhardt_1997.pdf` | Gerhardt CC et al., Molecular cloning and pharmacological c…, Molecular pharmacology (1997) | pd | 4 | [10.1124/mol.51.2.293](https://doi.org/10.1124/mol.51.2.293) | [9203635](https://www.ncbi.nlm.nih.gov/pubmed/9203635) | metadata signals extractable PD data (EC50) |
| `Gonoi_1987.pdf` | Gonoi T et al., The Conus toxin geographutoxin IL disti…, The Journal of neuroscience… (1987) | pd | 4 | [10.1523/JNEUROSCI.07-06-01728.1987](https://doi.org/10.1523/JNEUROSCI.07-06-01728.1987) | [2439663](https://www.ncbi.nlm.nih.gov/pubmed/2439663) | metadata signals extractable PD data (concentration-effect) |
| `Liu_1991.pdf` | Liu GJ et al., APGW-amide as an inhibitory neurotransm…, Biochemical and biophysical… (1991) | pd | 4 | [10.1016/0006-291x(91)91943-7](https://doi.org/10.1016/0006-291x(91)91943-7) | [2043112](https://www.ncbi.nlm.nih.gov/pubmed/2043112) | metadata signals extractable PD data (Emax) |
| `Magoski_1995.pdf` | Magoski NS et al., Dopaminergic transmission between ident…, Journal of neurophysiology (1995) | pd | 4 | [10.1152/jn.1995.74.3.1287](https://doi.org/10.1152/jn.1995.74.3.1287) | [7500151](https://www.ncbi.nlm.nih.gov/pubmed/7500151) | metadata signals extractable PD data (IC50) |
| `Tallarico_2014.pdf` | Tallarico Lde F et al., Developmental toxicity, acute toxicity…, Ecotoxicology and environme… (2014) | pd | 4 | [10.1016/j.ecoenv.2014.09.005](https://doi.org/10.1016/j.ecoenv.2014.09.005) | [25259848](https://www.ncbi.nlm.nih.gov/pubmed/25259848) | metadata signals extractable PD data (EC50) |
| `Zhang_1997.pdf` | Zhang W et al., Pharmacologic characteristics of excita…, General pharmacology (1997) | pd | 4 | [10.1016/s0306-3623(96)00152-8](https://doi.org/10.1016/s0306-3623(96)00152-8) | [9112076](https://www.ncbi.nlm.nih.gov/pubmed/9112076) | metadata signals extractable PD data (Emax) |
| `Zhang_2020.pdf` | Zhang Q et al., [Acute toxicity of four heavy metal ion…, Zhongguo xue xi chong bing… (2020) | pd | 4 | [10.16250/j.32.1374.2019131](https://doi.org/10.16250/j.32.1374.2019131) | [32458609](https://www.ncbi.nlm.nih.gov/pubmed/32458609) | metadata signals extractable PD data (EC50) |
| `Zheng_2017.pdf` | Zheng S et al., Intoxication and biochemical responses…, Environmental science and p… (2017) | pd | 4 | [10.1007/s11356-016-7716-8](https://doi.org/10.1007/s11356-016-7716-8) | [27709428](https://www.ncbi.nlm.nih.gov/pubmed/27709428) | metadata signals extractable PD data (EC50) |
| `de-Carvalho_2022.pdf` | de-Carvalho RR et al., Evaluation of the developmental toxicit…, Journal of toxicology and e… (2022) | pd | 4 | [10.1080/15287394.2022.2089413](https://doi.org/10.1080/15287394.2022.2089413) | [35723169](https://www.ncbi.nlm.nih.gov/pubmed/35723169) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-14 14:20 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Abbas_2025 | not_relevant | 0 | 0 | The paper reports pesticide efficacy and genotoxicity in snails, not pharmacogenomic effects on PK/PD parameters. |
| popPK | Aguirre-Sierra_2011 | irrelevant | 0 | 0 | The study is a toxicology assessment of fluoride in snails, not a pharmacokinetic study of a drug. |
| popPK | Albuquerque_2008 | irrelevant | 0 | 0 | The paper is an ecological study on the distribution and feeding behavior of the snail species Achatina fulica, not a pharmacokinetic study of a drug. |
| popPK | Allamby_2026 | irrelevant | 0 | 0 | The study investigates microplastic accumulation and microbiome alterations in snails, not the pharmacokinetics of a drug. |
| popPK | Alonso_2023 | irrelevant | 0 | 0 | The paper is an ecotoxicology study assessing cadmium toxicity (LC50/EC50) in snails, not a pharmacokinetic study of a drug. |
| popPK | Alsallaq_2017 | irrelevant | 0 | 0 | The paper is a mathematical modeling study of schistosomiasis transmission and vaccine impact, not a pharmacokinetic study of a drug. |
| PGx | Aomatsu_2012 | not_relevant | 0 | 0 | The paper investigates the role of the Slug transcription factor in corneal wound healing and EMT, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Araújo_2012 | irrelevant | 0 | 0 | The study investigates the avoidance behavior of snails in contaminated sediment and does not report any pharmacokinetic parameters. |
| popPK | Asnicar_2026 | irrelevant | 0 | 0 | The paper is a toxicology study on marine organisms (including a snail species) regarding pesticide exposure, not a pharmacokinetic study of a drug. |
| PGx | Bai_2016 | not_relevant | 0 | 0 | The paper discusses the Hedgehog signaling pathway and EGFR-TKI resistance in lung cancer, but does not report pharmacogenomic effects on PK/PD parameters for the drug 'snail_unspecified'. |
| popPK | Bao_2017 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug BHX, not snail_unspecified. |
| popPK | Barnes_1994 | irrelevant | 0 | 0 | The paper is an electrophysiological study of dopamine's effect on ionic currents in a snail neuron, not a pharmacokinetic study of a drug. |
| popPK | Baurand_2015 | irrelevant | 0 | 0 | The study is a genotoxicity assessment of pesticides on snail embryos, not a pharmacokinetic study of a drug. |
| popPK | Baurand_2016 | irrelevant | 0 | 0 | The study investigates the toxicological effects of cadmium on snail embryos and gene expression, not the pharmacokinetics of a drug. |
| popPK | Bautista-García_2013 | irrelevant | 0 | 0 | The paper is a mechanistic study on podocyte dysfunction in mice using adriamycin, and "snail" refers to a transcription factor, not the drug snail_unspecified. |
| popPK | Bayne_1982 | irrelevant | 0 | 0 | The paper describes the immunobiology and pathogenicity of a bacterium in snails, not the pharmacokinetics of a drug. |
| PGx | Benton_2002 | not_relevant | 0 | 0 | The paper studies the effects of mercury contamination on snail genetics and DNA damage, not the pharmacokinetics or pharmacodynamics of a drug. |
| PGx | Bhuvanalakshmi_2015 | not_relevant | 0 | 0 | The paper investigates the effect of a protein (sFRP4) on glioma cells and drug sensitivity, not a pharmacogenomic effect of a gene variant on the PK/PD of a specific drug. |
| popPK | Bi_2021 | irrelevant | 0 | 0 | The paper is a review of tanshinone IIA, not a pharmacokinetic study of snail_unspecified. |
| PGx | Bizzarro_2015 | not_relevant | 0 | 0 | The paper investigates the role of Annexin A1 in zoledronic acid resistance in prostate cancer cells, not the pharmacogenomics of a drug named 'snail_unspecified'. |
| popPK | Blandl_1997 | irrelevant | 0 | 0 | no_text gate: only 54 chars of text extracted (&lt; 400) |
| popPK | Bogoeva_2008 | irrelevant | 0 | 0 | The paper studies the binding affinity of a snail lectin (HPA) to steroid hormones, not the pharmacokinetics of a drug in a subject. |
| popPK | Bonate_2018 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for praziquantel, not snail_unspecified. |
| popPK | Broni_2026 | irrelevant | 0 | 0 | The paper is a review on nanomedicine for colorectal cancer and does not report pharmacokinetic parameters for the drug snail_unspecified. |
| PGx | Buschauer_2018 | not_relevant | 0 | 0 | The paper investigates the effect of doxorubicin on HCC cell lines (phenotypic changes like SNAIL expression and resistance) but does not report a pharmacogenomic effect (gene variant/genotype) on PK or PD parameters. |
| popPK | Byers_2008 | irrelevant | 0 | 0 | The paper is an ecological study on trematode parasite prevalence in marine snails, not a pharmacokinetic study of a drug. |
| popPK | Capparelli_2017 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for auranofin, not snail_unspecified. |
| popPK | Carbone_2021 | irrelevant | 0 | 0 | The paper describes the synthesis and antiproliferative activity of topsentin analogs in cancer cell lines, with no pharmacokinetic data for snail_unspecified. |
| popPK | Cassini_2023 | irrelevant | 0 | 0 | The paper is a review of a parasitology congress and does not contain any pharmacokinetic data for snail_unspecified. |
| PGx | Cerón_2022 | not_relevant | 0 | 0 | The paper reports prognostic biomarkers in circulating tumor cells for DLBCL survival, not pharmacogenomic effects on the PK or PD of a specific drug. |
| popPK | Chai_2009 | irrelevant | 0 | 0 | The paper studies the expression of the transcription factor Snail in rat renal tissue, not the pharmacokinetics of a drug named snail_unspecified. |
| popPK | Chen_2025 | irrelevant | 0 | 0 | The study is a multi-omics pharmacological investigation of a botanical extract (Isodon lophanthoides) in a mouse liver fibrosis model, not a pharmacokinetic study of snail_unspecified. |
| popPK | Chen_2026 | irrelevant | 0 | 0 | The paper is an ecophysiological study on snail growth and survival, not a pharmacokinetic study of a drug. |
| popPK | Choi_2006 | irrelevant | 0 | 0 | The study investigates the trophic transfer of paralytic shellfish toxins (PSTs) in snails, not the pharmacokinetics of a drug named "snail_unspecified". |
| popPK | Coeurdassier_2001 | irrelevant | 0 | 0 | The study focuses on toxicology (LC50, EC50, AChE inhibition) and bioconcentration factors, not pharmacokinetic parameters like clearance or volume of distribution. |
| popPK | Coeurdassier_2002 | irrelevant | 0 | 0 | The study focuses on cadmium bioaccumulation and toxicology in snails, not the pharmacokinetics of a drug. |
| popPK | Coffeng_2024 | irrelevant | 0 | 0 | The paper is a mathematical modeling study on drug resistance in soil-transmitted helminths (Ascaris and Necator) and does not report pharmacokinetic parameters for the drug snail_unspecified. |
| popPK | Correia_2013 | irrelevant | 0 | 0 | The paper is an ecotoxicology study on the effects of cadmium on the feeding and survival of the freshwater snail *Theodoxus fluviatilis*, not a pharmacokinetic study of a drug. |
| popPK | Criado_2005 | irrelevant | 0 | 0 | The paper is a mechanistic electrophysiology study on nicotinic receptor mutations, not a pharmacokinetic study of a drug. |
| popPK | Csóti_2001 | irrelevant | 0 | 0 | no_text gate: only 86 chars of text extracted (&lt; 400) |
| popPK | Dametto_2025 | irrelevant | 0 | 0 | The paper describes the miRNA composition in snail hemolymph and is not a pharmacokinetic study. |
| popPK | Davran_2026 | irrelevant | 0 | 0 | The paper is a review of functional seafoods and marine bioactive compounds, not a pharmacokinetic study of the drug snail_unspecified. |
| popPK | Dawson_1983 | irrelevant | 0 | 0 | The paper describes oxygen binding kinetics to haemocyanin fragments in a snail, which is a physiological/biochemical study, not a pharmacokinetic study of a drug. |
| popPK | Degtiar_1991 | irrelevant | 0 | 0 | The study investigates the electrophysiological effects of ammonium perchlorate on snail neurons, not the pharmacokinetics of a drug in snails. |
| popPK | Devappa_2012 | irrelevant | 0 | 0 | The paper reports toxicity (EC50) of phorbol esters in snails, not the pharmacokinetics of a drug in snails. |
| popPK | Druart_2010 | irrelevant | 0 | 0 | The paper is an embryotoxicity bioassay study on snails, not a pharmacokinetic study of a drug. |
| popPK | Ducrot_2014 | irrelevant | 0 | 0 | The paper describes a reproductive toxicity test using snails as the test organism, not a pharmacokinetic study of a drug in snails. |
| popPK | Duft_2007 | irrelevant | 0 | 0 | The paper is a toxicological/ecological study on snails as test organisms for endocrine disruptors, not a pharmacokinetic study of a drug. |
| popPK | Dunn_1991 | irrelevant | 0 | 0 | The paper is an in-vitro immunological study on Schistosoma mansoni sporocysts and does not report pharmacokinetic parameters for a drug. |
| popPK | El-Gendy_2011 | irrelevant | 0 | 0 | The paper is an ecotoxicology study on snail feeding and growth, not a pharmacokinetic study of a drug. |
| popPK | El-Karim_2026 | irrelevant | 0 | 0 | The study investigates the antiparasitic efficacy of CGSPS18 in snails and mice, not the pharmacokinetics of a drug in snails. |
| popPK | El-Melegy_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of metformin, not snail_unspecified. |
| popPK | Eze_2026 | irrelevant | 0 | 0 | The study investigates the toxicity of the flame retardant TBBPA in snails, not the pharmacokinetics of the drug snail_unspecified. |
| popPK | Fan_2003 | irrelevant | 0 | 0 | The paper describes the purification and electrophysiological characterization of a conotoxin from a cone snail, not the pharmacokinetics of a drug. |
| popPK | Ferrer_2025 | irrelevant | 0 | 0 | The paper investigates the antioxidant and electrochemical properties of Oolong tea extracts and their potential anticancer mechanisms via in silico and in vitro assays, containing no pharmacokinetic data for snail_unspecified. |
| popPK | Frezzetti_2024 | irrelevant | 0 | 0 | The paper is an in-vitro study on gefitinib resistance in NSCLC cell lines and does not report pharmacokinetic parameters for snail_unspecified. |
| popPK | Fuso_2025 | irrelevant | 0 | 0 | The paper is a review of Tumor Treating Fields (TTFields) mechanisms and does not report pharmacokinetic parameters for snail_unspecified. |
| PGx | Galindo_2010 | not_relevant | 0 | 0 | The paper describes a genome scan for ecological speciation in snails and does not involve any drug or pharmacokinetic/pharmacodynamic parameters. |
| popPK | Garcia_2021 | irrelevant | 0 | 0 | The paper is an ecotoxicology study assessing the adverse effects of textile effluents and dye on aquatic organisms, not a pharmacokinetic study of a drug. |
| popPK | García_2009 | irrelevant | 0 | 0 | The paper describes the pharmacological effects of sea anemone cytolysins on snail neurons, not the pharmacokinetics of a drug in snails. |
| popPK | Ge_2026 | irrelevant | 0 | 0 | The paper describes a deep learning framework for designing conotoxin peptides and reports binding affinities (IC50, ΔΔG) and electrophysiological data, but contains no pharmacokinetic parameters (CL, V, ka, t1/2) for any drug. |
| popPK | Gerhardt_1997 | irrelevant | 0 | 0 | The paper describes the molecular cloning and pharmacological characterization of a receptor in a snail, not the pharmacokinetics of a drug. |
| popPK | Ghosh_2018 | irrelevant | 0 | 0 | The paper is a mechanistic study on age-related macular degeneration and EMT, not a pharmacokinetic study of snail_unspecified. |
| popPK | Giglio_2018 | irrelevant | 0 | 0 | The study investigates the physiological effects of snail egg fluid on mouse gut morphology and nutrient absorption, not the pharmacokinetics of a drug. |
| popPK | Gimbert_2006 | irrelevant | 0 | 0 | The study investigates the toxicokinetics of cadmium (Cd) in snails, not the pharmacokinetics of a drug named "snail_unspecified". |
| popPK | Gimbert_2008 | irrelevant | 0 | 0 | The study investigates the toxicokinetics of heavy metals (Cd, Pb, Zn) in snails, not the pharmacokinetics of a specific drug. |
| popPK | Ginex_2023 | irrelevant | 0 | 0 | The paper describes the physicochemical properties of chemical libraries (MBC and ECBL) for drug discovery and does not report pharmacokinetic parameters for the specific drug snail_unspecified. |
| PGx | Gottardi_2018 | not_relevant | 0 | 0 | The paper investigates the effect of azole fungicides on CYP450 inhibition in various species, not the effect of a gene variant on the PK/PD of a specific drug. |
| PGx | Greimann_2020 | not_relevant | 0 | 0 | The paper studies mitochondrial function and performance traits in snails, not the pharmacokinetics or pharmacodynamics of a drug. |
| PGx | Guo_2017 | not_relevant | 0 | 0 | The paper investigates the effect of a protein (ALR) on drug transporters in cancer cells, not a human genetic variant affecting the PK/PD of a drug. |
| popPK | Gupta_2012 | irrelevant | 0 | 0 | The paper describes the isolation of cellulose-degrading bacteria from snails and other invertebrates, not the pharmacokinetics of a drug. |
| popPK | Hao_2026 | irrelevant | 0 | 0 | The study is a toxicological investigation of PFOA and PET microplastics in a snail, not a pharmacokinetic study of a drug. |
| popPK | Herman_2024 | irrelevant | 0 | 0 | The paper is a study on the biological activities (antimicrobial, antioxidant, cytotoxic) and composition of snail mucus and eggs, not a pharmacokinetic study of a drug. |
| popPK | Hermann_2020 | irrelevant | 0 | 0 | The study investigates neuronal efflux transporters in snails using a fluorescent probe, not the pharmacokinetics of a specific drug. |
| popPK | Hernández-Sámano_2022 | irrelevant | 0 | 0 | The paper describes the pharmacological activity of a conotoxin peptide on nicotinic acetylcholine receptors, not the pharmacokinetics of a drug. |
| popPK | Hilali_1985 | irrelevant | 0 | 0 | The paper is an ecological study on snail populations and aquatic vegetation, not a pharmacokinetic study of a drug. |
| popPK | Hoang_2008 | irrelevant | 0 | 0 | The study investigates copper uptake in snails, not the pharmacokinetics of a drug named snail_unspecified. |
| popPK | Hsieh_2025 | irrelevant | 0 | 0 | The paper studies the mechanism of action of olivomycin A in renal cancer cells, not the pharmacokinetics of snail_unspecified. |
| PGx | Huang_2021 | not_relevant | 0 | 0 | The paper describes natural shell color polymorphism and melanin synthesis in snails, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Huang_2026 | irrelevant | 0 | 0 | The study investigates the toxicological and metabolomic effects of microplastics on snails, not the pharmacokinetics of a drug. |
| popPK | Iacovidou_2026 | irrelevant | 0 | 0 | The study focuses on the clinical efficacy and epidemiological determinants of praziquantel treatment, not on the pharmacokinetic parameters of snail_unspecified. |
| popPK | Ikemoto_1988 | irrelevant | 0 | 0 | The paper describes electrophysiological kinetics of acetylcholine-induced chloride currents in snail neurons, not the pharmacokinetic disposition of a drug. |
| popPK | Ilyaskina_2025 | irrelevant | 0 | 0 | The study is an ecotoxicological investigation of fluoxetine's effects on snail behavior and metabolism, not a pharmacokinetic study reporting disposition parameters for the snail. |
| popPK | Jahnsen-Guzmán_2022 | irrelevant | 0 | 0 | The paper is an ecological study on mussels and snails, not a pharmacokinetic study of a drug. |
| popPK | Jain_2000 | irrelevant | 0 | 0 | The paper is a review of ziconotide (a cone snail peptide) for pain management and does not report quantitative pharmacokinetic parameters for a drug named "snail_unspecified". |
| popPK | Jeziorski_2000 | irrelevant | 0 | 0 | The paper describes the cloning and electrophysiological characterization of a sodium channel in a snail, not the pharmacokinetics of a drug. |
| popPK | Jiang_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of CGF (Cyanidin-3-O-glucoside-ferulic acid), not snail_unspecified. |
| popPK | Jin_2017 | irrelevant | 0 | 0 | The paper describes the structure and biological activity of a conotoxin peptide, not the pharmacokinetics of a drug named snail_unspecified. |
| popPK | Johnston_2017 | irrelevant | 0 | 0 | The study focuses on the toxicity and embryonic development of naphthenic acids in snails, not the pharmacokinetics of a drug. |
| PGx | Kato_2020 | not_relevant | 0 | 0 | The paper studies the effect of BET inhibitors on the side population phenotype in cancer cells, not the pharmacogenomics of a drug named 'snail_unspecified'. |
| PGx | Katoh_2006 | not_relevant | 0 | 0 | The paper discusses WNT/FGF signaling pathways and SNAIL protein regulation in cancer, not the pharmacokinetics or pharmacodynamics of a drug named snail_unspecified. |
| popPK | Kern_2007 | irrelevant | 0 | 0 | The study reports pharmacokinetics for the peptide drug Contulakin-G (CGX-1160), not for the snail itself or a drug named "snail_unspecified". |
| popPK | Kiburg_1996 | irrelevant | 0 | 0 | The study is an ultrastructural investigation of neurotoxicity in snails, not a pharmacokinetic study, and reports no disposition parameters. |
| popPK | Klotz_2006 | irrelevant | 0 | 0 | The paper is a review of ziconotide (a peptide derived from a snail toxin) and does not report pharmacokinetic parameters for the drug "snail_unspecified". |
| popPK | Kudo_2014 | irrelevant | 0 | 0 | The paper reports in-vitro pharmacological activity (EC50) of tetrodotoxin analogues, not pharmacokinetic parameters for snail_unspecified. |
| popPK | Kuo_2024 | irrelevant | 0 | 0 | The paper models the transmission dynamics of Schistosoma japonicum, not the pharmacokinetics of a drug. |
| PGx | Lee_2014 | not_relevant | 0 | 0 | The paper investigates the role of SOX2 in cancer stem cell biology and mentions snail downregulation as a mechanism of invasion, but it does not report a pharmacogenomic effect on the PK or PD of a drug named 'snail_unspecified'. |
| PGx | Lee_2025 | not_relevant | 0 | 0 | The paper investigates the toxicological effects of PHMG-p on cell signaling and EMT, not the pharmacogenomics of a drug named snail_unspecified. |
| popPK | Li_2009 | irrelevant | 0 | 0 | The paper reports acute toxicity (LC50/EC50) of PFOS and PFOA in aquatic snails and plants, not pharmacokinetic parameters for a drug. |
| PGx | Li_2016 | not_relevant | 0 | 0 | The paper investigates the mechanism of areca nut-induced oral cancer and stemness, not the pharmacogenomics of a drug named 'snail_unspecified'. |
| popPK | Liebsch_1990 | irrelevant | 0 | 0 | The study investigates glucose tolerance in snails, not the pharmacokinetics of the drug snail_unspecified. |
| popPK | Liu_1991 | irrelevant | 0 | 0 | The paper describes the neurophysiological mechanism of a peptide in a snail, not the pharmacokinetics of a drug. |
| popPK | Liu_1993 | irrelevant | 0 | 0 | The paper describes the neurophysiological effects of a peptide (achatin-I) on snail neurons, not the pharmacokinetics of a drug. |
| PGx | Liu_2021 | not_relevant | 0 | 0 | The paper investigates cisplatin resistance in ovarian cancer cells, not the pharmacokinetics or pharmacodynamics of a drug named 'snail_unspecified'. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The paper is an ecotoxicological study on triclosan in snails, not a pharmacokinetic study of a drug. |
| PGx | Lotfy_2011 | not_relevant | 0 | 0 | The paper discusses the genotyping of Schistosoma parasites in snails, not the pharmacogenomics of a drug's PK/PD parameters. |
| popPK | Lucaciu_2026 | irrelevant | 0 | 0 | The paper is a narrative review on breast cancer mechanisms (aromatase/HDAC) and does not contain pharmacokinetic data for snail_unspecified. |
| PGx | Luo_2013 | not_relevant | 0 | 0 | The paper discusses molecular markers in nasopharyngeal carcinoma and does not report pharmacogenomic effects on PK/PD parameters for any drug. |
| popPK | Magoski_1995 | irrelevant | 0 | 0 | The paper investigates dopaminergic neurotransmission in a snail, not the pharmacokinetics of a drug. |
| popPK | Manríquez_2021 | irrelevant | 0 | 0 | The paper is an ecological study on mussels and predator cues, not a pharmacokinetic study of a drug. |
| popPK | Manríquez_2023 | irrelevant | 0 | 0 | The paper is an ecological study on mussels and predator cues, not a pharmacokinetic study of a drug. |
| popPK | Mansvelder_1996 | irrelevant | 0 | 0 | The paper is an electrophysiology study of calcium channels in rat pituitary cells and does not report pharmacokinetic parameters for snail_unspecified. |
| PGx | Mao_2021 | not_relevant | 0 | 0 | The paper investigates the role of decorin deficiency in colon cancer metastasis and EMT, not the pharmacogenomics of a drug named 'snail_unspecified'. |
| popPK | Mashaal_2025 | irrelevant | 0 | 0 | The study focuses on the toxicological and immunological effects of Illicium verum on snails, not the pharmacokinetics of a drug named snail_unspecified. |
| PGx | Matsusaka_2016 | not_relevant | 0 | 0 | The paper reports a pharmacogenomic association with clinical survival outcomes (PFS/OS) in cancer patients, not a change in a pharmacokinetic or pharmacodynamic parameter of the drug 'snail_unspecified'. |
| popPK | McKenzie_1995 | irrelevant | 0 | 0 | The study investigates the mechanism of general anaesthetics on nicotinic receptors in snails, not the pharmacokinetics of a drug. |
| popPK | McPhail_2025 | irrelevant | 0 | 0 | The paper is an ecological study on trematode infection prevalence in snails, not a pharmacokinetic study of a drug. |
| popPK | Mesa_2018 | irrelevant | 0 | 0 | The study focuses on the ecotoxicology of moxidectin in aquatic invertebrates (including a snail species) and does not report pharmacokinetic parameters for the drug snail_unspecified. |
| popPK | Mian_2024 | irrelevant | 0 | 0 | The paper focuses on the antiparasitic efficacy and sedative side effects of meclonazepam derivatives in mice, not on the pharmacokinetic parameters of the drug 'snail_unspecified'. |
| popPK | Muller_1994 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of neurotoxicity in snails, not a pharmacokinetic study reporting disposition parameters for snail_unspecified. |
| popPK | Mumuni_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of insulin delivered via nanoparticles, where snail mucin is used as a formulation excipient rather than the subject drug. |
| popPK | Murai_2026 | irrelevant | 0 | 0 | The paper is an ecological study on crayfish predation of snails, not a pharmacokinetic study of a drug. |
| popPK | Muñoz-Valdés_2026 | irrelevant | 0 | 0 | The paper studies ecological non-consumptive effects in a gastropod, not the pharmacokinetics of a drug. |
| popPK | Möbus_2025 | irrelevant | 0 | 0 | The paper is an in-vitro transcriptomic study of endothelial cells exposed to bleomycin and TGF-beta, containing no pharmacokinetic parameters for snail_unspecified. |
| popPK | Nagavally_2021 | irrelevant | 0 | 0 | The study investigates the nephroprotective effects of chrysin on cyclosporine A-induced fibrosis and does not report pharmacokinetic parameters for snail_unspecified. |
| PGx | Ndombi_2026 | not_relevant | 0 | 0 | The paper reports in vitro drug susceptibility of the parasite (Schistosoma) to Praziquantel, not a pharmacogenomic effect on the host's PK or PD parameters. |
| popPK | Nesić_1992 | irrelevant | 0 | 0 | The paper describes electrophysiological properties of dopamine-induced currents in snail neurons, not the pharmacokinetics of a drug. |
| popPK | Nong_2025 | irrelevant | 0 | 0 | The paper describes the synthesis and antibacterial activity of tetracoordinate boron compounds, not the pharmacokinetics of snail_unspecified. |
| popPK | Norton_2017 | irrelevant | 0 | 0 | The paper is a review of peptide toxins from various sources (cone snails, etc.) and does not report quantitative pharmacokinetic parameters for a specific drug named 'snail_unspecified'. |
| popPK | Núñez_1994 | irrelevant | 0 | 0 | The paper describes an in vitro immunological study of bacterial clearance by snail haemocytes, not the pharmacokinetics of a drug. |
| popPK | Núñez_1997 | irrelevant | 0 | 0 | The paper is an immunological study on trematode-snail interactions and haemocyte activity, not a pharmacokinetic study of a drug. |
| popPK | Ojara_2023 | irrelevant | 0 | 0 | The paper is a systematic review of lactation pharmacokinetics for drugs treating malaria, tuberculosis, and NTDs, and does not report PK parameters for the specific drug 'snail_unspecified'. |
| popPK | Oliveira-Filho_2010 | irrelevant | 0 | 0 | The study is a toxicology assessment of molluscicides on snail embryos, not a pharmacokinetic study of a drug. |
| popPK | Owojori_2022 | irrelevant | 0 | 0 | The paper is an ecotoxicology study assessing metal toxicity and accumulation in snails, not a pharmacokinetic study of a drug. |
| popPK | Pandey_2025 | irrelevant | 0 | 0 | The paper is a review of shikonin's anticancer mechanisms and does not report quantitative pharmacokinetic parameters (CL, V, etc.) for snail_unspecified. |
| popPK | Pedder_1999 | irrelevant | 0 | 0 | The study investigates the pharmacological actions of neuropeptides on snail neurons (in vitro electrophysiology) and does not report pharmacokinetic parameters for a drug. |
| popPK | Peigneur_2021 | irrelevant | 0 | 0 | The paper describes the design of sodium channel inhibitors and their in vitro/in vivo activity, but does not report pharmacokinetic parameters for a drug named "snail_unspecified". |
| popPK | Pennance_2025 | irrelevant | 0 | 0 | The paper is a study on gene expression in snails and does not report pharmacokinetic parameters for a drug. |
| popPK | Pennance_2025_2 | irrelevant | 0 | 0 | The paper is a study on gene expression in snails and does not report pharmacokinetic parameters for a drug. |
| PGx | Phiboonchaiyanan_2016 | not_relevant | 0 | 0 | The paper investigates the effect of ciprofloxacin on cancer stem cell phenotypes in lung cancer cells, not the pharmacokinetics or pharmacodynamics of a drug called 'snail_unspecified'. |
| PGx | Polonio-Alcalá_2021 | not_relevant | 0 | 0 | The paper focuses on 3D cell culture models for lung cancer stem cells and does not report pharmacogenomic effects on PK/PD parameters for the drug snail_unspecified. |
| popPK | Portet_2018 | irrelevant | 0 | 0 | The paper describes the immunological function of a protein (BgTEP) in a snail and contains no pharmacokinetic data for any drug. |
| popPK | Priyadarsinee_2026 | irrelevant | 0 | 0 | The paper is a review of AI-driven peptide therapeutics and databases, containing no pharmacokinetic data for snail_unspecified. |
| popPK | Prosser_2017 | irrelevant | 0 | 0 | The study is an ecotoxicology investigation of a herbicide surfactant on snails, not a pharmacokinetic study of a drug. |
| popPK | Pérez-Ruiz_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the DNA aptamer apMNKQ2, not the drug snail_unspecified. |
| PGx | Qiao_2011 | not_relevant | 0 | 0 | The paper investigates BMP-4 induced EMT and stem cell phenotypes in oral cancer cells, not the pharmacogenomics of a drug named snail_unspecified. |
| popPK | Qu_2020 | irrelevant | 0 | 0 | The study investigates the environmental fate and toxicity of methamphetamine in aquatic organisms, not the pharmacokinetics of snail_unspecified. |
| popPK | Rabia_2025 | irrelevant | 0 | 0 | The study investigates the toxicology and bioaccumulation of cadmium sulfide nanoparticles in snails, not the pharmacokinetics of a drug. |
| popPK | Rapozzi_2013 | irrelevant | 0 | 0 | The paper studies photodynamic therapy mechanisms in cancer cells and mice, and "Snail" refers to a transcription factor, not the drug snail_unspecified. |
| popPK | Rasool_2026 | irrelevant | 0 | 0 | The paper is a mechanistic study of IL-11/STAT3 signaling in esophageal cancer and contains no pharmacokinetic data for snail_unspecified. |
| popPK | Riedemann-Saldivia_2022 | irrelevant | 0 | 0 | The paper studies ecological non-consumptive effects of a snail on a mussel, not the pharmacokinetics of a drug. |
| popPK | Roach_2012 | irrelevant | 0 | 0 | The paper reports bioassay potency (EC50) and stability of Jatropha phorbol esters, not pharmacokinetic parameters for a drug. |
| popPK | Russo_2011 | irrelevant | 0 | 0 | The paper studies the immune system of land snails (Cornu aspersum) and does not report pharmacokinetic parameters for a drug. |
| popPK | Salice_2002 | irrelevant | 0 | 0 | The paper studies cadmium toxicity and parasite resistance in snails, not the pharmacokinetics of a drug. |
| PGx | Schäfer_2022 | not_relevant | 0 | 0 | The paper studies plant microbiota and herbivory resistance, not pharmacogenomics or drug PK/PD parameters. |
| popPK | Scutt_2015 | irrelevant | 0 | 0 | The paper is a neurophysiological study on ion channel mechanisms in snail neurons, not a pharmacokinetic study of a drug. |
| PGx | Serova_2010 | not_relevant | 0 | 0 | The paper investigates resistance to enzastaurin in colon cancer cells, not the pharmacokinetics or pharmacodynamics of a drug named 'snail_unspecified'. |
| popPK | Sharbrough_2018 | irrelevant | 0 | 0 | The paper is an evolutionary biology study on mutation clearance in snails, not a pharmacokinetic study. |
| PGx | Sharma_2026 | not_relevant | 0 | 0 | The paper reports the pharmacological effects of a CDK7/9 inhibitor on cancer cells and does not investigate the impact of any gene variant or genotype on the drug's pharmacokinetic or pharmacodynamic parameters. |
| PGx | Shen_2022 | not_relevant | 0 | 0 | The paper investigates paclitaxel resistance in cancer cells and mentions the protein Snail, but does not report pharmacogenomic effects on PK/PD parameters for a drug named 'snail_unspecified'. |
| popPK | Shi_2024 | irrelevant | 0 | 0 | The paper is a microbiome study on gut bacteria assembly in freshwater snails and contains no pharmacokinetic data or parameters for any drug. |
| popPK | Siddiqui_2003 | irrelevant | 0 | 0 | The paper is an immunology study on Schistosoma mansoni vaccine candidates in mice and does not report pharmacokinetic parameters for snail_unspecified. |
| PGx | Simphor_2024 | not_relevant | 0 | 0 | The paper investigates host-parasite compatibility in snails using transcriptomics and metabolomics, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Singer_2025 | irrelevant | 0 | 0 | The paper is a mathematical modeling study of schistosomiasis transmission dynamics and drug efficacy, not a pharmacokinetic study, and contains no PK parameters for the drug. |
| popPK | Skliarov_1989 | irrelevant | 0 | 0 | The paper describes pharmacological receptor binding (Hill coefficients) in mollusk neurons, not the pharmacokinetic disposition of a drug. |
| popPK | Smith_2002 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics (antinociception) and in-vitro mechanism (substance P release) of AM336, not its pharmacokinetic parameters. |
| popPK | Sohel_2024 | irrelevant | 0 | 0 | The paper is a review of Biochanin A's anticancer mechanisms and does not report quantitative pharmacokinetic parameters for snail_unspecified. |
| popPK | Southgate_1976 | irrelevant | 0 | 0 | The paper is an epidemiological and parasitological study on Schistosoma hybridization in humans and snail hosts, containing no pharmacokinetic data for any drug. |
| popPK | Souza-Silva_2023 | irrelevant | 0 | 0 | The study is a toxicological evaluation of Tenofovir in a snail, not a pharmacokinetic study reporting disposition parameters for the drug snail_unspecified. |
| PGx | Stone_2002 | not_relevant | 0 | 0 | The paper discusses evolutionary biology and speciation in snails, not pharmacogenomics or drug pharmacokinetics/pharmacodynamics. |
| popPK | Stubblefield_2020 | irrelevant | 0 | 0 | The paper reports acute and chronic toxicity data (LC50, EC10) for cobalt in various aquatic species, not pharmacokinetic parameters for a drug. |
| popPK | Sun_2020 | irrelevant | 0 | 0 | The paper is an ecotoxicology study on the effects of enrofloxacin and triclosan on aquatic invertebrates, not a pharmacokinetic study of a drug named snail_unspecified. |
| popPK | Szatkowski_1989 | irrelevant | 0 | 0 | The paper investigates intracellular buffering mechanisms in snail neurons, not the pharmacokinetics of a drug. |
| popPK | Talath_2026 | irrelevant | 0 | 0 | The paper is a review of natural supplements in breast cancer and does not report pharmacokinetic parameters for snail_unspecified. |
| popPK | Tallarico_2014 | irrelevant | 0 | 0 | The paper describes ecotoxicological testing (LC50/EC50) in snails, not the pharmacokinetics of a drug. |
| popPK | Tallarico_2024 | irrelevant | 0 | 0 | The paper is an ecotoxicology study reporting LC50/EC50 values for sodium dodecyl sulfate (SDS) in snails, not a pharmacokinetic study of a drug. |
| popPK | Thanomsit_2024 | irrelevant | 0 | 0 | The study is a toxicological assessment of a herbicide on snail embryos using imaging, not a pharmacokinetic study of a drug. |
| popPK | Trenfield_2016 | irrelevant | 0 | 0 | The paper is a chronic toxicity study on a snail species (Nassarius dorsatus) assessing the effects of heavy metals, not a pharmacokinetic study of a drug. |
| popPK | Tumusiime_2024 | irrelevant | 0 | 0 | The paper is a citizen science study on snail population monitoring for disease control, not a pharmacokinetic study of a drug. |
| popPK | Vavoulis_2007 | irrelevant | 0 | 0 | The paper describes a computational model of a snail neural circuit (central pattern generator) and contains no pharmacokinetic data for any drug. |
| popPK | Venkatraman_2023 | irrelevant | 0 | 0 | The paper describes a machine learning tool for bioactivity prediction and contains no pharmacokinetic data for snail_unspecified. |
| PGx | Vishnoi_2016 | not_relevant | 0 | 0 | The paper investigates the role of HPV oncoproteins in EMT and chemoresistance in cervical cancer cells, not the pharmacogenomics of a drug named 'snail_unspecified'. |
| PGx | Wang_2020 | not_relevant | 0 | 0 | The paper investigates the role of the Snail transcription factor in regulating ABCB1 expression and chemoresistance in colorectal cancer, not the effect of a specific gene variant on the pharmacokinetics or pharmacodynamics of a drug named 'snail_unspecified'. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | The paper is a review of silibinin's mechanisms in cancer, not a pharmacokinetic study of snail_unspecified. |
| popPK | Xiao_2018 | irrelevant | 0 | 0 | The paper is an in vitro mechanistic study on zinc's effect on tight junctions, where "snail" refers to a transcriptional repressor protein, not the drug snail_unspecified. |
| popPK | Xu_2016 | irrelevant | 0 | 0 | The paper studies the gene/protein "Snail" in the context of renal fibrosis, not the pharmacokinetics of a drug named "snail_unspecified". |
| popPK | Yasuraoka_1989 | irrelevant | 0 | 0 | The paper is an epidemiological study on schistosomiasis and snail control, not a pharmacokinetic study of a drug. |
| popPK | Yin_2025 | irrelevant | 0 | 0 | no_text gate: only 173 chars of text extracted (&lt; 400) |
| PGx | Yoshida_2006 | not_relevant | 0 | 0 | The paper describes the isolation and characterization of neural crest-derived stem cells in the cornea and does not involve pharmacokinetics, pharmacodynamics, or pharmacogenomics of any drug. |
| popPK | Yoshino_1982 | irrelevant | 0 | 0 | The study investigates the cellular mechanism of lectin (Con A) clearance from snail hemocyte membranes, not the pharmacokinetic disposition of a drug. |
| PGx | Yuan_2024 | not_relevant | 0 | 0 | The paper investigates physiological and transcriptomic responses to starvation stress in snails, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Zaiki_2026 | irrelevant | 0 | 0 | The paper describes a nanomedicine for lung cancer and does not report pharmacokinetic parameters for the drug snail_unspecified. |
| popPK | Zang_2026 | irrelevant | 0 | 0 | The paper is a review on viral pathogens and lung fibrosis, containing no pharmacokinetic data for snail_unspecified. |
| popPK | Zhang_1997 | irrelevant | 0 | 0 | The paper describes pharmacological receptor characteristics in a snail neuron, not the pharmacokinetics of a drug. |
| popPK | Zhang_2011 | irrelevant | 0 | 0 | The paper is a mechanistic cell biology study on p53 and EMT in MCF-10A cells, containing no pharmacokinetic data for snail_unspecified. |
| PGx | Zhang_2011 | not_relevant | 0 | 0 | The paper investigates the role of mutant p53 in cell polarity and EMT in MCF-10A cells, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Zhang_2012 | irrelevant | 0 | 0 | The study investigates the environmental fate of ceria nanoparticles in an ecosystem where snails are organisms, not the subject drug. |
| PGx | Zhang_2013 | not_relevant | 0 | 0 | The paper reports on drug synergy and mechanism of action in cancer models, not on pharmacogenomic effects of gene variants on PK/PD parameters. |
| popPK | Zhang_2020 | irrelevant | 0 | 0 | The paper reports acute toxicity (LC50/EC50) of heavy metals to snails, not pharmacokinetic parameters for a drug. |
| PGx | Zhang_2025 | not_relevant | 0 | 0 | The paper investigates the effect of soil warming on antibiotic resistance in the gut microbiome of snails, not the effect of human gene variants on the pharmacokinetics or pharmacodynamics of a drug. |
| PGx | Zhao_2016 | not_relevant | 0 | 0 | The paper investigates the role of the SNAI2 gene in cancer biology and multidrug resistance mechanisms, not the pharmacogenomics of a drug named 'snail_unspecified'. |
| popPK | Zheng_2017 | irrelevant | 0 | 0 | The study is an acute toxicity assessment of ethylbenzene in snails, not a pharmacokinetic study of a drug. |
| PGx | Zheng_2019 | not_relevant | 0 | 0 | The paper investigates the effect of IL-6 on thyroid cancer cell proliferation and EMT markers, not the pharmacogenomics of a drug. |
| popPK | Zhi_2020 | irrelevant | 0 | 0 | The paper is an ecological study on the effects of snail density on macrophytes, not a pharmacokinetic study of a drug. |
| PGx | Zhou_2004 | not_relevant | 0 | 0 | The paper describes the biological regulation of the Snail transcription factor by GSK-3beta in the context of EMT, not the pharmacokinetics or pharmacodynamics of a drug. |
| PGx | da_2023 | not_relevant | 0 | 0 | The paper investigates the role of ABC transporters in epithelial-mesenchymal transition and multidrug resistance, not the pharmacokinetics or pharmacodynamics of a specific drug named 'snail_unspecified' (Snail is a transcription factor, not a drug). |
| popPK | de-Carvalho_2022 | irrelevant | 0 | 0 | The study is an ecotoxicology/developmental toxicity assay measuring lethality and teratogenicity, not a pharmacokinetic study reporting disposition parameters. |
| popPK | de_2006 | irrelevant | 0 | 0 | The paper is an ecotoxicology study on snails as test organisms, not a pharmacokinetic study of a drug. |
| popPK | van_1983 | irrelevant | 0 | 0 | The paper describes immunological defense mechanisms (clearance of bacteria) in snails, not the pharmacokinetics of a drug. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsnail_unspecified%5D&amp;body=Drug%3A%20snail_unspecified%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_snail_unspecified%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
