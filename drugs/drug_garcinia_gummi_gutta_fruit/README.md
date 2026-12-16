<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Garcinia gummi-gutta fruit&quot;}]"></div>

# Garcinia gummi-gutta fruit

- **generic name:** Garcinia gummi-gutta fruit
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14365](https://go.drugbank.com/drugs/DB14365) · **PubChem:** none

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
| 2026-12-12 07:51 | 32:48 | 0/0/0 | 0/0/0 | 0/0/0 | 1,012,870/84,449 | einfracz / qwen3.8-27b | 33 | 16/17 | 33/0 | 0 |

## Coverage

- **PubMed hits:** 70 matched, 97 returned
- **screened:** 33  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_4 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Backé_2004.pdf` | Backé E et al., Immunological biomarkers in salt miners…, International archives of o… (2004) | pd | 5 | [10.1007/s00420-004-0521-6](https://doi.org/10.1007/s00420-004-0521-6) | [15197551](https://www.ncbi.nlm.nih.gov/pubmed/15197551) | metadata signals extractable PD data (exposure-response) |
| `Hong_1996.pdf` | Hong Z, Serum Clara cell protein (CC16): a new…, Journal of Tongji Medical U… (1996) | pd | 5 | [10.1007/BF02888112](https://doi.org/10.1007/BF02888112) | [9389087](https://www.ncbi.nlm.nih.gov/pubmed/9389087) | metadata signals extractable PD data (exposure-response) |
| `Lao_2021.pdf` | Lao W, Fiproles as a proxy for ecological risk…, Water research (2021) | pd | 5 | [10.1016/j.watres.2020.116510](https://doi.org/10.1016/j.watres.2020.116510) | [33068908](https://www.ncbi.nlm.nih.gov/pubmed/33068908) | metadata signals extractable PD data (EC50) |
| `Hukkanen_2002.pdf` | Hukkanen J et al., Expression and regulation of xenobiotic…, Critical reviews in toxicol… (2002) | pgx | 7 | [10.1080/20024091064273](https://doi.org/10.1080/20024091064273) | [12389869](https://www.ncbi.nlm.nih.gov/pubmed/12389869) | metadata signals extractable PGX data (CYP1A1, PK/PD-context) |

<sub>queue written 2026-12-12 07:49 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Al_2025 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for naloxone, not garcinia_gummi_gutta_fruit. |
| popPK | Backé_2004 | irrelevant | 0 | 0 | The paper is an immunological study of salt miners and contains no pharmacokinetic data or parameters for garcinia_gummi_gutta_fruit. |
| popPK | Belinsky_1987 | irrelevant | 0 | 0 | The paper studies the carcinogen NNK in rats and measures DNA alkylation, not the pharmacokinetics of garcinia_gummi_gutta_fruit. |
| popPK | Belinsky_1987_2 | irrelevant | 0 | 0 | The paper investigates the carcinogenic mechanisms of NNK in rats and does not involve garcinia_gummi_gutta_fruit or any pharmacokinetic parameters for the target drug. |
| popPK | Belinsky_1987_3 | irrelevant | 0 | 0 | The paper studies the DNA adducts formed by the tobacco carcinogen NNK in rats, which is a completely different drug and not a pharmacokinetic study. |
| popPK | Belinsky_1990 | irrelevant | 0 | 0 | The paper discusses the mechanism of lung cancer induction by the carcinogen NNK, which is completely unrelated to the pharmacokinetics of garcinia_gummi_gutta_fruit. |
| popPK | Belinsky_1990_2 | irrelevant | 0 | 0 | The paper studies the carcinogenic mechanisms and DNA adducts of NNK in rats, which is unrelated to the pharmacokinetics of garcinia_gummi_gutta_fruit. |
| popPK | Berlowitz_2025 | irrelevant | 0 | 0 | The paper is a survey on medical students' attitudes toward traditional and complementary medicine in Switzerland and contains no pharmacokinetic data for garcinia gummi gutta fruit. |
| popPK | Bernard_1994 | irrelevant | 0 | 0 | The paper investigates Clara cell protein as a marker for smoking-induced bronchial dysfunction and does not involve garcinia_gummi_gutta_fruit or its pharmacokinetics. |
| popPK | Bhutani_2020 | irrelevant | 4 | 0 | The study investigates hydroxycitric acid (HCA) from Garcinia cambogia, not garcinia_gummi_gutta_fruit, and no numeric PK values are provided in the evidence. |
| popPK | Brown_2023 | irrelevant | 0 | 0 | The study investigates hemodynamics of transcatheter aortic valves in humans and contains no data related to garcinia_gummi_gutta_fruit or its pharmacokinetics. |
| PGx | Castell_2005 | not_relevant | 0 | 0 | The paper discusses lung metabolism of toxicants, not the pharmacogenomics of garcinia gummi gutta fruit. |
| popPK | Caycho-Rodríguez_2022 | irrelevant | 0 | 0 | The paper is a psychometric study of a religious faith questionnaire and does not involve the drug garcinia_gummi_gutta_fruit or any pharmacokinetic parameters. |
| popPK | Cheng_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of Gambogenic acid (GNA) from Garcinia cambogia, not garcinia_gummi_gutta_fruit. |
| popPK | Childs_2021 | irrelevant | 0 | 0 | The paper is an epidemiological study of COVID-19 transmission dynamics and does not involve the drug garcinia_gummi_gutta_fruit. |
| popPK | Cho_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for alverine, not garcinia_gummi_gutta_fruit. |
| popPK | Chuang_2026 | irrelevant | 0 | 0 | The paper describes transcriptomic changes in uterine fibroids treated with a TDO2 inhibitor and does not contain any pharmacokinetic parameters for garcinia_gummi_gutta_fruit. |
| popPK | Ciocotișan_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of aripiprazole and its interaction with oxcarbazepine in rats, not garcinia_gummi_gutta_fruit. |
| popPK | Cruz_2021 | irrelevant | 0 | 0 | The study investigates Garcinia cambogia extract, which is a different drug from the target garcinia_gummi_gutta_fruit. |
| popPK | Dadkhah_2022 | irrelevant | 0 | 0 | The study describes the pharmacokinetics of busulfan and its metabolite sulfolane, not garcinia_gummi_gutta_fruit. |
| popPK | Devereux_1988 | irrelevant | 0 | 0 | The paper studies the metabolism and carcinogenicity of NNK and NDMA in rats, not the pharmacokinetics of garcinia gummi gutta fruit. |
| PGx | Dey_1999 | not_relevant | 0 | 0 | The paper describes CYP450 mRNA expression in mice and does not mention garcinia_gummi_gutta_fruit. |
| popPK | Fortney_2013 | irrelevant | 0 | 0 | The paper is a psychological pilot study on mindfulness for primary care clinicians and contains no pharmacokinetic data or information regarding garcinia_gummi_gutta_fruit. |
| popPK | H_2022 | irrelevant | 1 | 0 | The paper is a review of *Garcinia cambogia* (a different species than *Garcinia gummi-gutta*) and lacks original quantitative pharmacokinetic parameter values. |
| popPK | Helal_2026 | irrelevant | 0 | 0 | The paper describes a tumor-on-chip platform for breast cancer drug sensitivity testing and does not mention garcinia_gummi_gutta_fruit or report any pharmacokinetic parameters. |
| popPK | Hernández-Gago_2026 | irrelevant | 0 | 0 | The paper is a systematic review of pharmacokinetics in obese pediatric patients and does not mention garcinia_gummi_gutta_fruit. |
| popPK | Hong_1996 | irrelevant | 0 | 0 | The study investigates air pollutant exposure in rats and does not involve garcinia_gummi_gutta_fruit or pharmacokinetic analysis. |
| popPK | Huang_2008 | irrelevant | 0 | 0 | The paper is a pharmacogenomic study on lymphoblastoid cell lines and does not contain pharmacokinetic data for garcinia_gummi_gutta_fruit. |
| PGx | Huang_2008 | not_relevant | 0 | 0 | The paper discusses general pharmacogene expression and SNP associations in lymphoblastoid cell lines, not the pharmacokinetics or pharmacodynamics of garcinia_gummi_gutta_fruit. |
| PGx | Hukkanen_2002 | not_relevant | 0 | 0 | The paper reviews CYP enzymes in human lung tissue and is unrelated to garcinia gummi gutta fruit pharmacokinetics or pharmacodynamics. |
| PGx | Jain_2005 | not_relevant | 0 | 0 | The paper is a review on CYP450 testing and does not mention Garcinia gummi gutta fruit or its pharmacokinetics. |
| popPK | Johannesson_2014 | irrelevant | 0 | 0 | The study examines the effects of air pollution on inflammatory and coagulation biomarkers, containing no pharmacokinetic data for garcinia gummi gutta fruit. |
| PGx | Kawabata_2002 | not_relevant | 0 | 0 | The paper discusses genetic susceptibility to sarcoidosis via CC10 SNPs and does not report pharmacogenomic effects on PK/PD parameters for garcinia_gummi_gutta_fruit. |
| popPK | Kim_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of paeonol and paeoniflorin (constituents of Moutan Cortex), not garcinia_gummi_gutta_fruit. |
| popPK | Králová_2026 | irrelevant | 0 | 0 | The study investigates creatine derivatives and SMVT transporters, not garcinia gummi gutta fruit. |
| popPK | Langhendries_1993 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics and toxicity of amikacin in neonates, not garcinia_gummi_gutta_fruit. |
| popPK | Lao_2021 | irrelevant | 0 | 0 | The paper discusses the ecological risk assessment of fipronil and its degradates in surface waters, which is unrelated to the pharmacokinetics of garcinia_gummi_gutta_fruit. |
| PGx | Laurindo_2018 | not_relevant | 0 | 0 | The paper analyzes proteomic differences in tomato genotypes related to disease resistance, and does not involve pharmacogenomics or pharmacokinetic/pharmacodynamic parameters of garcinia_gummi_gutta_fruit. |
| PGx | Lim_2006 | not_relevant | 0 | 0 | The paper studies gene expression effects of tamoxifen metabolites, not the pharmacokinetics or pharmacodynamics of garcinia_gummi_gutta_fruit. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The study is a plant breeding and transcriptomic analysis of Isatis indigotica, not a pharmacokinetic study of garcinia_gummi_gutta_fruit. |
| popPK | Lund_1985 | irrelevant | 0 | 0 | The study focuses on the binding of a polychlorinated biphenyl metabolite in rat lung cytosol and is unrelated to garcinia_gummi_gutta_fruit. |
| PGx | Mach_2012 | not_relevant | 0 | 0 | The paper studies the DGAT1 gene polymorphism in dairy cows and its effect on milk fatty acid composition, not the PK/PD of garcinia_gummi_gutta_fruit. |
| PGx | Manicone_2009 | not_relevant | 0 | 0 | The paper studies the role of the MMP-28 gene in macrophage recruitment during Pseudomonas pneumonia and contains no information regarding garcinia_gummi_gutta_fruit or its pharmacokinetics/pharmacodynamics. |
| popPK | Matharoo_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of adapalene, not garcinia_gummi_gutta_fruit. |
| popPK | Michel_2005 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of LPS and CC16 in humans and does not involve garcinia_gummi_gutta_fruit. |
| PGx | Mondesir_2019 | not_relevant | 0 | 0 | The paper discusses the impact of genotype on the efficacy of clofarabine/cytarabine in AML, not the PK/PD of garcinia gummi gutta fruit. |
| popPK | Okutani_1996 | irrelevant | 0 | 0 | The paper describes the expression and enzymatic inhibition properties of a human protein (Clara cell M r 104), not the pharmacokinetics of the drug garcinia_gummi_gutta_fruit. |
| popPK | Paci_2026 | irrelevant | 0 | 0 | The study describes an electrochemical nanofluidic drug delivery device and its in vitro release characteristics; it does not involve the drug garcinia_gummi_gutta_fruit or report any population pharmacokinetic parameters for it. |
| popPK | Palmer_1987 | irrelevant | 0 | 0 | The paper describes beta-adrenergic regulation in mouse lung tumors and is unrelated to the pharmacokinetics of garcinia_gummi_gutta_fruit. |
| popPK | Peng_2013 | irrelevant | 0 | 0 | The paper is a review of Polygonum cuspidatum, which is a different plant species and unrelated to the subject drug garcinia_gummi_gutta_fruit. |
| popPK | Phimister_2005 | irrelevant | 0 | 0 | The paper studies naphthalene toxicity and glutathione prodrugs in mice, with no mention of garcinia gummi gutta fruit. |
| popPK | Provost_2014 | irrelevant | 0 | 0 | The paper studies air pollution and lung biomarkers in humans, unrelated to the pharmacokinetics of garcinia_gummi_gutta_fruit. |
| PGx | Reynolds_2007 | not_relevant | 0 | 0 | The paper focuses on pulmonary host defense and protein post-translational modifications in mice, containing no data on garcinia_gummi_gutta_fruit or pharmacogenomics. |
| popPK | Roman_2026 | irrelevant | 0 | 0 | The study evaluates the pharmacodynamics and safety of sodium valproate, not the pharmacokinetics of garcinia_gummi_gutta_fruit. |
| PGx | Rose_2010 | not_relevant | 0 | 0 | The paper studies pharmacogenomics of nicotine replacement therapy, not garcinia_gummi_gutta_fruit. |
| popPK | Sarangapani_2002 | irrelevant | 0 | 0 | The paper models the pharmacokinetics of styrene and styrene oxide, not garcinia gummi gutta fruit. |
| popPK | Serih_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of tylosin in geese, not garcinia gummi gutta fruit. |
| popPK | Shashikant_2005 | irrelevant | 0 | 0 | The study investigates rhCC10 (Clara cell secretory protein) in a lamb model, not garcinia_gummi_gutta_fruit. |
| popPK | Song_2026 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of ticagrelor in beagle dogs, not garcinia_gummi_gutta_fruit. |
| PGx | Spear_2019 | not_relevant | 0 | 0 | The paper studies genetic associations with response to asthma medications (SABAs) in African Americans and does not mention or study the pharmacokinetics or pharmacodynamics of garcinia_gummi_gutta_fruit. |
| popPK | Steenvoorden_2025 | irrelevant | 0 | 0 | The study analyzes plasma protein biomarkers associated with acute kidney injury in COVID-19 patients and does not involve the drug garcinia_gummi_gutta_fruit or its pharmacokinetics. |
| popPK | Suzuki_1981 | irrelevant | 0 | 0 | The study investigates the carcinogenic effects of vinyl chloride in mice and contains no pharmacokinetic data or parameters for garcinia_gummi_gutta_fruit. |
| popPK | Suzuki_1983 | irrelevant | 0 | 0 | The paper is a toxicology study on vinyl chloride in mice, not a pharmacokinetic study of garcinia_gummi_gutta_fruit. |
| popPK | Tahir_2016 | irrelevant | 0 | 0 | The study investigates the antioxidant properties and phytochemical profile of Phyllanthus emblica leaves, not the pharmacokinetics of garcinia gummi gutta fruit. |
| PGx | Tang_2008 | not_relevant | 0 | 0 | The paper discusses the effects of bortezomib on pancreatic cancer cells and does not involve the plant garcinia_gummi_gutta_fruit or its pharmacokinetic/pharmacodynamic parameters. |
| PGx | Tsao_2001 | not_relevant | 0 | 0 | The paper focuses on murine CYP2C enzymes and arachidonic acid metabolism, and does not involve garcinia_gummi_gutta_fruit. |
| popPK | Ueshima_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for remimazolam and its metabolite CNS7054, not garcinia_gummi_gutta_fruit. |
| popPK | Umpiérrez_2026 | irrelevant | 0 | 0 | The paper focuses on pharmacokinetic modeling for tacrolimus, not garcinia_gummi_gutta_fruit. |
| popPK | Ventura_2019 | irrelevant | 1 | 0 | The study assesses the effect of Garcinia cambogia on lamotrigine pharmacokinetics, not the pharmacokinetics of Garcinia gummi-gutta fruit itself. |
| PGx | Verschoyle_1993 | not_relevant | 0 | 0 | The paper studies the toxicity of 1-nitronaphthalene in rats, not a pharmacogenomic effect on a drug's PK/PD parameters. |
| popPK | Walker_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and efficacy of ceftazidime, avibactam, and amikacin, not garcinia_gummi_gutta_fruit. |
| popPK | Wassef_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for cefazolin, not garcinia_gummi_gutta_fruit. |
| popPK | West_2001 | irrelevant | 0 | 0 | The study focuses on naphthalene cytotoxicity in mice and rats, not the pharmacokinetics of garcinia_gummi_gutta_fruit. |
| PGx | Willey_1996 | not_relevant | 0 | 0 | The paper discusses xenobiotic metabolism enzyme expression in lung cells and does not mention garcinia_gummi_gutta_fruit or any specific pharmacokinetic/pharmacodynamic parameters for it. |
| popPK | Ynineb_2025 | irrelevant | 0 | 0 | The study focuses on pharmacokinetic modeling of anesthetic and opioid drugs (e.g., propofol, fentanyl) in obese patients and does not mention or measure garcinia_gummi_gutta_fruit. |
| popPK | Yoon_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of bepotastine, not garcinia_gummi_gutta_fruit. |
| popPK | Yu_2017 | irrelevant | 0 | 0 | The study is an in-vitro enzyme inhibition study of Garcinia cambogia (a different species than Garcinia gummi-gutta) and does not report pharmacokinetic parameters for Garcinia gummi-gutta. |
| popPK | Yu_2026 | irrelevant | 0 | 0 | The paper is a retrospective cohort study on prediabetes subtypes and kidney function, containing no pharmacokinetic data or mention of garcinia gummi gutta fruit. |
| PGx | Zha_2026 | not_relevant | 0 | 0 | The paper investigates KRT6A's role in radioresistance in cervical cancer and does not involve garcinia_gummi_gutta_fruit or any pharmacogenomic effects on its PK/PD parameters. |
| PGx | Zhang_2014 | not_relevant | 0 | 0 | The paper focuses on tracheal epithelium recovery in mice and does not involve garcinia_gummi_gutta_fruit or any pharmacogenomic analysis of its PK/PD parameters. |
| popPK | Zhang_2023 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for valproic acid (VPA), not garcinia_gummi_gutta_fruit. |
| popPK | Zhao_2024 | irrelevant | 0 | 0 | The paper describes the pharmacokinetics of the drugs nivolumab and relatlimab, not garcinia_gummi_gutta_fruit. |
| popPK | Zheng_2026 | irrelevant | 0 | 0 | The paper focuses on SARS-CoV-2 entry inhibitors and does not study the pharmacokinetics of garcinia_gummi_gutta_fruit. |
| popPK | Zhong_1994 | irrelevant | 0 | 0 | The study examines vitamin D3 receptor expression in mouse lung adenomas and does not involve garcinia_gummi_gutta_fruit. |
| popPK | de_2020 | irrelevant | 0 | 0 | The paper describes the pharmacokinetics of imipenem, not garcinia_gummi_gutta_fruit. |
| popPK | de_2020_2 | irrelevant | 2 | 0 | The study measures hydroxycitric acid (HCA) from Garcinia cambogia, which is a different botanical species than the target drug Garcinia gummi-gutta, and no quantitative PK parameter values are provided in the evidence. |
| popPK | de_2021 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of imipenem, not garcinia_gummi_gutta_fruit. |
| popPK | unknown_2000 | irrelevant | 0 | 0 | The paper reports inflammation markers in salt miners and does not contain any pharmacokinetic data for garcinia_gummi_gutta_fruit. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bgarcinia_gummi_gutta_fruit%5D&amp;body=Drug%3A%20garcinia_gummi_gutta_fruit%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_garcinia_gummi_gutta_fruit%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
