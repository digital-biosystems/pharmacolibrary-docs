<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Channel catfish&quot;}]"></div>

# Channel catfish

- **generic name:** Channel catfish
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15548](https://go.drugbank.com/drugs/DB15548) · **PubChem:** none
- **groups:** approved

## About

**Description.** Channel catfish allergenic extract is used in allergenic testing.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB15548">DrugBank DB15548</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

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
| 2026-12-11 16:54 | 13:49 | 0/0/0 | 0/0/0 | 0/0/0 | 559,360/23,512 | einfracz / qwen3.8-27b | 14 | 4/9 | 14/0 | 0 |

## Coverage

- **PubMed hits:** 222 matched, 150 returned
- **screened:** 20  ·  **relevant:** 8
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_16 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Barron_2000.pdf` | Barron MG et al., Pharmacokinetics of intravascularly adm…, Ecotoxicology and environme… (2000) | popPK | 10 | [10.1006/eesa.1999.1861](https://doi.org/10.1006/eesa.1999.1861) | [10702351](https://pubmed.ncbi.nlm.nih.gov/10702351) | The paper reports a two-compartment PK model for zinc in channel catfish with quantitative half-lives provided in the text, though specific clearance and volume values are not explicitly listed. |
| `Michel_1990.pdf` | Michel CM et al., Pharmacokinetics of sulphadimethoxine i…, Xenobiotica; the fate of fo… (1990) | popPK | 10 | [10.3109/00498259009046628](https://doi.org/10.3109/00498259009046628) | [2075749](https://pubmed.ncbi.nlm.nih.gov/2075749) | The paper reports quantitative pharmacokinetic parameters (clearance, half-lives, bioavailability) for sulphadimethoxine in channel catfish, including specific numeric values for half-lives and clearance rates directly in the text. |
| `Plakas_1988.pdf` | Plakas SM et al., Disposition and bioavailability of 3H-t…, Xenobiotica; the fate of fo… (1988) | popPK | 10 | [10.3109/00498258809055139](https://doi.org/10.3109/00498258809055139) | [3354235](https://pubmed.ncbi.nlm.nih.gov/3354235) | The study reports quantitative PK parameters (half-lives, protein binding, bioavailability) for channel catfish, although specific clearance (CL) and volume (V) values are not explicitly listed in the text. |
| `Plakas_1994.pdf` | Plakas SM et al., Furazolidone disposition after intravas…, Xenobiotica; the fate of fo… (1994) | popPK | 10 | [10.3109/00498259409038669](https://doi.org/10.3109/00498259409038669) | [7701851](https://pubmed.ncbi.nlm.nih.gov/7701851) | The paper reports specific quantitative pharmacokinetic parameters including clearance (1901 ml/h/kg) and half-life (0.27 h) for the drug in the channel catfish. |
| `Setser_1985.pdf` | Setser MD, Pharmacokinetics of gentamicin in chann…, American journal of veterin… (1985) | popPK | 10 |  | [4083592](https://pubmed.ncbi.nlm.nih.gov/4083592) | The study reports quantitative pharmacokinetic parameters (half-life, beta, bioavailability) for gentamicin in channel catfish, with numeric values directly present in the text. |
| `Xu_2023.pdf` | Xu N et al., The plasma and tissue kinetics of sulfa…, Journal of veterinary pharm… (2023) | popPK | 10 | [10.1111/jvp.13114](https://doi.org/10.1111/jvp.13114) | [36691843](https://pubmed.ncbi.nlm.nih.gov/36691843) | The study reports quantitative PK parameters (V_F, Cl_F, half-lives) for sulfadiazine (channel_catfish) in catfish, with numeric values explicitly provided in the text. |
| `Andrieu_2015.pdf` | Andrieu M et al., Ecological risk assessment of the antib…, Chemosphere (2015) | pd | 5 | [10.1016/j.chemosphere.2014.06.062](https://doi.org/10.1016/j.chemosphere.2014.06.062) | [25063964](https://www.ncbi.nlm.nih.gov/pubmed/25063964) | metadata signals extractable PD data (EC50) |
| `Akintunde_2021.pdf` | Akintunde JK et al., Egg case concentrate of Mantis religios…, Journal of food biochemistry (2021) | pd | 4 | [10.1111/jfbc.13287](https://doi.org/10.1111/jfbc.13287) | [32510650](https://www.ncbi.nlm.nih.gov/pubmed/32510650) | metadata signals extractable PD data (EC50) |
| `Danulat_1990.pdf` | Danulat E et al., Norepinephrine: a potent activator of g…, General and comparative end… (1990) | pd | 4 | [10.1016/0016-6480(90)90042-k](https://doi.org/10.1016/0016-6480(90)90042-k) | [1970544](https://www.ncbi.nlm.nih.gov/pubmed/1970544) | metadata signals extractable PD data (EC50) |
| `Dixon_1993.pdf` | Dixon DB et al., L-glutamate suppresses HVA calcium curr…, Neuron (1993) | pd | 4 | [10.1016/0896-6273(93)90183-r](https://doi.org/10.1016/0896-6273(93)90183-r) | [8102533](https://www.ncbi.nlm.nih.gov/pubmed/8102533) | metadata signals extractable PD data (EC50) |
| `Dong_1995.pdf` | Dong CJ et al., Zinc downmodulates thf GABAc receptor c…, Journal of neurophysiology (1995) | pd | 4 | [10.1152/jn.1995.73.2.916](https://doi.org/10.1152/jn.1995.73.2.916) | [7760150](https://www.ncbi.nlm.nih.gov/pubmed/7760150) | metadata signals extractable PD data (EC50) |
| `Hoosein_1987.pdf` | Hoosein NM et al., Biological activities of catfish glucag…, Biochemical and biophysical… (1987) | pd | 4 | [10.1016/0006-291x(87)90633-4](https://doi.org/10.1016/0006-291x(87)90633-4) | [3030323](https://www.ncbi.nlm.nih.gov/pubmed/3030323) | metadata signals extractable PD data (EC50) |
| `Kalinoski_1989.pdf` | Kalinoski DL et al., Specific L-arginine taste receptor site…, Brain research (1989) | pd | 4 | [10.1016/0006-8993(89)90705-1](https://doi.org/10.1016/0006-8993(89)90705-1) | [2545299](https://www.ncbi.nlm.nih.gov/pubmed/2545299) | metadata signals extractable PD data (IC50) |
| `Kaneda_1997.pdf` | Kaneda M et al., Modulation of GABAC response by Ca2+ an…, The Journal of general phys… (1997) | pd | 4 | [10.1085/jgp.110.6.741](https://doi.org/10.1085/jgp.110.6.741) | [9382900](https://www.ncbi.nlm.nih.gov/pubmed/9382900) | metadata signals extractable PD data (EC50) |
| `Mahmoodani_2014.pdf` | Mahmoodani F et al., ACE inhibitory activity of pangasius ca…, Journal of food science and… (2014) | pd | 4 | [10.1007/s13197-012-0742-8](https://doi.org/10.1007/s13197-012-0742-8) | [25190839](https://www.ncbi.nlm.nih.gov/pubmed/25190839) | metadata signals extractable PD data (IC50) |
| `Poder_1991.pdf` | Poder TC et al., Contraction of reptile, amphibian, and…, Canadian journal of physiol… (1991) | pd | 4 | [10.1139/y91-032](https://doi.org/10.1139/y91-032) | [2054735](https://www.ncbi.nlm.nih.gov/pubmed/2054735) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-11 16:53 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Aboubakr_2019 | irrelevant | 0 | 10 | The study reports pharmacokinetic parameters for danofloxacin in catfish, but the target drug is channel_catfish. |
| popPK | Ahmed_2026 | irrelevant | 0 | 0 | The study investigates the ecotoxicology of copper on algae and cyanobacteria in aquaculture ponds, not the pharmacokinetics of channel catfish. |
| popPK | Aker_2008 | irrelevant | 0 | 0 | The paper is a toxicology study on blue catfish exposing them to malathion and malaoxon, reporting LC50 and IC50 values rather than pharmacokinetic parameters (CL, V, t1/2) for channel catfish. |
| popPK | Akintunde_2021 | irrelevant | 0 | 0 | The study investigates cadmium accumulation and oxidative stress in African catfish, not the pharmacokinetics of the drug channel_catfish. |
| popPK | Al-Hassan_2024 | irrelevant | 0 | 0 | The paper investigates in vitro pharmacological mechanisms (calcium response, NETs) of cholesterol derivatives in human neutrophils, not the population pharmacokinetics of channel_catfish. |
| popPK | Alavi_1993 | irrelevant | 0 | 0 | no_text gate: only 84 chars of text extracted (&lt; 400) |
| popPK | Andrieu_2015 | irrelevant | 0 | 0 | The study is an ecological risk assessment measuring environmental concentrations and toxicity of enrofloxacin in water, sediment, and non-target species, not a pharmacokinetic study of channel catfish. |
| popPK | Ateeq_2002 | irrelevant | 0 | 0 | The study focuses on genotoxicity (micronuclei) and cytotoxicity in catfish, not on the pharmacokinetic disposition of the drug channel_catfish. |
| popPK | Barot_2008 | irrelevant | 0 | 0 | The paper describes a neuroscience study using "catFISH" (a gene expression visualization technique) in rodents, which is unrelated to the pharmacokinetics of the drug channel_catfish. |
| popPK | Barot_2009 | irrelevant | 0 | 0 | The paper is a neuroscience study on fear conditioning in rats, not a pharmacokinetic study of channel_catfish. |
| popPK | Barron_1991 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of chlorpyrifos, not channel catfish, which is the animal subject. |
| popPK | Belden_2005 | irrelevant | 0 | 0 | The study investigates the toxicokinetics of the environmental pollutant RDX, not the drug channel_catfish. |
| popPK | Bilodeau_2003 | irrelevant | 0 | 0 | no_text gate: only 155 chars of text extracted (&lt; 400) |
| PGx | Bledsoe_2018 | not_relevant | 0 | 0 | The paper investigates the impact of host genetics on gut microbiota composition in catfish, not on pharmacokinetic or pharmacodynamic parameters of a drug. |
| popPK | Bubalo_2015 | irrelevant | 0 | 0 | The study focuses on cytotoxicity and QSTR modeling of ionic liquids, not the pharmacokinetics of channel_catfish. |
| popPK | Busby_2002 | irrelevant | 0 | 0 | The paper investigates the metabolic effects of prostaglandin E2 in fish hepatocytes, not the pharmacokinetics of the drug channel_catfish. |
| popPK | Caprio_1989 | irrelevant | 0 | 0 | The paper describes olfactory receptor responses to amino acids in channel catfish and contains no pharmacokinetic data or disposition parameters. |
| PGx | Chaube_2021 | not_relevant | 0 | 0 | The paper focuses on the cloning and expression of cytochrome P450 genes in catfish during oocyte maturation, not on pharmacogenomic effects of drug pharmacokinetics or pharmacodynamics. |
| popPK | Chawla_2004 | irrelevant | 0 | 0 | The paper describes a software tool for image analysis of gene expression (FISH) and does not report pharmacokinetic parameters for channel_catfish. |
| popPK | Chen_2022 | irrelevant | 0 | 0 | The study investigates the protective efficacy of cinnamaldehyde in channel catfish, not the pharmacokinetic parameters of channel catfish. |
| popPK | Christensen_1976 | irrelevant | 0 | 0 | This is an in vitro study of carbonic anhydrase enzyme kinetics, not a pharmacokinetic study of the drug channel catfish. |
| popPK | Chung_2011 | irrelevant | 0 | 0 | The paper is a neuroscience study on associative learning and gene expression in amygdalar neurons, with no mention of pharmacokinetics or channel_catfish. |
| popPK | Danulat_1990 | irrelevant | 0 | 0 | The paper reports metabolic activity (glucose production rates) in fish hepatocytes, not pharmacokinetic disposition parameters for the drug channel_catfish. |
| popPK | Davis_2006 | irrelevant | 0 | 0 | The study measures cortisol elimination rates in channel catfish and sunshine bass, not pharmacokinetic parameters for a specific exogenous drug. |
| popPK | Desgranges_2010 | irrelevant | 0 | 0 | The paper uses a technique called catFISH (compartmental analysis of temporal activity using fluorescence in situ hybridization) to study neuronal activation in rats, and does not involve the drug channel_catfish or any pharmacokinetic parameters. |
| popPK | Dixon_1993 | irrelevant | 0 | 0 | The paper is a physiological electrophysiology study in catfish horizontal cells examining calcium currents, not a pharmacokinetic study of channel_catfish. |
| popPK | Dong_1995 | irrelevant | 0 | 0 | The paper is an electrophysiological study of GABA-C receptors in catfish retina, not a pharmacokinetic study of a drug. |
| popPK | EFSA_2020 | irrelevant | 0 | 0 | The paper is a risk assessment for perfluoroalkyl substances (PFASs) in food and does not provide pharmacokinetic parameters for the drug channel_catfish. |
| popPK | EFSA_2021 | irrelevant | 0 | 0 | The paper is a risk assessment of HBCDDs in food and contains no pharmacokinetic data for channel_catfish. |
| popPK | EFSA_2024 | irrelevant | 0 | 0 | The paper is a risk assessment of tetrabromobisphenol A (TBBPA) in food, not a pharmacokinetic study of channel_catfish. |
| popPK | EFSA_2024_2 | irrelevant | 0 | 0 | The paper is a toxicological risk assessment of polybrominated diphenyl ethers (PBDEs) in food, not a pharmacokinetic study of the drug channel_catfish. |
| PGx | Erickson_2023 | not_relevant | 0 | 0 | The paper analyzes bacterial genomics and antibiotic susceptibility in pathogens (Aeromonas), not pharmacogenomic effects of host gene variants on drug PK/PD parameters. |
| popPK | García-López_2009 | irrelevant | 0 | 0 | The study is a mechanistic investigation of receptor physiology in catfish and does not report pharmacokinetic parameters. |
| popPK | Gaunt_2012 | irrelevant | 0 | 0 | The study reports pharmacokinetics for florfenicol, not the target drug channel_catfish. |
| popPK | Gaunt_2013 | irrelevant | 2 | 9 | The study reports pharmacokinetic parameters for florfenicol, not for the subject drug channel_catfish. |
| popPK | Glenney_2006 | irrelevant | 0 | 0 | The study investigates the fate of fluorescent microspheres (particulates) in channel catfish, not the pharmacokinetics of a drug named "channel_catfish" (which is the species, not the drug). |
| popPK | Gomaa_2025 | irrelevant | 0 | 0 | The study is an immunological investigation of gene expression and pathogen clearance in catfish, not a pharmacokinetic study of a drug. |
| popPK | Gomez_2010 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation using S9 fractions to calculate metabolic rates (k_M) for bioconcentration modeling, not a pharmacokinetic study of channel_catfish as a drug. |
| popPK | Grondel_1989 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of oxytetracycline, not the target drug channel_catfish. |
| popPK | Haynes_1985 | irrelevant | 0 | 0 | The paper describes electrophysiological properties of ion channels in catfish cones (mechanistic study) and does not contain pharmacokinetic parameters for any drug. |
| popPK | Haynes_1990 | irrelevant | 0 | 0 | This is an electrophysiology study of ion channel conductance in catfish retinal cells, not a pharmacokinetic study. |
| popPK | Haynes_1997 | irrelevant | 0 | 0 | The paper describes electrophysiology of photoreceptor channels in catfish, not pharmacokinetics of a drug. |
| popPK | Hoosein_1987 | irrelevant | 0 | 0 | The paper investigates the biological activity of catfish glucagon on mammalian receptors, not the pharmacokinetics of the drug channel_catfish. |
| popPK | Kahn_1987 | irrelevant | 0 | 0 | The paper reports bioaccumulation factors for a radionuclide (32P) in fish, not pharmacokinetic parameters (CL, V, ka) for a drug channel_catfish. |
| popPK | Kalinoski_1989 | irrelevant | 0 | 0 | The paper characterizes L-arginine taste receptor binding sites in catfish and contains no pharmacokinetic data for channel_catfish. |
| popPK | Kaneda_1997 | irrelevant | 0 | 0 | The paper is an electrophysiological study of GABA receptors in catfish retina, not a pharmacokinetic study of a drug named channel_catfish. |
| popPK | Kanwal_1987 | irrelevant | 0 | 0 | The paper is a study of electrophysiological taste responses to amino acids in channel catfish, not a pharmacokinetic study. |
| popPK | Karami_2011 | irrelevant | 0 | 0 | The study measures biotransformation biomarkers (EROD, GST) and metabolite concentrations in catfish, not the pharmacokinetic parameters (CL, V, etc.) of a drug. |
| popPK | Kim_2006 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for enrofloxacin and its metabolite ciprofloxacin in catfish, but the specified drug of interest is channel_catfish, which is not the subject drug (the species is catfish). |
| popPK | Kitzman_1990 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for fenbendazole, not the target drug channel_catfish (which is the animal subject). |
| popPK | Kramer_1992 | irrelevant | 0 | 0 | This is an electrophysiological study of CNG channels in catfish olfactory neurons, not a pharmacokinetic study of a drug. |
| popPK | Li_2015 | irrelevant | 0 | 0 | The paper is an immunology study on cathepsin B expression in channel catfish, not a pharmacokinetic study of a drug. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The study focuses on microbiome and resistome changes (metagenomics) rather than quantitative pharmacokinetic parameters for the drug oxytetracycline. |
| PGx | Lim_2022 | not_relevant | 0 | 0 | The paper reports the identification and phylogenetic analysis of ABC transporter genes in striped catfish, not pharmacokinetic or pharmacodynamic changes due to genetic variants in channel catfish. |
| PGx | Liu_2013 | not_relevant | 0 | 0 | The paper focuses on the genomic identification and phylogenetic analysis of ABC transporter genes in catfish, without reporting any pharmacokinetic or pharmacodynamic data or genotype-drug interactions. |
| PGx | Luo_2024 | not_relevant | 0 | 0 | The paper analyzes transcriptomic differences related to growth rates in channel catfish and does not involve pharmacokinetics, pharmacodynamics, or drug response. |
| popPK | Mahmoodani_2014 | irrelevant | 0 | 0 | The paper investigates the in-vitro ACE inhibitory activity of gelatin hydrolysates from pangasius catfish, not the pharmacokinetics of a drug. |
| popPK | Masango_2008 | irrelevant | 0 | 0 | The paper is a toxicology study on microcystin-LR using catfish hepatocytes in vitro and mice, containing no pharmacokinetic parameters. |
| popPK | Mathew_2025 | irrelevant | 0 | 0 | The study investigates the growth and physiological effects of dietary oils in African catfish, not the pharmacokinetics of the drug channel_catfish. |
| popPK | Miryala_2026 | irrelevant | 0 | 0 | The study is a transcriptomic analysis of immune responses to a vaccine and does not contain pharmacokinetic data for the drug channel_catfish. |
| popPK | Montero_1998 | irrelevant | 0 | 0 | The paper investigates the distribution and hormonal activity of PACAP in eels and does not contain pharmacokinetic data for the subject drug channel_catfish. |
| popPK | Nagai_1985 | irrelevant | 0 | 0 | The paper describes neurophysiological experiments on electroreceptors in a catfish, not the pharmacokinetics of a drug named channel_catfish. |
| popPK | Okella_2022 | irrelevant | 0 | 0 | The study focuses on the antimicrobial properties and docking of peptides isolated from African catfish, not the pharmacokinetics of a drug named 'channel_catfish'. |
| popPK | Plakas_1990 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for benzoic acid, not for channel_catfish (which is the animal subject, not the drug). |
| popPK | Plakas_1991 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of the environmental contaminant aflatoxin B1 in channel catfish, not channel catfish as a drug. |
| popPK | Plakas_1992 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for phenol red (a probe drug) in channel catfish, not for the drug channel_catfish (which is an organism, not a chemical compound). |
| popPK | Plakas_1998 | irrelevant | 1 | 1 | The study reports pharmacokinetic data for acriflavine and proflavine, which are different drugs from the target compound channel_catfish (Ictalurus punctatus is the species, not the drug). |
| popPK | Poapolathep_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of oxytetracycline, not the specified target drug channel_catfish. |
| popPK | Poder_1991 | irrelevant | 0 | 0 | The paper reports pharmacodynamic (vasoconstrictive) responses to endothelin-1 in catfish, not the pharmacokinetic parameters of a drug called channel_catfish. |
| popPK | Pucca_2025 | irrelevant | 0 | 0 | The paper is a review of antimicrobial properties of frog toxins and does not contain pharmacokinetic data for channel_catfish. |
| popPK | Radošević_2013 | irrelevant | 0 | 0 | The study is an in-vitro cytotoxicity assessment of ionic liquids in a fish cell line, not a pharmacokinetic study of the drug channel_catfish. |
| popPK | Rahman_2024 | irrelevant | 0 | 0 | The paper is a fisheries stock assessment study of the catfish Mystus gulio, reporting growth and mortality parameters, not pharmacokinetic parameters for a drug. |
| popPK | Rathod_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of clotrimazole, not channel_catfish, which appears to be a non-existent drug name or a typo not present in the evidence. |
| popPK | Rios-Herrera_2021 | irrelevant | 0 | 0 | The paper investigates the biochemical properties and antioxidant activity of protein hydrolysates from sea catfish, containing no pharmacokinetic data or disposition parameters for a drug. |
| popPK | Rolf_1986 | irrelevant | 0 | 0 | The study is a pharmacokinetic study for gentamicin in channel catfish, not for the drug channel_catfish (which is the subject/animal, not the drug). |
| popPK | Ronner_1984 | irrelevant | 0 | 0 | The study investigates in-vitro hormone release mechanisms in channel catfish, not pharmacokinetic parameters. |
| popPK | Rubin_1999 | irrelevant | 0 | 0 | The paper describes a G protein-coupled receptor study in zebrafish (a fish), not a pharmacokinetic study of the drug 'channel_catfish'. |
| popPK | Russo_2009 | irrelevant | 0 | 0 | The study focuses on immunology and macrophage-bacteria interactions, not pharmacokinetics of a drug. |
| popPK | Schlenk_1995 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and toxicity of the insecticide aldicarb (a xenobiotic), not the drug channel_catfish (which is the biological species/model in this context). |
| popPK | Schmill_2023 | irrelevant | 0 | 0 | The paper investigates neuronal representations in the hippocampus using catFISH (a imaging technique) and is not a pharmacokinetic study of a drug named channel_catfish. |
| popPK | Schrader_2010 | irrelevant | 0 | 0 | The paper is an in vitro study of antibacterial activity of plant compounds against fish pathogens, not a pharmacokinetic study of channel catfish. |
| popPK | Schrader_2015 | irrelevant | 0 | 0 | The paper reports in vitro antibacterial activities of natural compounds against fish bacteria and contains no pharmacokinetic data for channel_catfish. |
| popPK | Schultz_1996 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for inorganic mercury and cadmium, not for the drug channel_catfish. |
| popPK | Shoemaker_2012 | irrelevant | 0 | 0 | The paper studies the interaction of *Ichthyophthirius multifiliis* and *Edwardsiella ictaluri* on channel catfish health, not the pharmacokinetics of a drug. |
| popPK | Squibb_1988 | irrelevant | 2 | 0 | The drug studied is sulfadimethoxine, not channel catfish (which is the subject species); no quantitative PK parameter values for a drug named channel catfish are present. |
| popPK | Stehly_1992 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of 1-naphthol in channel catfish, not the pharmacokinetics of the drug channel_catfish. |
| popPK | Takahashi_1995 | irrelevant | 0 | 0 | The paper describes in-vitro electrophysiological studies on GABA transporters in catfish retinal cells and does not report pharmacokinetic parameters for the drug 'channel_catfish'. |
| popPK | Tan_2011 | irrelevant | 0 | 0 | The study evaluates antibacterial activity against a pathogen, not the pharmacokinetics of channel_catfish as a drug. |
| popPK | Tan_2015 | irrelevant | 0 | 0 | The paper describes antibacterial activities of flavones against bacteria causing disease in channel catfish, but contains no pharmacokinetic data for a drug named channel_catfish. |
| popPK | Thompson_2000 | irrelevant | 0 | 0 | The study investigates the toxicological endpoint of vitellogenin induction in channel catfish exposed to estradiol, rather than the pharmacokinetics of a drug channel_catfish. |
| PGx | Topic_2012 | not_relevant | 0 | 0 | The study investigates environmental/drug-induced changes in enzyme activity across different fish species, not the effect of genetic variants (pharmacogenomics) on pharmacokinetics or pharmacodynamics. |
| PGx | Tran_2023 | not_relevant | 0 | 0 | The paper reports genetic associations with natural growth traits in catfish, not the effect of a gene on the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Uesaka_1995 | irrelevant | 0 | 0 | The paper describes the isolation and structure of peptides in goldfish, not the pharmacokinetics of channel_catfish. |
| popPK | Venugopalan_1995 | irrelevant | 0 | 0 | The study investigates the pharmacology of neurotransmitters (serotonin, substance P, ATP) in the channel catfish intestine, not the pharmacokinetics (CL, V, etc.) of the drug channel_catfish. |
| popPK | Vervarcke_2005 | irrelevant | 0 | 0 | The study focuses on immunological responses (antibody levels) to a vaccine, not the pharmacokinetic parameters of the drug channel_catfish. |
| popPK | Walker_1994 | irrelevant | 0 | 0 | The study evaluates analytical methods for detecting drug residues and does not report pharmacokinetic parameters such as clearance or volume of distribution. |
| popPK | Wang_2016 | irrelevant | 0 | 0 | The paper is a study on fish immunology (galectin-9 protein), not a pharmacokinetic study of channel catfish. |
| popPK | Weber_2001 | irrelevant | 0 | 0 | The study investigates apoptosis and HSP70 expression, not pharmacokinetic parameters, and the species is fish (channel catfish) rather than the drug channel_catfish. |
| popPK | Whyte_2000 | irrelevant | 0 | 0 | The paper is a review on ethoxyresorufin-O-deethylase (EROD) activity as a biomarker in fish and does not contain pharmacokinetic parameters for channel catfish. |
| popPK | Woodburn_2008 | irrelevant | 2 | 4 | The study reports toxicokinetic parameters for the contaminant hexachlorobenzene (HCB) in channel catfish, not for a drug administered to channel catfish as the subject. |
| PGx | Wu_2016 | not_relevant | 0 | 0 | The study investigates the JAK/STAT signaling pathway and lipid metabolism in catfish, not the effect of a genetic variant on the pharmacokinetics or pharmacodynamics of a specific drug. |
| PGx | Wu_2026 | not_relevant | 0 | 0 | The study investigates genetic factors for hypoxia tolerance in fish and does not involve the pharmacogenomics of drug PK/PD parameters. |
| PGx | Xie_2026 | not_relevant | 0 | 0 | The paper analyzes genetic divergence in helmet catfish but does not report any pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Xu_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of doxycycline in yellow catfish, which is a different drug and different fish species than the target channel_catfish. |
| popPK | Xu_2022 | irrelevant | 1 | 9 | The paper reports pharmacokinetic parameters for sulfadiazine, not channel catfish, which is the subject species rather than the drug. |
| PGx | Yang_2023 | not_relevant | 0 | 0 | The paper discusses evolutionary adaptations and genetic basis of morphological traits in Tibetan catfish, not pharmacogenomic effects on PK/PD parameters of any drug. |
| popPK | Yuandani_2021 | irrelevant | 0 | 0 | The paper is a review of Curcuma species immunomodulatory effects and does not contain pharmacokinetic data for channel_catfish. |
| popPK | Zeng_2016 | irrelevant | 0 | 0 | The paper studies the virulence of Streptococcus iniae bacteria in channel catfish, not the pharmacokinetics of a drug. |
| popPK | Zhang_2012 | irrelevant | 0 | 0 | This is an ecotoxicology study on cadmium toxicity in catfish embryos, not a pharmacokinetic study of a drug. |
| PGx | Zhang_2022 | not_relevant | 0 | 0 | The paper discusses T-2 mycotoxin metabolism and microbiota in humans and general animals, with no mention of channel catfish pharmacogenomics or specific PK/PD parameter changes due to genetic variants. |
| popPK | Zhou_2020 | irrelevant | 0 | 0 | The paper investigates the immunogenicity and virulence of a bacterial mutant in fish, not the pharmacokinetics of a drug. |
| popPK | Zhu_2013 | irrelevant | 0 | 0 | The paper describes the establishment of a cell line and contains no pharmacokinetic data for the drug channel_catfish. |
| popPK | Zmora_2007 | irrelevant | 0 | 0 | The paper describes the production and in vitro biological activity of recombinant hormones in catfish, not the pharmacokinetics of a drug administered to channel catfish. |
| popPK | unknown_2018 | irrelevant | 0 | 0 | The paper is a parasitology review on acanthocephalan parasites and contains no pharmacokinetic data for channel_catfish or any other drug. |
| popPK | van_2002 | irrelevant | 0 | 0 | The study reports in vitro enzyme inhibition kinetics (IC50) for environmental contaminants (PCBs) in catfish intestinal fractions, not the systemic pharmacokinetic parameters (CL, V, ka) of a drug. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bchannel_catfish%5D&amp;body=Drug%3A%20channel_catfish%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_channel_catfish%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
