<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Primisulfuron-methyl&quot;}]"></div>

# Primisulfuron-methyl

- **generic name:** Primisulfuron-methyl
- **T3DB:** [T3D3902](http://www.t3db.ca/toxins/T3D3902) · **PubChem:** [CID 101525](https://pubchem.ncbi.nlm.nih.gov/compound/101525)

## About

Primisulfuron-methyl is a urea herbicide that is used on crop and non- crop areas for the control of grass weeds and many kinds of broad-leaved weeds. The compound is a selective postemergence systemic herbicide that is rapidly absorbed by plants and transported throughout the plant roots and foliage. The herbicide works by blocking cell growth in the active growing regions of the plant. …

- **Category:** Synthetic Toxin, Pesticide
- **Sources and uses:** This is a man-made compound that is used as a pesticide.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3902">T3DB T3D3902</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 86209-51-0</small></p>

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
| 2026-12-06 21:59 | 20:42 | 0/0/0 | 0/0/0 | 0/0/0 | 446,831/11,566 | einfracz / qwen3.8-27b | 23 | 4/19 | 23/0 | 0 |

## Coverage

- **PubMed hits:** 92 matched, 92 returned
- **screened:** 18  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Ahmad_2017.pdf` | Ahmad T et al., Tell-Tale SNPs: The Role of CYP2B6 in M…, Journal of analytical toxic… (2017) | pgx | 8 | [10.1093/jat/bkw135](https://doi.org/10.1093/jat/bkw135) | [28184434](https://www.ncbi.nlm.nih.gov/pubmed/28184434) | metadata signals extractable PGX data (CYP2B6, PK/PD-context) |
| `Kirwan_2012.pdf` | Kirwan CJ et al., Acute kidney injury reduces the hepatic…, Intensive care medicine (2012) | pgx | 5 | [10.1007/s00134-011-2360-8](https://doi.org/10.1007/s00134-011-2360-8) | [22005822](https://www.ncbi.nlm.nih.gov/pubmed/22005822) | metadata signals extractable PGX data (CYP3A) |

<sub>queue written 2026-12-06 21:58 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Ahmad_2017 | not_relevant | 0 | 0 | The paper discusses CYP2B6 polymorphisms and methadone fataliti |
| PGx | Alberti_2015 | not_relevant | 0 | 0 | The paper investigates the role of BORIS in cancer stem cells and 5-FU sensitivity, with no mention of primisulfuron_methyl or any gene-drug interaction affecting its pharmacokinetics or pharmacodynamics. |
| PGx | Bag_2026 | not_relevant | 0 | 0 | The paper is a review of SNP genotyping techniques and probes and does not contain any data or findings regarding the pharmacokinetics or pharmacodynamics of primisulfuron_methyl. |
| popPK | Baltz_1995 | irrelevant | 0 | 0 | The paper is a review on cancer vaccines and contains no information regarding primisulfuron_methyl. |
| popPK | Barry_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for vancomycin, not primisulfuron_methyl. |
| PGx | Bernstein_2025 | not_relevant | 0 | 0 | The paper discusses the application of artificial intelligence in heart failure and is completely unrelated to the pharmacogenomics of primisulfuron_methyl. |
| PGx | Beyer_2018 | not_relevant | 0 | 0 | The paper is a general review of microheterogeneity in recombinant antibodies and is unrelated to primisulfuron_methyl or its pharmacokinetics/pharmacodynamics. |
| popPK | Bickel_1989 | irrelevant | 0 | 0 | The paper discusses 6-chlorobutyl (6-CB) as a model compound for unmetabolizable lipophilic compounds, not primisulfuron_methyl. |
| popPK | Bihorac_2010 | irrelevant | 0 | 0 | The paper is a clinical study on acute kidney injury in trauma patients and does not report any toxicokinetic parameters for primisulfuron methyl. |
| popPK | Binh_2015 | irrelevant | 0 | 0 | The paper studies colistin in humans and does not report data for primisulfuron_methyl. |
| PGx | Blom_2000 | not_relevant | 0 | 0 | The paper discusses genetic determinants of hyperhomocysteinaemia and MTHFR variants but does not mention primisulfuron-methyl or its pharmacokinetics/pharmacodynamics. |
| PGx | Boccaccino_2022 | not_relevant | 0 | 0 | The paper evaluates clinical outcomes in mCRC patients and does not mention primisulfuron_methyl or its pharmacokinetics/pharmacodynamics. |
| popPK | Chan_2016 | irrelevant | 0 | 0 | The paper describes an auditory injury model for noise exposure in chinchillas and humans, with no mention of primisulfuron methyl or any related toxicokinetic parameters. |
| PGx | Chételat_2013 | not_relevant | 0 | 0 | The paper reviews neuroimaging biomarkers for Alzheimer's disease in APOE4 carriers and does not mention primisulfuron_methyl or any pharmacokinetic/pharmacodynamic effects of the drug. |
| PGx | Cohen_2016 | not_relevant | 0 | 0 | The paper discusses general aging, genetics, and telomeres but does not report any pharmacokinetic or pharmacodynamic effects of gene variants on primisulfuron methyl. |
| popPK | Collins_1997 | irrelevant | 0 | 0 | The paper is a methodological review of the comet assay for DNA damage and contains no toxicokinetic parameters for primisulfuron_methyl. |
| popPK | Collins_1998 | irrelevant | 0 | 0 | The paper is a review on molecular epidemiology and biomarkers for cancer research, with no mention of primisulfuron_methyl or its toxicokinetic parameters. |
| popPK | Cook_2010 | irrelevant | 0 | 0 | The paper is a meta-analysis of epidemiological studies on smoking and esophageal cancer risk, containing no kinetic parameters or toxicokinetic data for primisulfuron_methyl. |
| popPK | Davis_2021 | irrelevant | 0 | 0 | The paper is an epidemiological study on Pelvic Inflammatory Disease in humans and contains no toxicokinetic data for primisulfuron_methyl. |
| popPK | De_2009 | irrelevant | 0 | 0 | The paper is a clinical study on preoperative anemia and acute kidney injury in humans and contains no data regarding primisulfuron_methyl. |
| PGx | Dong_2018 | not_relevant | 0 | 0 | The paper focuses on genetic risk prediction for Barrett's esophagus and esophageal adenocarcinoma and does not investigate the pharmacokinetic or pharmacodynamic effects of primisulfuron_methyl. |
| popPK | Doubrovin_2003 | irrelevant | 0 | 0 | The paper focuses on a reporter gene system and xanthine pharmacokinetics, with no mention or data for primisulfuron_methyl. |
| PGx | Ferrati-Fidelin_2016 | not_relevant | 0 | 0 | The paper describes a case of tuberculosis and does not mention primisulfuron_methyl or any pharmacogenomic effects. |
| PGx | Fonseca_2025 | not_relevant | 0 | 0 | The paper is about forensic genetics and STR profiling in twins, unrelated to the pharmacokinetics or pharmacodynamics of primisulfuron_methyl. |
| popPK | Fujimoto_1981 | irrelevant | 0 | 0 | The paper studies the electrophysiological and hemodynamic effects of diltiazem in dogs and contains no information on primisulfuron_methyl. |
| popPK | Gaines_2021 | irrelevant | 0 | 0 | The paper reports kinetic parameters (half-lives) for radiocesium (137Cs) in white-tailed deer, not for the subject substance primisulfuron_methyl. |
| PGx | Gallamini_2013 | not_relevant | 0 | 0 | The paper discusses Hodgkin lymphoma prognosis and therapies (ABVD, BV) but does not mention primisulfuron_methyl or any pharmacogenomic effects on its PK/PD parameters. |
| popPK | Garle_1994 | irrelevant | 0 | 0 | The paper is a review on in vitro cytotoxicity methods and does not report any kinetic parameters for primisulfuron_methyl. |
| popPK | Gilboa_2008 | irrelevant | 0 | 0 | The paper analyzes the association between maternal BMI and birth outcomes and does not contain any data on primisulfuron_methyl. |
| popPK | Greco_2022 | irrelevant | 0 | 0 | The paper is a clinical study on prostate cancer radiotherapy and does not contain any data on the toxicokinetics of primisulfuron_methyl. |
| popPK | Green_2026 | irrelevant | 0 | 0 | The paper is a review of orthopaedic surgical decision making and acetabular morphology, containing no information about primisulfuron_methyl. |
| PGx | Hasselbalch_2019 | not_relevant | 0 | 0 | The paper discusses interferon-alpha treatment for myeloproliferative neoplasms and does not mention primisulfuron_methyl or its pharmacogenomics. |
| popPK | Hoet_2012 | irrelevant | 0 | 0 | The paper focuses on the toxicokinetics of indium, not primisulfuron_methyl. |
| PGx | Hubáček_2016 | not_relevant | 0 | 0 | The paper discusses the genetic basis of dyslipidemia and does not mention primisulfuron_methyl or its pharmacokinetics/pharmacodynamics. |
| popPK | Huntington-Moskos_2026 | irrelevant | 0 | 0 | The paper focuses on exposure assessment for vinyl chloride, ethylene dichloride, and benzene, and does not mention or provide any kinetic parameters for primisulfuron_methyl. |
| popPK | Huschek_2006 | irrelevant | 0 | 0 | The paper describes an ecotoxicological monitoring approach for river systems using bioassays and does not report any toxicokinetic parameters for primisulfuron-methyl. |
| popPK | Karatela_2027 | irrelevant | 0 | 0 | no_text gate: only 140 chars of text extracted (&lt; 400) |
| PGx | Kirwan_2012 | not_relevant | 0 | 0 | The paper focuses on the drug midazolam and its pharmacokinetics, not primisulfuron_methyl. |
| PGx | Kusaba_2013 | not_relevant | 0 | 0 | The paper reviews the molecular mechanisms of leaf senescence in plants and does not mention primisulfuron_methyl or any pharmacokinetic/pharmacodynamic parameters. |
| PGx | Levy_2007 | not_relevant | 0 | 0 | The paper discusses ADHD and psychostimulants (specifically regarding COMT/DAT-1), not primisulfuron-methyl. |
| PGx | Li_2024 | not_relevant | 0 | 0 | The paper focuses on EGFR mutations in lung cancer and EGFR-TKIs, not pharmacogenomics of primisulfuron-methyl. |
| PGx | Limdi_2010 | not_relevant | 0 | 0 | This is a general review on pharmacogenetics using examples like warfarin and tamoxifen, with no data or discussion on primisulfuron_methyl. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The paper focuses on root architectural geometry and transcriptomics in plants under drought conditions and does not contain any toxicokinetic data for primisulfuron_methyl. |
| popPK | Liu_2026_2 | irrelevant | 0 | 0 | The paper is a clinical study on the Systemic Immune-Inflammation Index (SII) and mortality in aspiration pneumonia, with no data on primisulfuron methyl toxicokinetics. |
| popPK | Martens_2012 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Mion_2010 | not_relevant | 0 | 0 | The paper studies semantic memory and brain metabolism in patients with semantic dementia, and contains no information on primisulfuron_methyl, its PK/PD, or any pharmacogenomic effects. |
| popPK | Monti_2007 | irrelevant | 0 | 0 | The paper is a clinical survey on renal replacement therapy practices and does not report any toxicokinetic parameters for primisulfuron_methyl. |
| PGx | Mustafa_2025 | not_relevant | 0 | 0 | The paper focuses on Cerebrotendinous Xanthomatosis (CYP27A1 variants) and does not mention primisulfuron_methyl or its pharmacokinetics/pharmacodynamics. |
| PGx | Navarro_2001 | not_relevant | 0 | 0 | The provided text contains no information about gene variants or pharmacokinetic parameters. |
| popPK | Nilsson_2001 | irrelevant | 0 | 0 | The paper is an epidemiological review of environmental tobacco smoke and lung/heart disease, containing no kinetic data for primisulfuron_methyl. |
| popPK | Pan_2026 | irrelevant | 0 | 0 | The paper investigates the toxicokinetics and toxicity of polymyxin B, not primisulfuron_methyl. |
| popPK | Patt_1991 | irrelevant | 0 | 0 | The paper is a clinical review of arterial chemotherapy for colorectal cancer and contains no toxicokinetic parameters for primisulfuron_methyl. |
| popPK | Pelkonen_1986 | irrelevant | 0 | 0 | The paper is a general discussion of host susceptibility in organic solvent toxicity and does not report kinetic parameters for primisulfuron_methyl. |
| PGx | Peng_2020 | not_relevant | 0 | 0 | The paper describes a diagnostic assay for folate metabolism genes (MTHFR/MTRR) and does not investigate primisulfuron_methyl. |
| popPK | Pickles_2020 | irrelevant | 0 | 0 | The paper focuses on the pharmacodynamics and efficacy of BRAF inhibitors (encorafenib, PLX8394, vemurafenib) in cancer cell lines and does not mention or report any toxicokinetic parameters for primisulfuron_methyl. |
| PGx | Plant_2006 | not_relevant | 0 | 0 | The paper is a general review of genomic data usage in ADME and does not discuss primisulfuron-methyl. |
| PGx | Pochapsky_2019 | not_relevant | 0 | 0 | The paper discusses NMR structures of cytochrome P450 enzymes but does not report pharmacogenomic effects on PK/PD parameters for primisulfuron_methyl. |
| popPK | Pope_2014 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Ricci_2011 | irrelevant | 0 | 0 | The paper discusses in vitro DNA binding kinetics and synthetic biology mechanisms, containing no data for primisulfuron_methyl. |
| PGx | Rugo_2018 | not_relevant | 0 | 0 | The paper studies etirinotecan pegol, not primisulfuron-methyl. |
| PGx | Sadee_2023 | not_relevant | 0 | 0 | General review on pharmacogenomics principles; no specific data on primisulfuron methyl. |
| popPK | Salines_2012 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Servi_2022 | irrelevant | 0 | 0 | The paper reports on noise exposure and hearing loss in humans and contains no data regarding primisulfuron_methyl. |
| popPK | Sherman_1989 | irrelevant | 0 | 0 | The paper studies the toxicokinetics of tacrine (THA), not primisulfuron_methyl. |
| PGx | Shi_2001 | not_relevant | 0 | 0 | The paper is a review of high-throughput genotyping technologies and does not report specific pharmacogenomic effects for primisulfuron_methyl. |
| PGx | Shi_2002 | not_relevant | 0 | 0 | The paper is a general review of genotyping technologies and does not mention primisulfuron_methyl or any specific pharmacogenomic effects on PK/PD parameters. |
| popPK | Shou_2022 | irrelevant | 0 | 0 | The paper focuses on heavy metal pollution in sediments and waters in Tianjin, China, and contains no data or kinetic parameters for primisulfuron_methyl. |
| popPK | Sorli_2019 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of colistin (and its prodrug colistimethate) in humans, and does not mention or provide data for primisulfuron-methyl. |
| popPK | Strom_2000 | irrelevant | 0 | 0 | The paper is a general overview of epidemiologic research methods and contains no data or kinetic parameters for primisulfuron_methyl. |
| PGx | Thandassery_2016 | not_relevant | 0 | 0 | The paper discusses non-invasive scores for liver fibrosis in Hepatitis C patients and does not mention primisulfuron-methyl or any pharmacogenomic analysis. |
| PGx | Thomas_2002 | not_relevant | 0 | 0 | The paper discusses plant genetics and nitrogen metabolism, unrelated to the pharmacokinetics or pharmacodynamics of primisulfuron-methyl. |
| popPK | Thrift_2014 | irrelevant | 0 | 0 | The paper is an epidemiological study on alcohol consumption and Barrett's esophagus risk, containing no toxicokinetic parameters for primisulfuron_methyl. |
| PGx | Tutton_2014 | not_relevant | 0 | 0 | The paper is a meta-analysis of FDA/PharmGKB labels and does not contain specific PK/PD data for primisulfuron_methyl. |
| popPK | Valentin_2000 | irrelevant | 0 | 0 | The paper is a review on venom and mammalian secreted phospholipases A2, completely unrelated to primisulfuron-methyl toxicokinetics. |
| popPK | Valuyeu_2026 | irrelevant | 0 | 0 | The paper discusses a read-across framework for corrosive acids and bases and does not contain any toxicokinetic parameters for primisulfuron_methyl. |
| popPK | Vázquez-Arias_2023 | irrelevant | 0 | 0 | The paper studies trace element uptake in seaweed (*Fucus vesiculosus*) and does not mention or measure toxicokinetic parameters for primisulfuron_methyl. |
| popPK | Welander_1992 | irrelevant | 0 | 0 | The paper discusses CA 125 as a biomarker for ovarian cancer and contains no information regarding primisulfuron-methyl. |
| PGx | Wong_2000 | not_relevant | 0 | 0 | The paper discusses dopamine receptor polymorphisms and neuropsychiatric diseases, providing no information regarding primisulfuron_methyl. |
| popPK | Wu_2024 | irrelevant | 0 | 0 | The paper is a sociological study on farmers' willingness to participate in waste disposal and contains no toxicokinetic data for primisulfuron_methyl. |
| PGx | Yang_2018 | not_relevant | 0 | 0 | The paper describes a sensor for DNA base mismatch detection and does not contain any data on primisulfuron-methyl pharmacokinetics or pharmacodynamics. |
| popPK | Zagadou_2016 | irrelevant | 0 | 0 | The paper concerns impulse noise injury prediction and auditory biomechanics, with no mention of primisulfuron_methyl. |
| PGx | Zhou_2019 | not_relevant | 0 | 0 | The paper studies vitamin D binding protein variants, not pharmacogenomics of primisulfuron-methyl. |
| popPK | Zou_2023 | irrelevant | 0 | 0 | The paper is a review on the relationship between physical activity and cognitive performance using eye-based measures and contains no data regarding the toxicokinetics of primisulfuron_methyl. |
| popPK | de_2013 | irrelevant | 0 | 0 | The paper does not contain any data or kinetic parameters for primisulfuron_methyl; it focuses on general CNS pharmacokinetics and other unrelated drugs. |
| popPK | Álvaro_2016 | irrelevant | 0 | 0 | The paper is an environmental study on heavy metal biomonitoring in crabs and does not involve primisulfuron_methyl. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bprimisulfuron_methyl%5D&amp;body=Drug%3A%20primisulfuron_methyl%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_primisulfuron_methyl%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
