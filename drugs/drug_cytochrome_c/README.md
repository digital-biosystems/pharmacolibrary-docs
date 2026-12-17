<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Cytochrome C&quot;}]"></div>

# Cytochrome C

- **generic name:** Cytochrome C
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB18543](https://go.drugbank.com/drugs/DB18543) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Cytochrome_c">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Suraniti_2007_cyt_c_binding](drugs/drug_cytochrome_c/pd_Suraniti_2007_cyt_c_binding.md) | binding of cytochrome-c to HBM ← cytochrome-c · model not identified | — | Suraniti E et al., Construction of hybrid bilayer membrane…, Langmuir : the ACS journal… (2007) | [10.1021/la063300o](https://doi.org/10.1021/la063300o) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-14 08:20 | 30:21 | 0/0/0 | 1/0/0 | 0/0/0 | 1,053,045/103,830 | einfracz / qwen3.8-27b | 22 | 14/8 | 22/0 | 0 |

## Coverage

- **PubMed hits:** 2162 matched, 283 returned
- **screened:** 18  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_27 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Sleda_2026.pdf` | Sleda MA et al., Legacy 4(1H)-Quinolone Scaffolds Activi…, ACS infectious diseases (2026) | pd | 5 | [10.1021/acsinfecdis.5c01074](https://doi.org/10.1021/acsinfecdis.5c01074) | [42187178](https://www.ncbi.nlm.nih.gov/pubmed/42187178) | metadata signals extractable PD data (EC50) |
| `Allshire_1984.pdf` | Allshire AP et al., Uptake, retention, and efflux of Ca2+ b…, Archives of biochemistry an… (1984) | pd | 4 | [10.1016/0003-9861(84)90076-6](https://doi.org/10.1016/0003-9861(84)90076-6) | [6421235](https://www.ncbi.nlm.nih.gov/pubmed/6421235) | metadata signals extractable PD data (sigmoid) |
| `Armson_1995.pdf` | Armson A et al., Strongyloides ratti: mitochondrial enzy…, International journal for p… (1995) | pd | 4 | [10.1016/0020-7519(94)e0062-r](https://doi.org/10.1016/0020-7519(94)e0062-r) | [7622333](https://www.ncbi.nlm.nih.gov/pubmed/7622333) | metadata signals extractable PD data (EC50) |
| `Barber_1978.pdf` | Barber D et al., The reactions of Pseudomonas cytochrome…, The Biochemical journal (1978) | pd | 4 | [10.1042/bj1750239](https://doi.org/10.1042/bj1750239) | [32876](https://www.ncbi.nlm.nih.gov/pubmed/32876) | metadata signals extractable PD data (sigmoid) |
| `Constantin_1990.pdf` | Constantin M et al., Studies on the activity of bepridil as…, Biochemical pharmacology (1990) | pd | 4 | [10.1016/0006-2952(90)90463-u](https://doi.org/10.1016/0006-2952(90)90463-u) | [2171534](https://www.ncbi.nlm.nih.gov/pubmed/2171534) | metadata signals extractable PD data (IC50) |
| `Glinka_1995.pdf` | Glinka YY et al., Inhibition of mitochondrial complexes I…, European journal of pharmac… (1995) | pd | 4 | [10.1016/0926-6917(95)90040-3](https://doi.org/10.1016/0926-6917(95)90040-3) | [7796873](https://www.ncbi.nlm.nih.gov/pubmed/7796873) | metadata signals extractable PD data (IC50) |
| `He_2016.pdf` | He L et al., Quercetin stimulates mitochondrial apop…, Pharmaceutical biology (2016) | pd | 4 | [10.1080/13880209.2016.1223143](https://doi.org/10.1080/13880209.2016.1223143) | [27572285](https://www.ncbi.nlm.nih.gov/pubmed/27572285) | metadata signals extractable PD data (IC50) |
| `Kopeikina-Tsiboukidou_1983.pdf` | Kopeikina-Tsiboukidou L et al., Functional changes of rat brain mitocho…, The International journal o… (1983) | pd | 4 | [10.1016/0020-711x(83)90071-x](https://doi.org/10.1016/0020-711x(83)90071-x) | [6317478](https://www.ncbi.nlm.nih.gov/pubmed/6317478) | metadata signals extractable PD data (sigmoid) |
| `Liu_2014.pdf` | Liu D et al., Characterization of NADPH-cytochrome P4…, Gene (2014) | pd | 4 | [10.1016/j.gene.2014.04.054](https://doi.org/10.1016/j.gene.2014.04.054) | [24768738](https://www.ncbi.nlm.nih.gov/pubmed/24768738) | metadata signals extractable PD data (IC50) |
| `Liu_2020.pdf` | Liu GY et al., A functional role for eicosanoid-lysoph…, The Journal of biological c… (2020) | pd | 4 | [10.1074/jbc.RA120.013619](https://doi.org/10.1074/jbc.RA120.013619) | [32641497](https://www.ncbi.nlm.nih.gov/pubmed/32641497) | metadata signals extractable PD data (EC50) |
| `Longuet_2004.pdf` | Longuet M et al., Implication of bax in apoptosis depends…, International journal of on… (2004) | pd | 4 |  | [15254727](https://www.ncbi.nlm.nih.gov/pubmed/15254727) | metadata signals extractable PD data (EC50) |
| `Lu_1997.pdf` | Lu Y et al., Effect of leader peptides on the permea…, The Journal of biological c… (1997) | pd | 4 | [10.1074/jbc.272.21.13555](https://doi.org/10.1074/jbc.272.21.13555) | [9153202](https://www.ncbi.nlm.nih.gov/pubmed/9153202) | metadata signals extractable PD data (EC50) |
| `Parvez_2010.pdf` | Parvez S et al., The dopamine-D2-receptor agonist ropini…, Biochimica et biophysica ac… (2010) | pd | 4 | [10.1016/j.bbabio.2010.02.001](https://doi.org/10.1016/j.bbabio.2010.02.001) | [20144882](https://www.ncbi.nlm.nih.gov/pubmed/20144882) | metadata signals extractable PD data (IC50) |
| `Shen_1982.pdf` | Shen TC et al., Effect of reduced pyridine nucleotides…, Biochimica et biophysica ac… (1982) | pd | 4 | [10.1016/0167-4838(82)90150-9](https://doi.org/10.1016/0167-4838(82)90150-9) | [7201857](https://www.ncbi.nlm.nih.gov/pubmed/7201857) | metadata signals extractable PD data (sigmoid) |
| `Sperl_1993.pdf` | Sperl W et al., Measurement of totally activated pyruva…, Enzyme & protein (1993) | pd | 4 | [10.1159/000468654](https://doi.org/10.1159/000468654) | [8012500](https://www.ncbi.nlm.nih.gov/pubmed/8012500) | metadata signals extractable PD data (sigmoid) |
| `Takeuchi_1991.pdf` | Takeuchi Y et al., A possible mechanism of mitochondrial d…, Archives of biochemistry an… (1991) | pd | 4 | [10.1016/0003-9861(91)90438-o](https://doi.org/10.1016/0003-9861(91)90438-o) | [1654847](https://www.ncbi.nlm.nih.gov/pubmed/1654847) | metadata signals extractable PD data (IC50) |
| `Tran_2009.pdf` | Tran QK et al., Effects of combined phosphorylation at…, The Journal of biological c… (2009) | pd | 4 | [10.1074/jbc.M806205200](https://doi.org/10.1074/jbc.M806205200) | [19251696](https://www.ncbi.nlm.nih.gov/pubmed/19251696) | metadata signals extractable PD data (EC50) |
| `Wolff_1993.pdf` | Wolff DJ et al., The dual mode of inhibition of calmodul…, The Journal of biological c… (1993) | pd | 4 |  | [7683652](https://www.ncbi.nlm.nih.gov/pubmed/7683652) | metadata signals extractable PD data (IC50) |
| `Yadav_2023.pdf` | Yadav PR et al., An in-silico investigation of fluoride…, Journal of cellular biochem… (2023) | pd | 4 | [10.1002/jcb.30355](https://doi.org/10.1002/jcb.30355) | [36479725](https://www.ncbi.nlm.nih.gov/pubmed/36479725) | metadata signals extractable PD data (IC50) |
| `Zini_1999.pdf` | Zini R et al., Effects of resveratrol on the rat brain…, Drugs under experimental an… (1999) | pd | 4 |  | [10370869](https://www.ncbi.nlm.nih.gov/pubmed/10370869) | metadata signals extractable PD data (EC50) |
| `Borlakoglu_1993.pdf` | Borlakoglu JT et al., Transplacental transfer of polychlorina…, Biochemical pharmacology (1993) | pgx | 7 | [10.1016/0006-2952(93)90035-u](https://doi.org/10.1016/0006-2952(93)90035-u) | [8471063](https://www.ncbi.nlm.nih.gov/pubmed/8471063) | metadata signals extractable PGX data (CYP1A1, PK/PD-context) |
| `Cheng_2025.pdf` | Cheng WL et al., Clothianidin Exposure Induces Cell Apop…, Environmental toxicology (2025) | pgx | 7 | [10.1002/tox.24442](https://doi.org/10.1002/tox.24442) | [39578379](https://www.ncbi.nlm.nih.gov/pubmed/39578379) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Karray_2015.pdf` | Karray S et al., Transcriptional response of stress-regu…, Environmental science and p… (2015) | pgx | 7 | [10.1007/s11356-015-4108-4](https://doi.org/10.1007/s11356-015-4108-4) | [25613800](https://www.ncbi.nlm.nih.gov/pubmed/25613800) | metadata signals extractable PGX data (ABCB1, PK/PD-context) |
| `White_1994.pdf` | White RD et al., Catalytic and immunochemical characteri…, Toxicology and applied phar… (1994) | pgx | 7 | [10.1006/taap.1994.1089](https://doi.org/10.1006/taap.1994.1089) | [8184432](https://www.ncbi.nlm.nih.gov/pubmed/8184432) | metadata signals extractable PGX data (CYP2B, PK/PD-context) |
| `Flück_2007.pdf` | Flück CE et al., Clinical, structural and functional imp…, Fundamental & clinical phar… (2007) | pgx | 5 | [10.1111/j.1472-8206.2007.00520.x](https://doi.org/10.1111/j.1472-8206.2007.00520.x) | [17635179](https://www.ncbi.nlm.nih.gov/pubmed/17635179) | metadata signals extractable PGX data (POR) |
| `Liang_1992.pdf` | Liang HC et al., "Oxidative stress" response in liver of…, Biochemical and biophysical… (1992) | pgx | 5 | [10.1016/0006-291x(92)91853-i](https://doi.org/10.1016/0006-291x(92)91853-i) | [1540161](https://www.ncbi.nlm.nih.gov/pubmed/1540161) | metadata signals extractable PGX data (CYP1A1) |
| `Miller_2012.pdf` | Miller WL, P450 oxidoreductase deficiency: a disor…, Science signaling (2012) | pgx | 5 | [10.1126/scisignal.2003318](https://doi.org/10.1126/scisignal.2003318) | [23092891](https://www.ncbi.nlm.nih.gov/pubmed/23092891) | metadata signals extractable PGX data (POR) |

<sub>queue written 2026-12-14 08:14 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdian_2024 | irrelevant | 0 | 0 | The paper is a mechanistic review of saffron's effects on neurodegenerative diseases, where cytochrome c is mentioned only as a signaling molecule in apoptotic pathways, not as a drug subject to pharmacokinetic analysis. |
| PGx | Abu-Qare_2003 | not_relevant | 0 | 0 | The paper discusses the release of mitochondrial cytochrome c as a marker of toxicity/oxidative stress, not a pharmacokinetic or pharmacodynamic parameter of a drug, and does not report any gene variant effects. |
| popPK | Afeseh_2009 | irrelevant | 0 | 0 | The paper is a mechanistic in-vitro study on vanadium neurotoxicity where cytochrome c is mentioned only as a marker of mitochondrial apoptosis, not as a drug subject to pharmacokinetic analysis. |
| popPK | Akao_2001 | irrelevant | 0 | 0 | The paper is a mechanistic study on apoptosis in cardiac cells where cytochrome c is a biological marker, not a drug subject to pharmacokinetic analysis. |
| popPK | Akao_2002 | irrelevant | 0 | 0 | The paper is a mechanistic in-vitro study on nicorandil's anti-apoptotic effects where cytochrome c is only mentioned as a marker of apoptosis, not as a drug subject to pharmacokinetic analysis. |
| popPK | Al_2017 | irrelevant | 0 | 0 | The study investigates the release of cytochrome c as a marker of cytotoxicity in MCF-7 cells, not the pharmacokinetics of cytochrome c as a drug. |
| popPK | Alatawi_2026 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of DH20931, not cytochrome_c. |
| popPK | Allshire_1984 | irrelevant | 0 | 0 | no_text gate: only 88 chars of text extracted (&lt; 400) |
| popPK | Anwar_2025 | irrelevant | 0 | 0 | The paper describes a novel DHODH inhibitor (NK-A 17E-233I) and its mechanism of action, not the pharmacokinetics of cytochrome_c. |
| popPK | Armson_1995 | irrelevant | 0 | 0 | The paper reports in vitro mitochondrial enzyme activities in Strongyloides ratti larvae, not pharmacokinetic parameters for cytochrome c as a drug. |
| PGx | Arnholdt-Schmitt_2024 | not_relevant | 0 | 0 | The paper discusses plant biology and the cytochrome c oxidase gene family in Vitis, not the pharmacokinetics or pharmacodynamics of the drug cytochrome c. |
| PGx | Asaba_2025 | not_relevant | 0 | 0 | The paper analyzes immune dysregulation in COVID-19 and mentions cytochrome c expression in the context of apoptosis, but does not report pharmacogenomic effects on the PK or PD of a drug. |
| PGx | Avgeri_2025 | not_relevant | 0 | 0 | The paper describes mitochondrial protein degradation and RNA processing in Arabidopsis, not pharmacogenomics or drug PK/PD. |
| popPK | Ayyalasomayajula_2022 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of apoptosis markers (including cytochrome c expression) in neuronal cells, not a pharmacokinetic study of cytochrome c as a drug. |
| PGx | Babich_2013 | not_relevant | 0 | 0 | The paper discusses copper metabolism and tumor growth, not the pharmacokinetics or pharmacodynamics of the drug cytochrome_c. |
| popPK | Barber_1978 | irrelevant | 0 | 0 | no_text gate: only 76 chars of text extracted (&lt; 400) |
| PGx | Barros_2025 | not_relevant | 0 | 0 | The paper studies the effect of Praziquantel on the genetic diversity of the parasite Schistosoma mansoni, not the pharmacogenomics of the host or the drug's PK/PD parameters. |
| PGx | Bazylianska_2021 | not_relevant | 0 | 0 | The paper studies a post-translational modification (acetylation) of a protein (cytochrome c) and its effect on cellular metabolism/apoptosis, not a pharmacogenomic effect on the PK/PD of a drug. |
| popPK | Beach_1992 | irrelevant | 0 | 0 | The study is an in vitro mechanistic toxicity assay on mitochondrial respiration, not a pharmacokinetic study of cytochrome c. |
| popPK | Belkhiri_2017 | irrelevant | 0 | 0 | Cytochrome c is used as a reagent in an in-vitro assay to measure superoxide anion generation, not as a subject drug for pharmacokinetic analysis. |
| PGx | Bender_2020 | not_relevant | 0 | 0 | The paper describes a genetic variant affecting the activity of the enzyme sulphite oxidase and its interaction with cytochrome c, but it does not report a pharmacogenomic effect on the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Bernier-Valentin_1982 | irrelevant | 0 | 0 | The paper studies the binding of tubulin to mitochondria and mentions cytochrome c oxidase only as a marker for mitochondrial enrichment, not as a subject drug for pharmacokinetic analysis. |
| PGx | Borlakoglu_1993 | not_relevant | 0 | 0 | The paper studies the induction of P450 enzymes by PCBs in rats, not a pharmacogenomic effect on a PK/PD parameter of cytochrome c. |
| PGx | Bose_2022 | not_relevant | 0 | 0 | The paper studies the interaction between erythroid spectrin and heme proteins (including cytochrome c) regarding peroxidase activity, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Buchholz_2026 | irrelevant | 0 | 0 | The paper studies isothiocyanates and platelet signaling, not the pharmacokinetics of cytochrome_c. |
| popPK | Cai_2026 | irrelevant | 0 | 0 | The paper is a plant pathology study identifying a pathogen (Phytopythium vexans) on rubber trees, and "cytochrome c" refers to a gene sequence (coxI/coxII) used for phylogenetic identification, not the drug cytochrome c. |
| popPK | Campàs_2003 | irrelevant | 0 | 0 | The paper studies the mechanism of action of acadesine in leukemia cells, where cytochrome c is mentioned only as a protein released during apoptosis, not as a drug subject to pharmacokinetic analysis. |
| popPK | Campàs_2006 | irrelevant | 0 | 0 | The paper studies Bcl-2 inhibitors in leukemia cells and mentions cytochrome c release as a mechanistic marker of apoptosis, not as a drug subject to pharmacokinetic analysis. |
| PGx | Caporali_2024 | not_relevant | 0 | 0 | The paper investigates the metabolic effects of p53 mutations on cytochrome c release in cancer cells, not the pharmacokinetics or pharmacodynamics of a drug named cytochrome_c. |
| PGx | Chapdelaine_2020 | not_relevant | 0 | 0 | The paper studies the effect of mitonuclear genotypes on the activity of the enzyme cytochrome c oxidase in fish, which is a physiological/biochemical study, not a pharmacogenomic study of a drug's PK or PD parameters. |
| PGx | Chattopadhyay_2021 | not_relevant | 0 | 0 | The paper studies the biophysics of electron transfer in cytochrome c variants, not the pharmacokinetics or pharmacodynamics of a drug. |
| PGx | Chawla_2024 | not_relevant | 0 | 0 | The paper discusses Cyt C (cytochrome c) as a marker of apoptosis in the context of stem cell therapy for liver fibrosis, not as a drug subject to pharmacogenomic analysis of PK/PD parameters. |
| popPK | Chehade_2021 | irrelevant | 0 | 0 | The paper describes a method for subcellular fractionation to study apoptosis mechanisms, not the pharmacokinetics of cytochrome c as a drug. |
| popPK | Chen_2003 | irrelevant | 0 | 0 | The paper is a mechanistic study of nitric-oxide synthase where cytochrome c is used as an electron acceptor, not as the subject drug for pharmacokinetic analysis. |
| popPK | Chen_2008 | irrelevant | 0 | 0 | The paper is a review of nitric oxide physiology and does not report pharmacokinetic parameters for cytochrome c. |
| popPK | Chen_2008_2 | irrelevant | 0 | 0 | The paper is a mechanistic in-vitro study on apoptosis signaling where cytochrome c is mentioned only as a marker of mitochondrial damage, not as a drug subject to pharmacokinetic analysis. |
| popPK | Chen_2011 | irrelevant | 0 | 0 | The paper describes a mass spectrometry desalting technique using cytochrome c as a test protein, not a pharmacokinetic study. |
| PGx | Chen_2019 | not_relevant | 0 | 0 | The paper investigates the interaction between artesunate and adriamycin in leukemia cells, focusing on glycolysis and drug resistance genes (MDR1/ABCG2), and does not report pharmacogenomic effects on the PK or PD of cytochrome c. |
| PGx | Cheng_2025 | not_relevant | 0 | 0 | The paper studies the toxicological effects of clothianidin on cells, not the pharmacogenomics of cytochrome c. |
| popPK | Cheng_2026 | irrelevant | 0 | 0 | The paper is a review of paclitaxel nanomedicines and does not report pharmacokinetic parameters for cytochrome_c. |
| popPK | Chiavarina_2012 | irrelevant | 0 | 0 | The paper studies HIF1α/HIF2α in cancer cells and mentions cytochrome C oxidase (COX) only as a mitochondrial marker, not the drug cytochrome_c. |
| PGx | Childs_2024 | not_relevant | 0 | 0 | The paper describes the structural biology and assembly mechanism of the protein cytochrome c, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Christodoulou_2025 | irrelevant | 0 | 0 | The paper is a review on the antioxidant and anticancer properties of hemp oils and does not contain any pharmacokinetic data for cytochrome_c. |
| PGx | Clark_2015 | not_relevant | 0 | 0 | The paper discusses bacterial evolution and chlorate reduction, not human pharmacogenomics or drug PK/PD parameters. |
| popPK | Costa_2016 | irrelevant | 0 | 0 | The paper describes an in-vitro bioassay for toxicity assessment using cytochrome c oxidase as a biological target, not a pharmacokinetic study of cytochrome c as a drug. |
| PGx | Damiani_1980 | not_relevant | 0 | 0 | The paper describes genetic variants in macrophage oxygen metabolism and uses cytochrome c as a biochemical assay substrate, not as a drug subject to pharmacogenomic analysis. |
| popPK | Deshmukh_2027 | irrelevant | 0 | 0 | The paper is a review of electrospun nanofibers for biomedical applications and does not contain pharmacokinetic data for cytochrome_c. |
| PGx | Douiev_2018 | not_relevant | 0 | 0 | The paper discusses mitochondrial dysfunction and DNA damage, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Dreute_2025 | irrelevant | 0 | 0 | The paper focuses on the synergistic inhibition of metabolic enzymes (LDH and IDO1/Complex I) in cancer cells and does not report pharmacokinetic parameters for cytochrome_c. |
| popPK | Elmorsy_2025 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on mitochondrial bioenergetics in osteoblasts and does not report pharmacokinetic parameters for cytochrome c. |
| popPK | Elmorsy_2025_2 | irrelevant | 0 | 0 | The paper is an in-vitro toxicology study on mitochondrial function and does not report pharmacokinetic parameters for cytochrome c. |
| popPK | Fan_2025 | irrelevant | 0 | 0 | The paper is a review of flavonoids in neurological diseases and does not report pharmacokinetic parameters for cytochrome_c. |
| popPK | Fedorov_2023 | irrelevant | 0 | 0 | The study investigates the effects of anesthetic drugs on mitochondrial respiration in mouse brain, using cytochrome c only as a reagent to test membrane integrity, not as a subject drug for pharmacokinetic analysis. |
| popPK | Feng_2026 | irrelevant | 0 | 0 | The paper is a genomic study of parasitic plants and does not report pharmacokinetic parameters for the drug cytochrome_c. |
| popPK | Fisher_1989 | irrelevant | 0 | 0 | The paper studies the redox cycling and cytotoxicity of mitozantrone analogs in MCF-7 cells, using cytochrome c only as a reagent to measure superoxide generation, not as a subject drug for pharmacokinetic analysis. |
| PGx | Flück_2007 | not_relevant | 0 | 0 | The paper focuses on NADPH P450 oxidoreductase, not cytochrome_c, and does not report pharmacokinetic or pharmacodynamic parameters for cytochrome_c. |
| popPK | French_1988 | irrelevant | 0 | 0 | The paper studies benzodiazepine binding sites in rat aortic smooth muscle, and cytochrome c is only mentioned as a marker for mitochondrial enrichment, not as the subject drug for PK analysis. |
| popPK | Gaither_2026 | irrelevant | 0 | 0 | The paper studies CYP1A2 enzyme kinetics using a naphthalene substrate in human liver microsomes and does not report pharmacokinetic parameters for cytochrome_c. |
| PGx | Giulivi_2026 | not_relevant | 0 | 0 | The paper investigates mitochondrial pathology and a genetic variant in cytochrome c oxidase subunit III in the context of age-related macular degeneration, not the pharmacokinetics or pharmacodynamics of a drug. |
| PGx | Goffredo_2005 | not_relevant | 0 | 0 | The paper discusses cytochrome C as a mitochondrial protein involved in apoptosis in Huntington's Disease, not as a drug subject to pharmacokinetic or pharmacodynamic analysis. |
| popPK | Golser_2003 | irrelevant | 0 | 0 | The paper is a mechanistic in-vitro study of eNOS enzyme function where cytochrome c is used as a substrate for electron transfer measurement, not as a drug subject to pharmacokinetic analysis. |
| popPK | Gong_2025 | irrelevant | 0 | 0 | The study investigates the mechanism of action of H-2-168 on Echinococcus granulosus, where cytochrome c (Cyt-c) is mentioned only as a protein marker for apoptosis, not as a drug subject to pharmacokinetic analysis. |
| popPK | Grover_1983 | irrelevant | 0 | 0 | The paper studies calcium binding in rat myometrial membranes and mentions cytochrome c reductase only as a marker enzyme, not as a subject drug for pharmacokinetic analysis. |
| PGx | Gur_2026 | not_relevant | 0 | 0 | The paper investigates the protective effects of sinapic acid on vancomycin-induced hepatotoxicity and mentions cytochrome-c only as a marker of apoptosis, not as a drug subject to pharmacogenomic analysis. |
| popPK | Habibi-Rezaei_1998 | irrelevant | 0 | 0 | The paper describes the immobilization of submitochondrial particles and enzyme kinetics (succinate-cytochrome c reductase), not the pharmacokinetics of cytochrome c as a drug. |
| popPK | Hamblin_2017 | irrelevant | 0 | 0 | The paper is a review of photobiomodulation mechanisms and does not report pharmacokinetic parameters for cytochrome c. |
| popPK | Harshkova_2024 | irrelevant | 0 | 0 | The paper studies the toxicological effects of diclofenac on the mitochondria of the green alga Chlamydomonas reinhardtii, not the pharmacokinetics of cytochrome c. |
| PGx | Hartwig_2021 | not_relevant | 0 | 0 | The paper investigates the effect of metformin on ROS levels and FOXO3 activation, not the pharmacokinetics or pharmacodynamics of cytochrome c. |
| popPK | He_2016 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of quercetin's effect on apoptosis in rat cells, where cytochrome C is mentioned only as a marker of mitochondrial apoptosis, not as the subject drug for pharmacokinetic analysis. |
| popPK | Heering_2012 | irrelevant | 0 | 0 | The paper describes electrochemical analysis of cytochrome c oxidase (an enzyme) in a protein film, not the pharmacokinetics of cytochrome c as a drug. |
| PGx | Heym_1995 | not_relevant | 0 | 0 | The paper discusses bacterial resistance to isoniazid via katG mutations, not human pharmacogenomics affecting the PK/PD of cytochrome c. |
| PGx | Hiraide_2015 | not_relevant | 0 | 0 | The paper studies the role of cytochrome cM in cyanobacterial metabolism, not the pharmacokinetics or pharmacodynamics of a drug. |
| PGx | Horio_1986 | not_relevant | 0 | 0 | The paper studies the effect of ascorbic acid deficiency on drug-metabolizing enzymes in a rat mutant, not the pharmacogenomic effect of a gene variant on the PK/PD of the drug cytochrome_c. |
| popPK | Hou_2026 | irrelevant | 0 | 0 | The paper studies selenium peptides and neurodegeneration, not the pharmacokinetics of cytochrome_c. |
| popPK | Hu_2022 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on hepatotoxicity where cytochrome c is mentioned only as a marker of apoptosis, not as a drug subject to pharmacokinetic analysis. |
| popPK | Hussein_2026 | irrelevant | 0 | 0 | The paper is a systematic review of the biological activities of Orostachys japonica and does not report pharmacokinetic parameters for cytochrome_c. |
| popPK | Isaacs_2021 | irrelevant | 0 | 0 | The paper discusses Thapsigargin and Mipsagargin pharmacokinetics and mentions cytochrome C only as a mechanistic mediator of apoptosis, not as the subject drug for PK analysis. |
| popPK | Jawaharraj_2022 | irrelevant | 0 | 0 | The paper is about microbial fuel cells and methanol treatment, not the pharmacokinetics of the drug cytochrome_c. |
| popPK | Jeynes_2023 | irrelevant | 0 | 0 | The paper is an NLP evaluation of chemical-gene relationships and does not report any pharmacokinetic parameters for cytochrome_c. |
| PGx | Jones_2017 | not_relevant | 0 | 0 | The paper describes the metabolic pathway of AZD6738 mediated by CYP enzymes but does not report pharmacogenomic effects (gene variants) on PK/PD parameters. |
| popPK | Kadlecova_2012 | irrelevant | 0 | 0 | The paper is an in-vitro cytotoxicity study of polylysine analogues where cytochrome C is only mentioned as a marker for apoptosis, not as a drug subject to pharmacokinetic analysis. |
| PGx | Karadimas_2000 | not_relevant | 0 | 0 | The paper describes a genetic mutation causing a mitochondrial enzyme deficiency (COX), not a pharmacogenomic effect on the PK/PD of a drug. |
| PGx | Karray_2015 | not_relevant | 0 | 0 | The paper studies environmental toxicology and gene expression in cockles, not pharmacogenomics of cytochrome c. |
| popPK | Kelner_1993 | irrelevant | 0 | 0 | The paper is an immunological study on the immune response to mouse testicular cytochrome c, not a pharmacokinetic study, and contains no PK parameters. |
| popPK | Khare_2015 | irrelevant | 0 | 0 | The paper describes cytochrome b as a drug target in Trypanosoma cruzi and does not report pharmacokinetic parameters for cytochrome c. |
| popPK | Kim_1990 | irrelevant | 0 | 0 | The study focuses on the metabolism of 3-hydroxypyridine and the redox cycling of its metabolite 2,5-dihydroxypyridine, using cytochrome c only as a diagnostic probe for superoxide anion production, not as the subject drug for PK analysis. |
| PGx | Kim_2024 | not_relevant | 0 | 0 | The paper is a review of apoptotic signaling pathways and does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of cytochrome c. |
| popPK | Koivisto_1997 | irrelevant | 0 | 0 | The paper describes the kinetics of mitochondrial respiration inhibition by NO in isolated mitochondria, not the pharmacokinetic disposition parameters (CL, V, etc.) of cytochrome c. |
| popPK | Kopeikina-Tsiboukidou_1983 | irrelevant | 0 | 0 | The study investigates the effect of cholesterol on mitochondrial enzyme activity (including cytochrome c reductase) in rat brain, not the pharmacokinetics of cytochrome c as a drug. |
| popPK | Koyama_2026 | irrelevant | 0 | 0 | The paper is a review of plant-derived natural products for dementia and does not report pharmacokinetic parameters for cytochrome_c. |
| popPK | Kumari_2025 | irrelevant | 0 | 0 | The paper is a review of the plant Dioscorea oppositifolia and does not contain any pharmacokinetic data for cytochrome_c. |
| PGx | Lawton_2017 | not_relevant | 0 | 0 | The paper discusses the evolutionary history and genetic diversity of the parasite Schistosoma turkestanicum, not the pharmacogenomics of a drug. |
| PGx | Lee_1995 | not_relevant | 0 | 0 | The paper describes the expression and characterization of recombinant CYP3A4 in insect cells, not a pharmacogenomic effect of a gene variant on a PK/PD parameter. |
| popPK | Lee_2011 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on alpha-tomatine's effect on prostate cancer cells, where cytochrome c is mentioned only as a marker of apoptosis, not as a drug subject to pharmacokinetic analysis. |
| popPK | Lee_2012 | irrelevant | 0 | 0 | The paper investigates the cytoprotective effects of phlorofucofuroeckol A on tacrine-treated HepG2 cells, where cytochrome c is mentioned only as a marker of mitochondrial apoptosis, not as a drug subject to pharmacokinetic analysis. |
| PGx | Li_2020_2 | not_relevant | 0 | 0 | The paper investigates a genetic variant in the CHCHD7 gene and its association with body measurement traits in goats, not the pharmacokinetics or pharmacodynamics of a drug. |
| PGx | Li_2021 | not_relevant | 0 | 0 | The paper studies the mechanism of action of Utidelone in cancer cells and does not report any pharmacogenomic effects on the PK or PD of cytochrome c. |
| PGx | Li_2022 | not_relevant | 0 | 0 | The paper investigates the mechanism of action of trilobatin on lung cancer cells, specifically mentioning cytochrome c as a protein involved in apoptosis, but does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of a drug. |
| PGx | Li_2023 | not_relevant | 0 | 0 | The paper studies wheat genotypes and phosphorus stress, not human pharmacogenomics or the drug cytochrome_c. |
| PGx | Li_2026 | not_relevant | 0 | 0 | The paper investigates the protective effects of Dipsacoside B against Aflatoxin B1-induced liver injury in mice and does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of cytochrome c. |
| PGx | Liang_1992 | not_relevant | 0 | 0 | The paper studies oxidative stress enzyme activities in a mouse model and does not report pharmacokinetic or pharmacodynamic parameters for the drug cytochrome_c. |
| popPK | Lin_2026 | irrelevant | 0 | 0 | The paper is a genomics study on eQTLs in human iPSCs and does not involve cytochrome_c pharmacokinetics. |
| popPK | Linden_1991 | irrelevant | 0 | 0 | The paper uses cytochrome c as a reagent to detect superoxide dismutase contamination, not as a subject drug for pharmacokinetic analysis. |
| popPK | Liu_1996 | irrelevant | 0 | 0 | The paper investigates the temperature dependence of a mitochondrial channel using cytochrome c only as a comparator for transport kinetics, not as a subject drug for pharmacokinetic modeling. |
| popPK | Liu_2012 | irrelevant | 0 | 0 | The study is a computational docking and binding affinity analysis of general anesthetics to cytochrome C, not a pharmacokinetic study of cytochrome C as a drug. |
| popPK | Liu_2020 | irrelevant | 0 | 0 | The paper investigates the signaling function of eicosanoid-lysophospholipids in monocytes, where cytochrome c is mentioned only as a catalyst in a metabolic pathway, not as the subject drug for pharmacokinetic analysis. |
| PGx | Liu_2021 | not_relevant | 0 | 0 | The paper investigates the effect of melatonin on P-glycoprotein expression and epirubicin sensitivity in DLBCL cells, with no mention of cytochrome_c as a drug or pharmacogenomic variants affecting its PK/PD. |
| popPK | Liu_2024 | irrelevant | 0 | 0 | The paper describes G-quadruplex-based ion channels and mentions cytochrome c leakage as a marker of apoptosis, but does not study the pharmacokinetics of cytochrome c. |
| popPK | Lobez_2024 | irrelevant | 0 | 0 | The paper is a structural and mechanistic study of electron transfer in yeast mitochondria, not a pharmacokinetic study of cytochrome c as a drug. |
| popPK | Longuet_2004 | irrelevant | 0 | 0 | The paper is a mechanistic in-vitro study on apoptosis pathways where cytochrome c is a signaling protein, not a drug subject to pharmacokinetic analysis. |
| popPK | Lu_1997 | irrelevant | 0 | 0 | The study investigates the mechanism of mitochondrial permeability and transport of cations/peptides, not the pharmacokinetic disposition (CL, V, etc.) of cytochrome c as a drug. |
| PGx | Lu_2021 | not_relevant | 0 | 0 | The paper studies eggshell pigmentation and mitochondrial biogenesis in hens, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Maciejewski_2016 | irrelevant | 0 | 0 | The study investigates lactate kinetics and muscle enzyme activity (including cytochrome c oxidase) in humans, but does not report pharmacokinetic parameters for cytochrome c as a drug. |
| popPK | Mader_2010 | irrelevant | 0 | 0 | The paper is a mechanistic study on resveratrol-induced apoptosis where cytochrome c is mentioned only as a protein released from mitochondria, not as a drug subject to pharmacokinetic analysis. |
| popPK | Marks_2001 | irrelevant | 0 | 0 | The paper studies the effects of lithium on neuronal caspases and mentions cytochrome c only as a membrane-bound protein in the context of apoptosis mechanisms, not as a drug subject to pharmacokinetic analysis. |
| PGx | Martinez_2024 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects on CYP2B11 and CYP2D15 enzyme kinetics, not on the pharmacokinetic or pharmacodynamic parameters of the drug cytochrome_c (which is used here as a substrate for POR activity assays). |
| popPK | Mash_1990 | irrelevant | 0 | 0 | The study characterizes transferrin receptors in rat brain, and cytochrome c is only used as a non-competitor control, not as the subject drug for PK analysis. |
| PGx | McHugh_2010 | not_relevant | 0 | 0 | The paper reports proteomic changes in rat hippocampus after paroxetine administration, not a pharmacogenomic effect on the PK/PD of cytochrome c. |
| popPK | McMillin-Wood_1980 | irrelevant | 0 | 0 | The paper is a mechanistic study of mitochondrial calcium uptake and cytochrome content, not a pharmacokinetic study of cytochrome c as a drug. |
| PGx | Meier_1983 | not_relevant | 0 | 0 | The paper studies debrisoquine metabolism and mentions cytochrome c reductase only as a non-correlated control, not as the drug of interest. |
| PGx | Miller_2009 | not_relevant | 0 | 0 | The paper studies genetic variation in P450 oxidoreductase (POR) and its effect on drug metabolism enzymes, not the pharmacokinetics or pharmacodynamics of the drug cytochrome_c. |
| PGx | Miller_2012 | not_relevant | 0 | 0 | The paper discusses P450 oxidoreductase (POR) and its effect on P450 enzymes, but does not report pharmacogenomic effects on the PK/PD of a drug named 'cytochrome_c' (which is a protein, not a drug). |
| PGx | Mingirulli_2020 | not_relevant | 0 | 0 | The paper describes a genetic disorder (TANGO2 deficiency) and its clinical/proteomic features, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Mockeliunas_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of linezolid, not cytochrome_c. |
| popPK | Modi_2024 | irrelevant | 0 | 0 | The paper is a review of mitochondria-targeted antioxidants for TBI and does not report pharmacokinetic parameters for cytochrome_c. |
| PGx | Moiseeva_2023 | not_relevant | 0 | 0 | The paper discusses cytochrome c as a mitochondrial protein involved in apoptosis, not as a drug subject to pharmacogenomic analysis. |
| popPK | Morin_2002 | irrelevant | 0 | 0 | The study investigates the effects of steroids on rat brain mitochondria in vitro, using cytochrome c as a substrate for oxygen consumption assays rather than as a subject drug for pharmacokinetic analysis. |
| PGx | Mummidivarapu_2018 | not_relevant | 0 | 0 | The paper describes structural characterization of a noncovalent PEGylation model system using cytochrome c and does not report any pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Mustafi_2017 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on ascorbate-induced apoptosis in melanoma cells, where cytochrome c is mentioned only as a protein released during the apoptotic pathway, not as a drug subject to pharmacokinetic analysis. |
| popPK | Nakamura_1987 | irrelevant | 0 | 0 | The paper describes in vitro enzymatic activity of thyroid plasma membranes where cytochrome c is used as a substrate for reduction, not as a drug subject to pharmacokinetic analysis. |
| PGx | Nakase_1993 | not_relevant | 0 | 0 | The paper discusses genetic causes of Leigh's syndrome and mitochondrial dysfunction, not the pharmacokinetics or pharmacodynamics of a drug named cytochrome_c. |
| popPK | Nasr_2026 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study of thiazole anticancer agents where cytochrome c is mentioned only as a pro-apoptotic marker, not as a subject drug for pharmacokinetic analysis. |
| popPK | Nazir_2026 | irrelevant | 0 | 0 | The paper is a review of endophytic fungal metabolites and does not contain any pharmacokinetic data for cytochrome_c. |
| popPK | Nicolau_2009 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on cell death and cytochrome c release, not a pharmacokinetic study of cytochrome c as a drug. |
| popPK | Padberg_2019 | irrelevant | 0 | 0 | The paper is an in-vitro toxicology study on bisphenols, and cytochrome c is mentioned only as a marker for apoptosis, not as a drug subject to pharmacokinetic analysis. |
| PGx | Pak_2016 | not_relevant | 0 | 0 | The paper investigates the antitumor effects of a herbal extract and gemcitabine, mentioning cytochrome c only as a protein marker for apoptosis, not as a drug subject to pharmacogenomic analysis. |
| PGx | Papakostas_2016 | not_relevant | 0 | 0 | The paper discusses integrative taxonomy and mitonuclear discordance in rotifers, not pharmacogenomics or drug pharmacokinetics. |
| PGx | Park_2010 | not_relevant | 0 | 0 | The paper discusses cytochrome c release as a mechanism of apoptosis, not as a pharmacokinetic or pharmacodynamic parameter of a drug named cytochrome_c. |
| popPK | Parvez_2010 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of ropinirole's effect on mitochondrial permeability transition, where cytochrome c is a marker for release, not the subject drug for pharmacokinetic analysis. |
| popPK | Paul_2009 | irrelevant | 0 | 0 | The study is an in-vitro surface chemistry/biosensor analysis of dipeptide adsorption onto a cytochrome c film, not a pharmacokinetic study of cytochrome c as a drug. |
| popPK | Pham_2015 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on genistein nanoemulsions where cytochrome c is mentioned only as a marker of apoptosis, not as the subject drug for pharmacokinetic analysis. |
| popPK | Poulios_2026 | irrelevant | 0 | 0 | The paper is a review of hyperforin (St. John's Wort), not cytochrome_c, and contains no PK parameters for the target drug. |
| popPK | Prada_2026 | irrelevant | 0 | 0 | The paper investigates the association between mitochondrial DNA variants (including cytochrome c oxidase subunit 1) and cognitive outcomes, not the pharmacokinetics of the drug cytochrome_c. |
| popPK | Rabiet_2005 | irrelevant | 0 | 0 | The paper studies N-formylated peptides derived from cytochrome c oxidase as receptor agonists, not the pharmacokinetics of the drug cytochrome c. |
| PGx | Ranadive_2019 | not_relevant | 0 | 0 | The paper studies the hepatotoxicity of a multikinase inhibitor in fish and mentions Cyt-C expression, but does not report a pharmacogenomic effect on a PK/PD parameter of cytochrome_c. |
| PGx | Ratkevicius_2010 | not_relevant | 0 | 0 | The paper studies a genetic variant in the citrate synthase gene (Cs) affecting enzyme activity, not a pharmacogenomic effect on the PK/PD of the drug cytochrome c. |
| PGx | Rebelo_2018 | not_relevant | 0 | 0 | The paper reports a genetic association with a disease phenotype (Charcot-Marie-Tooth disease) and cellular copper deficiency, not a pharmacogenomic effect on the PK or PD of a drug. |
| popPK | Renuka_2007 | irrelevant | 0 | 0 | The paper is a study on the antiradical efficacy of phytochemical extracts, where cytochrome c is used only as a reagent in an in-vitro assay, not as a subject drug for pharmacokinetic analysis. |
| PGx | Rhim_2013 | not_relevant | 0 | 0 | The paper reviews gene therapy strategies for hypoxia and does not discuss pharmacogenomics or PK/PD parameters of cytochrome c. |
| PGx | Roberts_1995 | not_relevant | 0 | 0 | The paper studies the effect of ethanol withdrawal on CYP2E1 activity in rats, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of the drug cytochrome c. |
| popPK | Rodríguez-Juárez_2007 | irrelevant | 0 | 0 | The paper studies the sensitivity of soluble guanylate cyclase and cytochrome c oxidase to nitric oxide, not the pharmacokinetics of the drug cytochrome c. |
| PGx | Rome_2022 | not_relevant | 0 | 0 | The paper investigates metabolic fluxes and mitochondrial function in GNMT-deficient mice, not the pharmacokinetics or pharmacodynamics of a drug named cytochrome_c. |
| popPK | Rosenberg_2019 | irrelevant | 0 | 0 | The paper studies artemisinin resistance in Toxoplasma gondii and mentions cytochrome c oxidase only as a mitochondrial gene, not as a drug subject for PK analysis. |
| popPK | Rouet-Benzineb_2004 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on orexins and apoptosis where cytochrome c is mentioned only as a marker for apoptosis, not as the subject drug for pharmacokinetic analysis. |
| popPK | Sabi_2026 | irrelevant | 0 | 0 | The paper investigates the anticancer effects of zinc oxide nanoparticles on lung cancer cells and does not report pharmacokinetic parameters for cytochrome_c. |
| popPK | Sanches_2026 | irrelevant | 0 | 0 | The paper focuses on biomarkers for papillary thyroid cancer using machine learning and omics data, with no mention of cytochrome_c pharmacokinetics. |
| PGx | Sankar_2024 | not_relevant | 0 | 0 | The paper reviews genetic diversity in ticks (Rhipicephalus microplus) and mentions cytochrome c oxidase I (COX1) as a genetic marker, but does not report pharmacogenomic effects on PK/PD parameters of a drug. |
| popPK | Sato_1996 | irrelevant | 0 | 0 | The study investigates the pharmacological effects of L-arginine on neutrophil adherence and coronary artery function in dogs, using cytochrome c only as a reagent for measuring superoxide production, not as a subject drug for PK analysis. |
| popPK | Sato_2004 | irrelevant | 0 | 0 | The paper investigates the mechanism of apoptosis induced by a-mangostin in PC12 cells, where cytochrome c is a signaling molecule, not the subject drug for pharmacokinetic analysis. |
| PGx | Scheffler_2014 | not_relevant | 0 | 0 | The paper studies muscle physiology and mitochondrial function in pigs, not the pharmacokinetics or pharmacodynamics of the drug cytochrome c. |
| popPK | Schneider_1976 | irrelevant | 0 | 0 | The paper describes the purification and enzymatic properties of hydrogenase, where cytochrome c is used only as an electron acceptor in in vitro assays, not as a subject drug for pharmacokinetic analysis. |
| popPK | Schwach_2024 | irrelevant | 0 | 0 | The paper focuses on cardiotoxicity of anthracyclines (Doxorubicin, Aclarubicin, Amrubicin) in hPSC-derived cardiomyocytes and does not involve cytochrome_c or its pharmacokinetics. |
| popPK | Shank-Retzlaff_2000 | irrelevant | 0 | 0 | The paper describes an in-vitro surface plasmon resonance method for measuring binding kinetics and affinities, not in-vivo pharmacokinetic disposition parameters (CL, V, etc.) for cytochrome c. |
| popPK | Shen_1982 | irrelevant | 0 | 0 | no_text gate: only 147 chars of text extracted (&lt; 400) |
| PGx | Shiau_2015 | not_relevant | 0 | 0 | The paper studies the effect of IL-4 on protein expression in adipocytes, not the pharmacokinetics or pharmacodynamics of the drug cytochrome_c. |
| PGx | Shimada_1986 | not_relevant | 0 | 0 | The paper studies cytochrome P-450 enzymes and mephenytoin metabolism, not the drug cytochrome_c. |
| popPK | Shioi_1988 | irrelevant | 0 | 0 | The paper studies bacteriochlorophyll accumulation in bacteria and mentions cytochrome c only as a related heme protein, not as a subject of pharmacokinetic analysis. |
| PGx | Siblerud_2019 | not_relevant | 0 | 0 | The paper discusses mercury toxicity and Alzheimer's disease, mentioning cytochrome-c-oxidase dysfunction but does not report a pharmacogenomic effect on the PK or PD of a drug named cytochrome_c. |
| PGx | Simpson_1988 | not_relevant | 0 | 0 | The paper studies cytochrome P-450 and NADPH-cytochrome c reductase, not the drug cytochrome c, and focuses on developmental genetics rather than pharmacogenomics of a specific drug's PK/PD. |
| PGx | Singh_2017 | not_relevant | 0 | 0 | The paper investigates the neuroprotective role of NO donors in zinc-induced toxicity and does not report pharmacogenomic effects on the PK/PD of cytochrome c. |
| popPK | Sleda_2026 | irrelevant | 0 | 0 | The paper studies the anti-parasitic activity of quinolones against Toxoplasma gondii, not the pharmacokinetics of cytochrome c. |
| popPK | Sleda_2026_2 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of the drugs ICI 56,780 and WR 243246, not cytochrome c, which is only mentioned as a biological target (cytochrome c oxidoreductase). |
| popPK | Sperl_1993 | irrelevant | 0 | 0 | The paper describes an in-vitro assay for pyruvate dehydrogenase complex activity where cytochrome c is used as a reagent, not as the subject drug for pharmacokinetic analysis. |
| PGx | Starcher_1978 | not_relevant | 0 | 0 | The paper describes a genetic defect in copper metabolism in mice and its effect on copper levels and enzyme activities, but it does not report a pharmacogenomic effect on the pharmacokinetics or pharmacodynamics of the drug cytochrome_c. |
| PGx | Steeghs_1995 | not_relevant | 0 | 0 | The paper studies the gene organization and inactivation of mitochondrial creatine kinase, not the pharmacokinetics or pharmacodynamics of cytochrome c. |
| PGx | Stresser_1995 | not_relevant | 0 | 0 | The paper reports in vitro inhibition of CYP enzymes by a chemical compound, not a pharmacogenomic effect of a gene variant on a PK/PD parameter. |
| popPK | Suraniti_2007 | irrelevant | 0 | 0 | The study characterizes the binding of cytochrome-c to hybrid bilayer membranes (in vitro biophysics) and does not report pharmacokinetic disposition parameters. |
| popPK | Szeto_2006 | irrelevant | 0 | 0 | The paper discusses SS peptide antioxidants and mentions cytochrome c only as a marker of mitochondrial damage/cell death, not as a drug subject to pharmacokinetic analysis. |
| popPK | Takahashi_2003 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study of eNOS activation by HSP90, where cytochrome c is used as a reagent for measuring reductase activity, not as a subject drug for pharmacokinetic analysis. |
| popPK | Talath_2026 | irrelevant | 0 | 0 | The paper is a review of natural supplements in breast cancer therapy and does not contain any pharmacokinetic data for cytochrome_c. |
| popPK | Taliwe_2026 | irrelevant | 0 | 0 | The paper is a review of botanicals from the Asteraceae family and does not report pharmacokinetic parameters for cytochrome_c. |
| PGx | Tanaka_1982 | not_relevant | 0 | 0 | The paper describes a cell biology experiment involving macrophage reconstitution and parasite killing, not a pharmacogenomic study of a drug's PK/PD parameters. |
| popPK | Tian_2022 | irrelevant | 0 | 0 | The paper focuses on the enzymatic mechanism of OGG1 and mitochondrial function, where cytochrome c is mentioned only as a marker of apoptosis/translocation, not as a subject drug for pharmacokinetic analysis. |
| popPK | Toftgård_1983 | irrelevant | 0 | 0 | The study investigates the induction of cytochrome P-450 by xylenes in rats, not the pharmacokinetics of cytochrome c. |
| PGx | Tostes_2022 | not_relevant | 0 | 0 | The paper investigates mitochondrial DNA segregation and autophagy in mice, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Tran_2009 | irrelevant | 0 | 0 | The paper investigates the biochemical mechanism of endothelial nitric-oxide synthase (eNOS) and mentions cytochrome c only as a substrate for reductase activity, not as a drug subject to pharmacokinetic analysis. |
| popPK | Tretiakova_2008 | irrelevant | 0 | 0 | The paper studies the mechanism of apoptosis induced by Myrtucommulone, where cytochrome c is a signaling molecule, not the subject drug for pharmacokinetic analysis. |
| popPK | Tsujimura_2005 | irrelevant | 0 | 0 | The paper describes an in-vitro spectroelectrochemical method for measuring redox potentials, not pharmacokinetic disposition parameters. |
| PGx | Varadarajan_2010 | not_relevant | 0 | 0 | The paper describes a plant gene (ATR3) and its enzymatic activity on cytochrome c, not a pharmacogenomic effect on a drug's PK/PD parameters. |
| popPK | Vasincu_2025 | irrelevant | 0 | 0 | The paper is a review on the neuroprotective potential of Ocimum plant species in Alzheimer's disease and does not contain pharmacokinetic data for cytochrome_c. |
| popPK | Vechalapu_2024 | irrelevant | 0 | 0 | The paper is a mechanistic in-vitro study on iron complexes for cancer treatment where cytochrome c is mentioned only as a protein involved in the apoptosis pathway, not as a drug subject to pharmacokinetic analysis. |
| popPK | Wang_2007 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of the peptide d-JNKI-1, not cytochrome c, which is only mentioned as a component of the cell death pathway. |
| popPK | Wang_2018 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on neuroprotection where cytochrome-c is a biological marker of apoptosis, not a drug subject to pharmacokinetic analysis. |
| popPK | Wesołowski_2026 | irrelevant | 0 | 0 | The paper is a review on oxidative stress in Acanthamoeba keratitis and does not contain pharmacokinetic data for cytochrome_c. |
| PGx | White_1994 | not_relevant | 0 | 0 | The paper characterizes cytochrome P450 enzymes in beluga whales and does not report pharmacogenomic effects on the PK/PD of the drug cytochrome c. |
| popPK | Wiechmann_2015 | irrelevant | 0 | 0 | The paper is a mechanistic in-vitro study on mitochondrial dysfunction caused by hyperforin and myrtucommulone A, where cytochrome c is mentioned only as a protein released during apoptosis, not as a drug subject to pharmacokinetic analysis. |
| popPK | Wiedemar_2025 | irrelevant | 0 | 0 | The paper investigates the molecular target of the drug gamhépathiopine in Plasmodium falciparum and does not report pharmacokinetic parameters for cytochrome c. |
| popPK | Wilson_2017 | irrelevant | 0 | 0 | The paper is a mechanistic review of oxidative phosphorylation and does not report pharmacokinetic parameters for cytochrome c. |
| PGx | Wischhof_2018 | not_relevant | 0 | 0 | The paper studies a genetic variant in Aifm1 and its effect on mitochondrial disease pathology, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Wolff_1996 | irrelevant | 0 | 0 | The paper studies the inhibition of nitric oxide synthase by porphyrins and mentions cytochrome c only as a negative control for reductase activity, not as a subject of pharmacokinetic analysis. |
| popPK | Wolff_2000 | irrelevant | 0 | 0 | The paper studies the inhibition of nitric oxide synthase by fullerene derivatives, and cytochrome c is only mentioned as a substrate for a reductase activity assay, not as the subject drug for pharmacokinetic analysis. |
| popPK | Wu_2012 | irrelevant | 0 | 0 | The paper is a mechanistic in-vitro study of calmodulin mutants regulating eNOS activity, where cytochrome c is used only as an electron acceptor probe, not as a subject drug for pharmacokinetic analysis. |
| PGx | Wu_2023 | not_relevant | 0 | 0 | The paper investigates the effect of the drug silybin on CYP450 activity in the context of ER stress and mentions cytochrome c release as a mechanism of mitochondrial dysfunction, but it does not report a pharmacogenomic effect (gene variant/genotype) on the PK or PD of cytochrome c. |
| PGx | Xi_2022 | not_relevant | 0 | 0 | The paper focuses on a prognostic model for hepatocellular carcinoma using immune-related genes and does not report pharmacogenomic effects on the PK/PD of cytochrome c. |
| popPK | Xia_2026 | irrelevant | 0 | 0 | The paper is a review of magnesium sulfate pharmacology and does not report pharmacokinetic parameters for cytochrome_c. |
| popPK | Xin_2026 | irrelevant | 0 | 0 | The paper describes a computational framework for drug synergy prediction and does not report pharmacokinetic parameters for cytochrome_c. |
| PGx | Xu_2024 | not_relevant | 0 | 0 | The paper studies the toxicological effects of cadmium on chicken spleens and does not report pharmacogenomic effects on the PK/PD of cytochrome c. |
| PGx | Yorns_2013 | not_relevant | 0 | 0 | The paper discusses mitochondrial dysfunction and cytochrome c oxidase in the context of migraine pathophysiology, not the pharmacokinetics or pharmacodynamics of a drug named cytochrome c. |
| popPK | Yu-Shun_2026 | irrelevant | 0 | 0 | The paper studies the hepatotoxicity of pyrrolizidine alkaloids and mentions cytochrome c only as a protein released during apoptosis, not as a drug subject to pharmacokinetic analysis. |
| PGx | Zahno_2011 | not_relevant | 0 | 0 | The paper investigates CYP3A4-mediated toxicity of amiodarone, not the pharmacokinetics or pharmacodynamics of the drug cytochrome_c. |
| PGx | Zhang_2017_2 | not_relevant | 0 | 0 | The paper investigates the mechanism of action of Ginsenoside Rb1 on Doxorubicin-induced apoptosis and does not report any pharmacogenomic effects on the PK or PD of cytochrome c. |
| PGx | Zhong_2018 | not_relevant | 0 | 0 | The paper describes a novel iNOS inhibitor for beta-cell protection and does not report any pharmacogenomic effects on the PK or PD of cytochrome c. |
| popPK | Zini_1998 | irrelevant | 0 | 0 | The study investigates the in vitro effects of tacrolimus on mitochondrial function, where cytochrome c is a component of the electron transport chain, not a drug subject to pharmacokinetic analysis. |
| popPK | Zini_1999 | irrelevant | 0 | 0 | The study investigates the effect of resveratrol on mitochondrial respiratory chain activity in rat brains, where cytochrome c is used as a substrate for enzyme activity assays, not as a drug subject to pharmacokinetic analysis. |
| popPK | Zini_2002 | irrelevant | 0 | 0 | The study investigates the effect of resveratrol on mitochondrial function and cytochrome c release in vitro, not the pharmacokinetics of cytochrome c. |
| popPK | Zulkifli_2025 | irrelevant | 0 | 0 | The paper studies the drug elesclomol (ES-Cu) for copper deficiency, not the pharmacokinetics of cytochrome c. |
| popPK | da_2019 | irrelevant | 0 | 0 | The paper studies the antitumor activity of a peptide and mentions cytochrome c only as a marker of apoptosis, not as a drug subject to pharmacokinetic analysis. |
| popPK | de_2015 | irrelevant | 0 | 0 | The study investigates the cytotoxicity of phenothiazine derivatives and mentions cytochrome c release as a mechanism of mitochondrial dysfunction, but it does not report pharmacokinetic parameters for cytochrome c. |
| popPK | de_2022 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on antileishmanial compounds, and cytochrome c is used only as a biochemical probe for enzyme activity, not as a subject drug for pharmacokinetic analysis. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcytochrome_c%5D&amp;body=Drug%3A%20cytochrome_c%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_cytochrome_c%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
