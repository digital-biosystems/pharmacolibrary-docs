<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Catfish&quot;}]"></div>

# Catfish

- **generic name:** Catfish
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14758](https://go.drugbank.com/drugs/DB14758) · **PubChem:** none
- **groups:** approved

## About

**Description.** Catfish (unspecified) allergenic extract is used in allergenic testing.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB14758">DrugBank DB14758</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (fish), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">fish</span> | [Whyte_2000_EROD](drugs/drug_catfish/pd_Whyte_2000_EROD.md) | EROD activity ← catfish · stimulation effect | — | Whyte JJ et al., Ethoxyresorufin-O-deethylase (EROD) act…, Critical reviews in toxicol… (2000) | [10.1080/10408440091159239](https://doi.org/10.1080/10408440091159239) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-11 16:40 | 7:29 | 0/0/0 | 1/0/0 | 0/0/0 | 494,165/23,452 | einfracz / qwen3.8-27b | 11 | 10/0 | 11/0 | 0 |

## Coverage

- **PubMed hits:** 251 matched, 169 returned
- **screened:** 12  ·  **relevant:** 2
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_11 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Setser_1985.pdf` | Setser MD, Pharmacokinetics of gentamicin in chann…, American journal of veterin… (1985) | popPK | 10 |  | [4083592](https://pubmed.ncbi.nlm.nih.gov/4083592) | The study reports quantitative PK parameters (half-life, beta elimination rate constant, and bioavailability) for gentamicin in channel catfish. |
| `Jia_2024.pdf` | Jia B et al., Enrofloxacin pharmacokinetics in yellow…, Journal of veterinary pharm… (2024) | popPK | 9 | [10.1111/jvp.13425](https://doi.org/10.1111/jvp.13425) | [38189474](https://pubmed.ncbi.nlm.nih.gov/38189474) | The paper is a direct PK study for yellow catfish, but it reports half-lives and AUCs for the metabolite (ciprofloxacin) and plasma concentrations, without reporting the specific volume (V), clearance (CL), or absorption rate (ka) values required for a full compartmental parameter extraction. |
| `Andrieu_2015.pdf` | Andrieu M et al., Ecological risk assessment of the antib…, Chemosphere (2015) | pd | 5 | [10.1016/j.chemosphere.2014.06.062](https://doi.org/10.1016/j.chemosphere.2014.06.062) | [25063964](https://www.ncbi.nlm.nih.gov/pubmed/25063964) | metadata signals extractable PD data (EC50) |
| `Akintunde_2021.pdf` | Akintunde JK et al., Egg case concentrate of Mantis religios…, Journal of food biochemistry (2021) | pd | 4 | [10.1111/jfbc.13287](https://doi.org/10.1111/jfbc.13287) | [32510650](https://www.ncbi.nlm.nih.gov/pubmed/32510650) | metadata signals extractable PD data (EC50) |
| `Danulat_1990.pdf` | Danulat E et al., Norepinephrine: a potent activator of g…, General and comparative end… (1990) | pd | 4 | [10.1016/0016-6480(90)90042-k](https://doi.org/10.1016/0016-6480(90)90042-k) | [1970544](https://www.ncbi.nlm.nih.gov/pubmed/1970544) | metadata signals extractable PD data (EC50) |
| `Dixon_1993.pdf` | Dixon DB et al., L-glutamate suppresses HVA calcium curr…, Neuron (1993) | pd | 4 | [10.1016/0896-6273(93)90183-r](https://doi.org/10.1016/0896-6273(93)90183-r) | [8102533](https://www.ncbi.nlm.nih.gov/pubmed/8102533) | metadata signals extractable PD data (EC50) |
| `Dong_1995.pdf` | Dong CJ et al., Zinc downmodulates thf GABAc receptor c…, Journal of neurophysiology (1995) | pd | 4 | [10.1152/jn.1995.73.2.916](https://doi.org/10.1152/jn.1995.73.2.916) | [7760150](https://www.ncbi.nlm.nih.gov/pubmed/7760150) | metadata signals extractable PD data (EC50) |
| `Hoosein_1987.pdf` | Hoosein NM et al., Biological activities of catfish glucag…, Biochemical and biophysical… (1987) | pd | 4 | [10.1016/0006-291x(87)90633-4](https://doi.org/10.1016/0006-291x(87)90633-4) | [3030323](https://www.ncbi.nlm.nih.gov/pubmed/3030323) | metadata signals extractable PD data (EC50) |
| `Kalinoski_1989.pdf` | Kalinoski DL et al., Specific L-arginine taste receptor site…, Brain research (1989) | pd | 4 | [10.1016/0006-8993(89)90705-1](https://doi.org/10.1016/0006-8993(89)90705-1) | [2545299](https://www.ncbi.nlm.nih.gov/pubmed/2545299) | metadata signals extractable PD data (IC50) |
| `Kaneda_1997.pdf` | Kaneda M et al., Modulation of GABAC response by Ca2+ an…, The Journal of general phys… (1997) | pd | 4 | [10.1085/jgp.110.6.741](https://doi.org/10.1085/jgp.110.6.741) | [9382900](https://www.ncbi.nlm.nih.gov/pubmed/9382900) | metadata signals extractable PD data (EC50) |
| `Poder_1991.pdf` | Poder TC et al., Contraction of reptile, amphibian, and…, Canadian journal of physiol… (1991) | pd | 4 | [10.1139/y91-032](https://doi.org/10.1139/y91-032) | [2054735](https://www.ncbi.nlm.nih.gov/pubmed/2054735) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-11 16:39 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ahmed_2026 | irrelevant | 0 | 0 | The paper is an ecotoxicology study on algal sensitivity to copper, not a pharmacokinetic study of catfish. |
| popPK | Akintunde_2021 | irrelevant | 0 | 0 | The study examines the effect of a dietary supplement on cadmium accumulation in catfish, not the pharmacokinetics of a drug. |
| popPK | Al-Hassan_2024 | irrelevant | 0 | 0 | The paper studies the in vitro pharmacological effects of cholesterol derivatives derived from catfish skin on human neutrophils, not the pharmacokinetics of a drug. |
| popPK | Alabssawy_2024 | irrelevant | 0 | 0 | The paper investigates the antimicrobial and anticancer properties of silver nanoparticles synthesized from catfish mucus, not the pharmacokinetics of a drug named catfish. |
| popPK | Alavi_1993 | irrelevant | 0 | 0 | no_text gate: only 84 chars of text extracted (&lt; 400) |
| popPK | Andrieu_2015 | irrelevant | 0 | 0 | The paper is an ecological risk assessment of the antibiotic enrofloxacin in the environment, not a pharmacokinetic study of the drug catfish. |
| popPK | Auddy_1994 | irrelevant | 0 | 0 | The paper investigates the pharmacological actions and toxicity of catfish venom, not the pharmacokinetics of a drug administered to catfish. |
| popPK | Barot_2008 | irrelevant | 0 | 0 | The paper uses "catFISH" as an acronym for a fluorescence in situ hybridization technique to study amygdala neurons, not the drug catfish. |
| popPK | Barot_2009 | irrelevant | 0 | 0 | The paper studies fear conditioning using a technique called "catFISH" (cellular compartmental analysis of temporal gene transcription by fluorescence in situ hybridization), not the drug catfish. |
| popPK | Barron_1991 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of chlorpyrifos in catfish, whereas the target drug is catfish (which is the subject/animal, not the substance). |
| popPK | Barron_2000 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the radioisotope (65)Zinc, not the drug catfish. |
| popPK | Belden_2005 | irrelevant | 0 | 0 | The study measures the toxicokinetics of the environmental contaminant RDX in channel catfish, not the pharmacokinetics of a drug called "catfish". |
| popPK | Bilodeau_2003 | irrelevant | 0 | 0 | no_text gate: only 155 chars of text extracted (&lt; 400) |
| PGx | Bledsoe_2018 | not_relevant | 0 | 0 | The paper investigates the influence of host genetics on gut microbiota composition in catfish, not pharmacokinetic or pharmacodynamic effects of a specific drug. |
| popPK | Bubalo_2015 | irrelevant | 0 | 0 | This study is a cytotoxicity/QSTR analysis of ionic liquids using a catfish cell line, containing no pharmacokinetic parameters for the drug catfish. |
| popPK | Busby_2002 | irrelevant | 0 | 0 | The paper reports pharmacological effects (glycogenolysis/gluconeogenesis) and a degradation half-life of the probe drug PGE2, not the population pharmacokinetic parameters (CL, V, etc.) of the drug catfish. |
| popPK | Cai_1996 | irrelevant | 0 | 0 | The paper is a nutrition study on methionine requirements in channel catfish, not a pharmacokinetic study of a drug. |
| popPK | Caprio_1989 | irrelevant | 0 | 0 | The study reports olfactory sensory physiology (electro-olfactograms) in channel catfish, not pharmacokinetic parameters for the drug catfish (which does not exist; "catfish" here refers to the animal subject). |
| PGx | Chaube_2021 | not_relevant | 0 | 0 | The paper focuses on the cloning and expression of CYP genes in catfish, not on the impact of genetic variants on pharmacokinetic or pharmacodynamic parameters of a specific drug. |
| popPK | Chawla_2004 | irrelevant | 0 | 0 | The paper describes "3D-catFISH," a software tool for 3D image analysis of gene expression in the brain, and does not study the pharmacokinetics of a drug named catfish. |
| popPK | Chen_2022 | irrelevant | 0 | 0 | The study investigates the protective effect of cinnamaldehyde on catfish infected with bacteria, focusing on survival, immunity, and microbiota, not the pharmacokinetics of catfish as a drug. |
| popPK | Christensen_1976 | irrelevant | 0 | 0 | The study investigates in vitro enzyme kinetics of carbonic anhydrase, not the pharmacokinetics of a drug. |
| popPK | Chung_2011 | irrelevant | 0 | 0 | The paper is a neuroscience study on amygdalar neurons and learning, not a pharmacokinetic study of a drug named catfish. |
| popPK | Dahiya_2021 | irrelevant | 0 | 0 | The paper is a mechanistic immunology study of catfish macrophages, not a pharmacokinetic study, and does not report any disposition parameters for the drug catfish. |
| popPK | Danulat_1990 | irrelevant | 0 | 0 | The study is a mechanistic in-vitro analysis of norepinephrine's effect on carbohydrate metabolism in rockfish hepatocytes and does not report pharmacokinetic parameters for the drug catfish. |
| popPK | Davis_2006 | irrelevant | 0 | 0 | The study focuses on cortisol pharmacokinetics in catfish as the animal subject, not the pharmacokinetics of a drug called "catfish" in a human or animal subject. |
| popPK | Desgranges_2010 | irrelevant | 0 | 0 | The paper investigates odor-taste association learning in rats using catFISH (a fluorescence in situ hybridization technique) to detect Arc mRNA expression, containing no pharmacokinetic parameters. |
| popPK | Dixon_1993 | irrelevant | 0 | 0 | The study is a mechanistic electrophysiology paper investigating calcium currents and intracellular pH in catfish cells, not a pharmacokinetic study of a drug. |
| popPK | Dong_1995 | irrelevant | 0 | 0 | The paper is an in-vitro electrophysiology study on GABAC receptors in catfish retina, not a pharmacokinetic study. |
| popPK | EFSA_2020 | irrelevant | 0 | 0 | The paper evaluates perfluoroalkyl substances (PFASs) in food, not the drug catfish, and contains no pharmacokinetic parameters for catfish. |
| popPK | EFSA_2021 | irrelevant | 0 | 0 | The paper is a risk assessment for hexabromocyclododecane (a flame retardant contaminant), not a study of the drug catfish, and contains no pharmacokinetic parameters. |
| popPK | EFSA_2024 | irrelevant | 0 | 0 | The paper is a risk assessment for tetrabromobisphenol A (TBBPA) in food, not a pharmacokinetic study of the drug catfish. |
| popPK | EFSA_2024_2 | irrelevant | 0 | 0 | The paper is a toxicological risk assessment of polybrominated diphenyl ethers (PBDEs) in food, not a pharmacokinetic study of a drug named "catfish". |
| PGx | Erickson_2023 | not_relevant | 0 | 0 | The paper analyzes the bacterial genomics and antimicrobial resistance of pathogens in catfish, not pharmacogenomics affecting drug PK/PD parameters in the fish host. |
| popPK | García-López_2009 | irrelevant | 0 | 0 | This is a reproductive physiology study focusing on gonadotropin receptors and steroidogenesis in African catfish, containing no pharmacokinetic parameters. |
| popPK | Gaunt_2012 | irrelevant | 0 | 0 | The study investigates florfenicol pharmacokinetics in catfish, whereas the target drug is "catfish" (which is not a drug); the drug administered is florfenicol. |
| popPK | Glenney_2006 | irrelevant | 0 | 0 | The study investigates the fate of fluorescent microspheres (not the drug catfish) in channel catfish and does not report pharmacokinetic parameters for a drug. |
| popPK | Gomaa_2025 | irrelevant | 0 | 0 | The paper is an immunology study on gene expression in channel catfish, not a pharmacokinetic study for a drug. |
| popPK | Gomez_2010 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ibuprofen, norethindrone, and propranolol in fish tissues, not the drug catfish (which is the animal species, not a pharmaceutical agent). |
| popPK | Grondel_1989 | irrelevant | 0 | 0 | The study reports pharmacokinetics for oxytetracycline, not the drug catfish. |
| popPK | Guan_2025 | irrelevant | 0 | 0 | This is a transcriptomic study of heat stress in catfish, containing no pharmacokinetic parameters for the drug "catfish" (which is likely a user error for a specific pharmaceutical agent, or a confusion of the animal species name with a drug name). |
| popPK | Haynes_1985 | irrelevant | 0 | 0 | The study investigates electrophysiology in catfish cones and does not report pharmacokinetic parameters for a drug. |
| popPK | Haynes_1990 | irrelevant | 0 | 0 | The paper reports single-channel conductance and kinetics of cGMP-activated channels in catfish retinal cones, not pharmacokinetic parameters. |
| popPK | Haynes_1997 | irrelevant | 0 | 0 | The paper studies electrophysiological properties of ion channels in catfish photoreceptors, not the pharmacokinetics of a drug named catfish. |
| popPK | Hoosein_1987 | irrelevant | 0 | 0 | The study investigates the biological activity and receptor binding of catfish glucagon, not the pharmacokinetic disposition of a drug. |
| popPK | Huang_2026 | irrelevant | 0 | 0 | The paper focuses on the immunological effects of Vitamin D3 in catfish, not the pharmacokinetics of the drug "catfish" or any other subject drug. |
| popPK | Jemal_2010 | irrelevant | 0 | 0 | The study measures DNA adduct formation (genotoxicity/toxicity) in channel catfish exposed to ethylene dichloride, not the pharmacokinetics of a drug administered to catfish. |
| popPK | Jia_2024 | relevant | 9 | 2 | The paper is a direct PK study for yellow catfish, but it reports half-lives and AUCs for the metabolite (ciprofloxacin) and plasma concentrations, without reporting the specific volume (V), clearance (CL), or absorption rate (ka) values required for a full compartmental parameter extraction. |
| popPK | Kahn_1987 | irrelevant | 0 | 0 | The study concerns the bioaccumulation of the radioactive isotope 32P (phosphorus) in catfish, not the pharmacokinetics of a drug named "catfish". |
| popPK | Kalinoski_1989 | irrelevant | 0 | 0 | The paper describes biochemical binding kinetics of L-arginine taste receptors in catfish tissue, which is a mechanistic/receptor study, not a pharmacokinetic disposition study of a drug. |
| popPK | Kaneda_1997 | irrelevant | 0 | 0 | The paper describes electrophysiological modulation of GABA receptors in catfish retina, which is not a pharmacokinetic study and does not report disposition parameters for a drug. |
| popPK | Karami_2011 | irrelevant | 0 | 0 | The study reports toxicological biomarkers (EROD, GST, biliary concentrations) for benzo[a]pyrene in catfish, not pharmacokinetic disposition parameters (CL, V, ka, etc.) for a drug. |
| popPK | Karami_2012 | irrelevant | 0 | 0 | The paper is an ecotoxicology study using African catfish as test subjects to evaluate biomarkers for benzo[a]pyrene exposure, not a pharmacokinetic study of the drug "catfish" (a non-existent drug entity, likely a placeholder or error in the prompt's target, but the study itself does not report PK parameters for any drug). |
| popPK | Kim_2006 | irrelevant | 0 | 0 | The drug enrofloxacin is not catfish; catfish is the subject species, not the drug of interest. |
| popPK | Kleinow_1988 | irrelevant | 0 | 0 | The paper studies sulfadimethoxine in rainbow trout, mentioning catfish only as a comparator for protein binding and distribution, not as the subject species. |
| popPK | Kramer_1992 | irrelevant | 0 | 0 | The paper is a study on ion channel electrophysiology in olfactory neurons, not a pharmacokinetic study of a drug. |
| popPK | Legate_2001 | irrelevant | 0 | 0 | The study investigates glucose tolerance and transport kinetics in fish, not the pharmacokinetics of the drug catfish. |
| popPK | Li_2015 | irrelevant | 0 | 0 | The paper investigates the genetic expression of the enzyme cathepsin B in channel catfish following bacterial infection, which is an immunology study and does not involve pharmacokinetic parameters for a drug. |
| popPK | Li_2025 | irrelevant | 0 | 0 | The study is a transcriptomic and metabolomic analysis of acute ammonia stress in yellow catfish, reporting no pharmacokinetic parameters (CL, V, t1/2) for any drug. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The study is a metagenomic analysis of gut microbiome and resistome changes, not a pharmacokinetic study, and reports no quantitative PK parameters (e.g., CL, V, ka). |
| PGx | Lim_2022 | not_relevant | 0 | 0 | The paper identifies and characterizes ABC transporter genes in catfish but does not report any pharmacogenomic effects on PK/PD parameters for any drug. |
| PGx | Liu_2013 | not_relevant | 0 | 0 | The paper focuses on the genomic identification and phylogenetic classification of ABC transporter genes in catfish, without reporting any experimental data on how specific genetic variants affect pharmacokinetic or pharmacodynamic parameters. |
| PGx | Luo_2024 | not_relevant | 0 | 0 | The paper analyzes transcriptomics related to growth rates in channel catfish and does not involve drug pharmacokinetics or pharmacodynamics. |
| popPK | Manna_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of oxytetracycline, not the drug "catfish" (which appears to be a typo in the prompt instructions or a confusion with the subject animal, but "catfish" is not a drug). |
| popPK | Masango_2008 | irrelevant | 0 | 0 | The study is a toxicology investigation of microcystin-LR using catfish hepatocytes in vitro, not a pharmacokinetic study, and reports no disposition parameters like clearance or volume. |
| popPK | Mathew_2025 | irrelevant | 0 | 0 | The study investigates dietary supplementation effects on growth and physiology in catfish, not the pharmacokinetics of a drug. |
| popPK | Michel_1990 | irrelevant | 0 | 0 | The study is about the pharmacokinetics of the drug sulphadimethoxine in channel catfish, not the drug catfish. |
| popPK | Miryala_2026 | irrelevant | 0 | 0 | The paper investigates transcriptomic immune responses to a vaccine in channel catfish and does not report any pharmacokinetic parameters. |
| popPK | Nagai_1985 | irrelevant | 0 | 0 | The paper investigates electrophysiology and neurotransmitter mechanisms in catfish electroreceptors, not the pharmacokinetics of a drug. |
| popPK | Nouws_1988 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ciprofloxacin in African catfish, not the pharmacokinetics of the drug catfish (which is a fish species, not a standard drug name in this context). |
| popPK | Okella_2022 | irrelevant | 0 | 0 | The paper reports in silico ADMET profiling and in vitro antibacterial activity of antimicrobial peptides derived from catfish, not pharmacokinetic disposition parameters (CL, V, etc.) for a drug in a biological subject. |
| popPK | Park_2006 | irrelevant | 1 | 1 | The study measures pharmacokinetic parameters for florfenicol in catfish, not for catfish as the drug substance itself. |
| popPK | Plakas_1988 | irrelevant | 1 | 0 | The paper reports pharmacokinetic parameters for the antibiotic tetracycline in catfish, not for a drug named catfish. |
| popPK | Plakas_1990 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of benzoic acid (a model compound/probe drug) in channel catfish, not the pharmacokinetics of the drug "catfish". |
| popPK | Plakas_1991 | irrelevant | 0 | 0 | The paper reports the pharmacokinetics of aflatoxin B1 in channel catfish, not the pharmacokinetics of a drug named catfish. |
| popPK | Plakas_1992 | irrelevant | 2 | 2 | The study investigates the pharmacokinetics of phenol red in channel catfish, which contradicts the requirement for catfish to be the subject drug. |
| popPK | Plakas_1994 | irrelevant | 0 | 0 | The paper studies furazolidone in catfish (the species is catfish), but catfish is not the drug being modeled for PK parameters; catfish is the subject species, not the drug substance. |
| popPK | Plakas_1998 | irrelevant | 0 | 0 | The study reports pharmacokinetics for the drugs acriflavine and proflavine in channel catfish (the animal subject), not for the drug catfish. |
| popPK | Poapolathep_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the antibiotic oxytetracycline (OTC) in catfish, not for a drug named "catfish". |
| popPK | Poder_1991 | irrelevant | 0 | 0 | This is a pharmacodynamics study measuring vascular contraction (EC50) of catfish blood vessels, not a pharmacokinetic study of a drug in catfish. |
| popPK | Pucca_2025 | irrelevant | 0 | 0 | The paper is a review of antimicrobial toxins from frogs and toads, not a pharmacokinetic study of catfish. |
| popPK | Radošević_2013 | irrelevant | 0 | 0 | The paper is an in vitro cytotoxicity study of ionic liquids in catfish cells, not a pharmacokinetic study of the drug catfish. |
| popPK | Rahman_2024 | irrelevant | 0 | 0 | The paper is a fisheries stock assessment studying the growth and mortality of the fish species *Mystus gulio* (catfish), not the pharmacokinetics of a drug. |
| popPK | Rathod_2026 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of clotrimazole in catfish, whereas the target drug for extraction is catfish itself. |
| popPK | Restrepo_1993 | irrelevant | 0 | 0 | The study investigates olfactory signal transduction and second messenger formation in catfish, not the pharmacokinetics of a drug. |
| popPK | Rios-Herrera_2021 | irrelevant | 0 | 0 | The paper describes in-vitro enzymatic hydrolysis and antioxidant properties of fish protein, containing no pharmacokinetic data or parameters. |
| popPK | Rolf_1986 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of gentamicin in catfish, not the pharmacokinetics of the drug "catfish" (which is not a pharmaceutical drug but a fish species). |
| popPK | Ronner_1984 | irrelevant | 0 | 0 | The study investigates the glucose-dependent release of insulin and somatostatin from catfish pancreatic tissue in vitro, which is an endocrine/physiological mechanism study, not a pharmacokinetic study of an exogenous drug. |
| popPK | Rubin_1999 | irrelevant | 0 | 0 | The paper describes receptor binding and functional activity of a zebrafish PTH receptor in COS-7 cells, not the pharmacokinetics of a drug named catfish. |
| popPK | Russo_2009 | irrelevant | 0 | 0 | The study focuses on the immunological response (macrophage activity) of catfish to *Edwardsiella ictaluri* infection and vaccination, not the pharmacokinetics of a drug. |
| popPK | Schlenk_1995 | irrelevant | 1 | 1 | The study investigates the pharmacokinetics of aldicarb in catfish, not the pharmacokinetics of a drug named catfish. |
| popPK | Schmill_2023 | irrelevant | 0 | 0 | The paper describes a neuroscience imaging technique called catFISH (compartment analysis of temporal activity by fluorescence in-situ hybridization) in mice, not the pharmacokinetics of a drug named catfish. |
| popPK | Schrader_2013 | irrelevant | 0 | 0 | The study evaluates the antibacterial activity of chemical compounds against a bacterium affecting catfish, rather than measuring the pharmacokinetics of the drug catfish. |
| popPK | Schrader_2015 | irrelevant | 0 | 0 | The study evaluates antibacterial activity of plant metabolites, not the pharmacokinetics of catfish. |
| popPK | Schrader_2016 | irrelevant | 0 | 0 | The study evaluates antimicrobial activity (MIC/IC50) of plant extracts against bacteria, not the pharmacokinetics of a drug. |
| popPK | Schultz_1996 | irrelevant | 0 | 0 | The paper reports toxicokinetics for mercury and cadmium, not for the drug catfish. |
| popPK | Sherwani_2008 | irrelevant | 0 | 0 | The paper reports physiological data (enzyme activity, hormone levels) in catfish as the experimental animal, not pharmacokinetic parameters for a drug named "catfish" or for a drug in a cat. |
| popPK | Shoemaker_2012 | irrelevant | 0 | 0 | The study examines parasitism, hematology, and bacterial load in channel catfish, containing no pharmacokinetic data for the drug "catfish". |
| popPK | Stehly_1992 | irrelevant | 0 | 0 | The study examines the pharmacokinetics of 1-naphthol in channel catfish, not the pharmacokinetics of a drug named "catfish." |
| popPK | Su_2020 | irrelevant | 0 | 0 | The study measures glucose pharmacokinetics in Chinese longsnout catfish as a subject species, not the pharmacokinetics of the drug "catfish". |
| popPK | Sun_2024 | irrelevant | 0 | 0 | This is a mechanistic in-vitro study on enzyme kinetics (G6PD) in catfish, not a pharmacokinetic study of a drug. |
| popPK | Takahashi_1995 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiological investigation of GABA transporters in catfish retinal cells, not a pharmacokinetic study of a drug subject. |
| popPK | Tan_2008 | irrelevant | 0 | 0 | The study is an in vitro cytotoxicity assessment of heavy metals in fish cell lines and contains no pharmacokinetic parameters for the drug catfish. |
| popPK | Tan_2011 | irrelevant | 0 | 0 | The study evaluates the antibacterial activity of lycorine analogues against *Flavobacterium columnare* and does not report pharmacokinetic parameters for the drug catfish. |
| popPK | Tan_2015 | irrelevant | 0 | 0 | The paper investigates the antibacterial activity of flavonoids against *Flavobacterium columnare* in channel catfish, containing no pharmacokinetic or population-PK data. |
| popPK | Thompson_2000 | irrelevant | 0 | 0 | This is an endocrine disruption/toxicology study measuring vitellogenin induction in fish, not a pharmacokinetic study for a drug named catfish. |
| PGx | Topic_2012 | not_relevant | 0 | 0 | The study examines the effect of oxytetracycline on CYP enzyme activity across fish species, not the effect of a specific gene variant or genotype on a pharmacokinetic or pharmacodynamic parameter. |
| PGx | Tran_2023 | not_relevant | 0 | 0 | The paper reports genetic association with growth traits in catfish, not the effect of a gene variant on the pharmacokinetic or pharmacodynamic parameters of a drug. |
| popPK | Uesaka_1995 | irrelevant | 0 | 0 | The paper describes the isolation and structural characterization of peptides in goldfish, not a pharmacokinetic study of the drug catfish (which is likely a mislabeling of "clonidine" or a similar drug, or simply "catfish" referring to the animal subject, but the text shows no PK parameters like CL, V, ka, or half-life). |
| popPK | Venugopalan_1995 | irrelevant | 0 | 0 | The study is a pharmacological examination of neurotransmitters in catfish intestine, not a pharmacokinetic study of a drug, and catfish is the experimental animal model rather than the subject drug. |
| popPK | Vervarcke_2005 | irrelevant | 0 | 0 | The study investigates mucosal immune response to a bacterial vaccine in African catfish, not the pharmacokinetics of a drug named catfish. |
| popPK | Vinh_2025 | irrelevant | 2 | 8 | The study measures pharmacokinetic parameters (ka, Cmax, AUC) for the drug Doxycycline in catfish, not for a drug named "catfish." |
| popPK | Walker_1994 | irrelevant | 0 | 0 | The paper evaluates immunoassay methods for detecting sulfadimethoxine residues in catfish muscle and does not report any pharmacokinetic parameters such as clearance, volume of distribution, or half-life. |
| popPK | Wang_2016 | irrelevant | 0 | 0 | The paper focuses on the identification and immune function of a galectin protein (PfGAL9) in yellow catfish, not the pharmacokinetics of a drug. |
| popPK | Whyte_2000 | irrelevant | 0 | 0 | This is a review of EROD enzyme activity as a biomarker in fish, not a study of the pharmacokinetics of the drug catfish. |
| popPK | Woodburn_2008 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of hexachlorobenzene (HCB) in channel catfish, whereas the target drug is 'catfish' (which is not a drug); HCB is the subject compound, not the drug named in the prompt. |
| PGx | Wu_2016 | not_relevant | 0 | 0 | The study investigates the role of the JAK-STAT pathway in leptin-regulated lipid metabolism in catfish, which is a physiological/endocrinological study, not a pharmacogenomic analysis of a drug's PK or PD parameters influenced by genetic variants. |
| PGx | Wu_2026 | not_relevant | 0 | 0 | The paper studies genetic basis of hypoxia tolerance in catfish, not the effect of gene variants on the pharmacokinetics or pharmacodynamics of a specific drug. |
| PGx | Xie_2026 | not_relevant | 0 | 0 | The paper focuses on population genetics and conservation of helmet catfish, not pharmacogenomics or drug PK/PD parameters. |
| popPK | Xu_2020 | irrelevant | 2 | 10 | The study reports quantitative pharmacokinetic parameters for doxycycline, not the drug catfish. |
| popPK | Xu_2021 | irrelevant | 2 | 8 | The study reports pharmacokinetic parameters for doxycycline in yellow catfish, which is a different drug than the target compound "catfish" (likely a typo for a human drug in the prompt or a confused instruction, but strictly following the rule that the subject drug must be "catfish" and the species must be human/animal, this is a study of a drug IN a fish, not the drug "catfish"). However, if "catfish" in the prompt implies the species and the drug is the subject, the prompt asks for PK of "catfish" as the *drug*. Since "catfish" is not a drug, this is likely a negative case for a different drug. Wait, re-reading the prompt: "screen... for extraction of... parameters for the drug catfish". "Catfish" is not a drug. It is a fish. The paper is about Doxycycline in Yellow Catfish. Therefore, the drug is Doxycycline, not Catfish. The prompt likely has a placeholder error or "catfish" is the specific drug name in a different context, but here it clearly refers to the fish species in the title. Assuming the query is for a drug named "catfish", this paper is about Doxycycline. Thus, it is a DIFFERENT drug. |
| popPK | Xu_2022 | irrelevant | 2 | 8 | The study reports pharmacokinetic parameters for sulfadiazine in channel catfish, not for a drug named "catfish". |
| popPK | Xu_2023 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for sulfadiazine in channel catfish, but the prompt specifies the target drug is "catfish" (the drug itself), not a study of a drug in catfish (the animal). |
| PGx | Yang_2023 | not_relevant | 0 | 0 | The paper discusses genetic adaptations for fin shape and metabolic responses in catfish, not pharmacogenomics. |
| popPK | Yu_2023 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug norfloxacin in catfish, not for the drug catfish. |
| popPK | Yuandani_2021 | irrelevant | 0 | 0 | This is a review of immunomodulatory effects of Curcuma species and does not report pharmacokinetic parameters for the drug catfish. |
| popPK | Zeng_2016 | irrelevant | 0 | 0 | The paper describes a microbial virulence study in channel catfish and does not report any pharmacokinetic parameters for a drug. |
| popPK | Zhang_2012 | irrelevant | 0 | 0 | The study reports toxicity (LC50/EC50) data for cadmium in catfish, not pharmacokinetic parameters for a drug. |
| PGx | Zhang_2022 | not_relevant | 0 | 0 | The paper discusses mycotoxin metabolism and microbiota interactions, but does not report any gene-variant-dependent effects on pharmacokinetic or pharmacodynamic parameters in catfish. |
| popPK | Zhou_2020 | irrelevant | 0 | 0 | The paper investigates bacterial virulence and vaccine potential in catfish hosts, containing no pharmacokinetic data for any drug. |
| popPK | Zhu_2013 | irrelevant | 0 | 0 | The study is about the establishment of a fish cell line and contains no pharmacokinetic data. |
| popPK | unknown_2018 | irrelevant | 0 | 0 | The paper is a review of a parasitology workshop regarding Acanthocephalan parasites and contains no pharmacokinetic data for the drug catfish. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcatfish%5D&amp;body=Drug%3A%20catfish%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_catfish%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
