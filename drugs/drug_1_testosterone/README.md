<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;1-Testosterone&quot;}]"></div>

# 1-Testosterone

- **generic name:** 1-Testosterone
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB01481](https://go.drugbank.com/drugs/DB01481) · **PubChem:** [CID 236666](https://pubchem.ncbi.nlm.nih.gov/compound/236666)
- **molar mass:** 288.4244 g/mol (C19H28O2) — DrugBank
- **groups:** illicit, investigational

## About

**Description.** 1-Testosterone is an anabolic steroid that differs from testosterone by having a 1,2-double bond instead of 4,5-double bond in its A ring.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB01481">DrugBank DB01481</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Rijk_2009_yEGFP](drugs/drug_1_testosterone/pd_Rijk_2009_yEGFP.md) | yeast enhanced green fluorescent protein (yEGFP) biomarker turnover ← testosterone | — | Rijk JC et al., Detection of anabolic steroids in dieta…, Analytica chimica acta (2009) | [10.1016/j.aca.2008.09.014](https://doi.org/10.1016/j.aca.2008.09.014) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=1_testosterone).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| — | prostate gland | `AR` target | DrugBank actor |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-11 22:00 | 17:53 | 0/0/0 | 1/0/0 | 0/0/0 | 673,940/90,948 | einfracz / qwen3.8-27b | 9 | 2/7 | 9/0 | 0 |

## Coverage

- **PubMed hits:** 8777 matched, 228 returned
- **screened:** 9  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_21 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Borowy_1988.pdf` | Borowy NK et al., Ro 15-0216: a nitroimidazole compound a…, Annals of tropical medicine… (1988) | pd | 5 | [10.1080/00034983.1988.11812203](https://doi.org/10.1080/00034983.1988.11812203) | [3401068](https://www.ncbi.nlm.nih.gov/pubmed/3401068) | metadata signals extractable PD data (IC50) |
| `Kuipers-Connarn_2025.pdf` | Kuipers-Connarn JN et al., Clinical Pharmacology Characterization…, Journal of clinical pharmac… (2025) | pd | 5 | [10.1002/jcph.70074](https://doi.org/10.1002/jcph.70074) | [40765197](https://www.ncbi.nlm.nih.gov/pubmed/40765197) | metadata signals extractable PD data (exposure-response) |
| `Kuschner_1995.pdf` | Kuschner WG et al., Pulmonary responses to purified zinc ox…, Journal of investigative me… (1995) | pd | 5 |  | [7552586](https://www.ncbi.nlm.nih.gov/pubmed/7552586) | metadata signals extractable PD data (exposureresponse) |
| `Pihoker_1998.pdf` | Pihoker C et al., Pharmacokinetics and pharmacodynamics o…, The Journal of clinical end… (1998) | pd | 5 | [10.1210/jcem.83.4.4744](https://doi.org/10.1210/jcem.83.4.4744) | [9543135](https://www.ncbi.nlm.nih.gov/pubmed/9543135) | metadata signals extractable PD data (sigmoid) |
| `Gossen_2001.pdf` | Gossen BD et al., First Report of Resistance to Benomyl F…, Plant disease (2001) | pd | 4 | [10.1094/PDIS.2001.85.11.1206C](https://doi.org/10.1094/PDIS.2001.85.11.1206C) | [30823171](https://www.ncbi.nlm.nih.gov/pubmed/30823171) | metadata signals extractable PD data (EC50) |
| `Hussain_2017.pdf` | Hussain A et al., The differential effects of systemic va…, European journal of cardio-… (2017) | pd | 4 | [10.1093/ejcts/ezw410](https://doi.org/10.1093/ejcts/ezw410) | [28164217](https://www.ncbi.nlm.nih.gov/pubmed/28164217) | metadata signals extractable PD data (EC50) |
| `Kakorin_1996.pdf` | Kakorin S et al., Electro-optics of membrane electroporat…, Biophysical chemistry (1996) | pd | 4 | [10.1016/0301-4622(95)00090-9](https://doi.org/10.1016/0301-4622(95)00090-9) | [8679914](https://www.ncbi.nlm.nih.gov/pubmed/8679914) | metadata signals extractable PD data (Emax) |
| `Reilly_1992.pdf` | Reilly CF et al., Plasminogen activator inhibitor-1 binds…, The Journal of biological c… (1992) | pd | 4 |  | [1512250](https://www.ncbi.nlm.nih.gov/pubmed/1512250) | metadata signals extractable PD data (IC50) |
| `Tomkins_1995.pdf` | Tomkins PT et al., BTS 71 412: in vitro profile of a novel…, International journal of im… (1995) | pd | 4 | [10.1016/0192-0561(95)00024-v](https://doi.org/10.1016/0192-0561(95)00024-v) | [7591359](https://www.ncbi.nlm.nih.gov/pubmed/7591359) | metadata signals extractable PD data (IC50) |
| `Xia_2019.pdf` | Xia F et al., Salpratlactones A and B: A Pair of cis-…, Organic letters (2019) | pd | 4 | [10.1021/acs.orglett.9b01527](https://doi.org/10.1021/acs.orglett.9b01527) | [31268339](https://www.ncbi.nlm.nih.gov/pubmed/31268339) | metadata signals extractable PD data (EC50) |
| `Zhang_2017.pdf` | Zhang ZJ et al., Lycoplanine A, a C16N Lycopodium Alkalo…, Organic letters (2017) | pd | 4 | [10.1021/acs.orglett.7b02293](https://doi.org/10.1021/acs.orglett.7b02293) | [28829141](https://www.ncbi.nlm.nih.gov/pubmed/28829141) | metadata signals extractable PD data (IC50) |
| `Zhao_1999.pdf` | Zhao X et al., Effects of quercetin on the release of…, Journal of ethnopharmacology (1999) | pd | 4 | [10.1016/s0378-8741(99)00055-0](https://doi.org/10.1016/s0378-8741(99)00055-0) | [10617062](https://www.ncbi.nlm.nih.gov/pubmed/10617062) | metadata signals extractable PD data (IC50) |
| `Franke_2008.pdf` | Franke RM et al., Influence of solute carriers on the pha…, Clinical pharmacology and t… (2008) | pgx | 8 | [10.1038/clpt.2008.94](https://doi.org/10.1038/clpt.2008.94) | [18509328](https://www.ncbi.nlm.nih.gov/pubmed/18509328) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Hou_2017.pdf` | Hou ZY et al., Pharmacokinetics and relative bioavaila…, International journal of cl… (2017) | pgx | 8 | [10.5414/CP202968](https://doi.org/10.5414/CP202968) | [28438257](https://www.ncbi.nlm.nih.gov/pubmed/28438257) | metadata signals extractable PGX data (HLA-B*58, PK/PD-context) |
| `Rau_2006.pdf` | Rau T et al., High-dose methotrexate in pediatric acu…, Clinical pharmacology and t… (2006) | pgx | 8 | [10.1016/j.clpt.2006.08.012](https://doi.org/10.1016/j.clpt.2006.08.012) | [17112803](https://www.ncbi.nlm.nih.gov/pubmed/17112803) | metadata signals extractable PGX data (ABCC2, PK/PD-context) |
| `Roy_2006.pdf` | Roy JN et al., Cyp3A4, Cyp3A5, and MDR-1 genetic influ…, Pharmacogenetics and genomi… (2006) | pgx | 8 | [10.1097/01.fpc.0000220571.20961.dd](https://doi.org/10.1097/01.fpc.0000220571.20961.dd) | [16906020](https://www.ncbi.nlm.nih.gov/pubmed/16906020) | metadata signals extractable PGX data (Cyp3A4, PK/PD-context) |
| `Zhang_2008.pdf` | Zhang WX et al., Influence of uridine diphosphate (UDP)-…, Xenobiotica; the fate of fo… (2008) | pgx | 8 | [10.1080/00498250802488585](https://doi.org/10.1080/00498250802488585) | [18946804](https://www.ncbi.nlm.nih.gov/pubmed/18946804) | metadata signals extractable PGX data (ABCC2, PK/PD-context) |
| `Kees_2001.pdf` | Kees F et al., Pharmacokinetics of therapeutic doses o…, British journal of clinical… (2001) | pgx | 7 | [10.1046/j.0306-5251.2001.01512.x](https://doi.org/10.1046/j.0306-5251.2001.01512.x) | [11736884](https://www.ncbi.nlm.nih.gov/pubmed/11736884) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Hecht_2006.pdf` | Hecht SS et al., Comparison of polymorphisms in genes in…, Cancer epidemiology, biomar… (2006) | pgx | 5 | [10.1158/1055-9965.EPI-06-0173](https://doi.org/10.1158/1055-9965.EPI-06-0173) | [17035385](https://www.ncbi.nlm.nih.gov/pubmed/17035385) | metadata signals extractable PGX data (CYP1A1MspI) |
| `Morita_2000.pdf` | Morita S et al., Steady-state plasma levels of nortripty…, Journal of clinical psychop… (2000) | pgx | 5 | [10.1097/00004714-200004000-00005](https://doi.org/10.1097/00004714-200004000-00005) | [10770451](https://www.ncbi.nlm.nih.gov/pubmed/10770451) | metadata signals extractable PGX data (CYP2D6) |
| `Varela_2026.pdf` | Varela L et al., Masculinizing hormone therapy in latent…, Molecular genetics and meta… (2026) | pgx | 5 | [10.1016/j.ymgme.2026.110282](https://doi.org/10.1016/j.ymgme.2026.110282) | [42843181](https://www.ncbi.nlm.nih.gov/pubmed/42843181) | metadata signals extractable PGX data (CYP3A4) |

<sub>queue written 2026-12-11 21:57 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ayoub_2010 | irrelevant | 0 | 0 | The paper is a mechanistic signaling study of the PAR1 receptor in cell lines and does not report pharmacokinetic parameters for testosterone. |
| PGx | Banjoko_2010 | not_relevant | 0 | 0 | The study focuses on acetylation pharmacogenetics and renal function in diabetes, and does not investigate the pharmacokinetic or pharmacodynamic parameters of testosterone. |
| popPK | Barzel_2026 | irrelevant | 0 | 0 | The paper is a review of pharmacokinetic models for therapeutic enzymes in lysosomal storage diseases and does not involve the drug 1_testosterone. |
| popPK | Bellanti_2017 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of deferiprone, not 1_testosterone. |
| popPK | Bettschart-Wolfensberger_1999 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of medetomidine in ponies, not testosterone. |
| PGx | Bleier_2012 | not_relevant | 0 | 0 | The paper reports regional expression patterns of MDR1/P-glycoprotein in nasal mucosa of patients with chronic rhinosinusitis and does not investigate the pharmacokinetics or pharmacodynamics of testosterone. |
| popPK | Bloomingdale_2026 | irrelevant | 0 | 0 | The paper describes a software platform (PMxAgent) and uses simulated data for benchmarking, containing no specific pharmacokinetic parameter values for testosterone. |
| popPK | Bovee_2009 | irrelevant | 0 | 0 | The study is an inter-laboratory validation of a yeast bioassay for estrogenic activity, using testosterone only as a negative control, and does not report pharmacokinetic parameters for testosterone. |
| popPK | Breilh_2001 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for cefepime, not 1_testosterone. |
| popPK | Bräm_2026 | irrelevant | 0 | 0 | The paper describes a methodological framework for automated pharmacometric modeling using warfarin and generic data, with no study or parameters for 1_testosterone. |
| PGx | Cabantous_2009 | not_relevant | 0 | 0 | The paper investigates the association between IL-4 variants and malaria severity; it does not report pharmacokinetic or pharmacodynamic effects of testosterone. |
| popPK | Cao_2026 | irrelevant | 0 | 0 | The paper is a clinical trial on orthodontic pain and protein levels, not a pharmacokinetic study of testosterone. |
| popPK | Carmichael_2003 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for hydroxychloroquine, not 1_testosterone. |
| popPK | Catalina_2007 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of growth hormone (GH), not testosterone. |
| popPK | Chandler_1997 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of tissue plasminogen activator (TPA), not 1_testosterone. |
| PGx | Chirumbolo_2016 | not_relevant | 0 | 0 | The paper discusses ADIPOQ gene variants and cardiovascular disease/diabetes risk, unrelated to testosterone pharmacokinetics or pharmacodynamics. |
| popPK | Chittrakarn_2009 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for ivermectin in cats, not for testosterone. |
| PGx | Cladera_2006 | not_relevant | 0 | 0 | The paper discusses bacterial taxonomy and anaerobic metabolism, not pharmacogenomics of testosterone. |
| popPK | Clemente_2024 | irrelevant | 0 | 0 | The study is a DCE-MRI pharmacokinetic modeling analysis for prostate cancer using gadolinium contrast, not a PK study of testosterone. |
| PGx | Comer_2005 | not_relevant | 0 | 0 | The paper investigates the pharmacology of BB-10153 in animals and does not mention testosterone or any pharmacogenomic effects. |
| popPK | Costa_2026 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for lamivudine, not testosterone. |
| popPK | Cremers_2002 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of busulfan, not testosterone. |
| popPK | Davis_2004 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and physiology of Urocortin-1, not testosterone. |
| popPK | Dehghani_2016 | irrelevant | 0 | 0 | The paper focuses on 13C NMR analysis of brain energy metabolism in rats and does not study the pharmacokinetics of testosterone. |
| popPK | Ding_2004 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of octreotide, not testosterone. |
| popPK | Dong_2021 | irrelevant | 0 | 0 | The paper studies the photophysical properties of a Bodipy derivative, not the pharmacokinetics of 1_testosterone. |
| popPK | Duarte_2015 | irrelevant | 0 | 0 | The study focuses on brain energy metabolism and lactate utilization using MRS, and does not report pharmacokinetic parameters for testosterone. |
| popPK | Fan_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of atomoxetine, not 1_testosterone. |
| popPK | Ferl_2007 | irrelevant | 0 | 0 | The paper describes a pharmacokinetic model for the radiotracer 18F-FDG in mice, not for the drug 1_testosterone. |
| popPK | Fonseka_2018 | irrelevant | 0 | 0 | The paper describes single-cell immunology in rheumatoid arthritis and does not contain any pharmacokinetic data for testosterone. |
| popPK | Ford_2026 | irrelevant | 0 | 0 | The paper describes a neuroimaging study of retinal vasculopathy and contains no pharmacokinetic data for testosterone. |
| PGx | Forester_2020 | not_relevant | 0 | 0 | The study investigates pharmacogenomic testing for antidepressants, not testosterone. |
| popPK | Forn-Cuní_2026 | irrelevant | 0 | 0 | The study focuses on bedaquiline and clarithromycin in zebrafish, not 1_testosterone. |
| popPK | Fraga_2020 | irrelevant | 0 | 0 | The paper describes the catalytic and physical properties of a lipase immobilized on cell debris and contains no pharmacokinetic data for 1-testosterone. |
| PGx | Franke_2008 | not_relevant | 0 | 0 | The paper focuses on CYP3A4 probes (midazolam/erythromycin) and solute carriers, not testosterone pharmacokinetics or pharmacodynamics. |
| popPK | Fritz_2021 | irrelevant | 0 | 0 | The paper describes a novel MRI imaging sequence (MESMERISED) for brain tissue microstructure and contains no pharmacokinetic data for testosterone. |
| popPK | Fujimoto_2024 | irrelevant | 0 | 0 | The paper is a study on adolescent mental health and has no relevance to testosterone pharmacokinetics. |
| popPK | Girault_2019 | irrelevant | 0 | 0 | The study investigates brain energy metabolism using glucose in rats and does not involve the drug 1_testosterone. |
| popPK | Gossen_2001 | irrelevant | 0 | 0 | The paper describes fungicide resistance in fungi and contains no pharmacokinetic data for testosterone. |
| popPK | Grewal_2026 | irrelevant | 0 | 0 | The paper is a clinical rehabilitation study regarding virtual reality for brain injury and contains no pharmacokinetic data for testosterone. |
| PGx | Góth_2005 | not_relevant | 0 | 0 | The paper discusses a catalase mutation and its association with diabetes, with no mention of testosterone pharmacokinetics or pharmacodynamics. |
| popPK | Hatton_2001 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of factor VII and prothrombin in rabbits, not the drug testosterone. |
| PGx | Hecht_2006 | not_relevant | 0 | 0 | The paper investigates PAH (phenanthrene) metabolism in smokers, not the pharmacokinetics or pharmacodynamics of testosterone. |
| popPK | Heida_2026 | irrelevant | 0 | 0 | The study focuses on mycophenolic acid and tacrolimus; testosterone is not mentioned or studied. |
| PGx | Heng_2022 | not_relevant | 0 | 0 | The paper focuses on the genomics and enzymatic potential of the bacterium Iocasia fonsfrigidae and contains no information regarding testosterone or human pharmacogenomics. |
| PGx | Hou_2017 | not_relevant | 0 | 0 | The study evaluates the bioequivalence of allopurinol formulations, not testosterone, and does not report a pharmacogenomic effect on the PK/PD of the target drug. |
| popPK | Hsu_2026 | irrelevant | 0 | 0 | The paper is a methodological simulation study assessing covariate identification power and accuracy, with no specific drug (1_testosterone) or actual pharmacokinetic parameter values reported. |
| popPK | Hu_2010 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for propofol, not 1_testosterone. |
| popPK | Hussain_2017 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of vasopressors on pulmonary artery tension and does not involve the pharmacokinetics of testosterone. |
| popPK | Ibrahim_2026 | irrelevant | 0 | 0 | The study focuses on paclitaxel and sNfL dynamics in breast cancer patients and does not involve testosterone or its pharmacokinetics. |
| PGx | Iwahashi_2014 | not_relevant | 0 | 0 | The paper discusses GSK3B polymorphisms and lithium response, which is irrelevant to the drug testosterone. |
| PGx | Jacobs_2005 | not_relevant | 0 | 0 | The paper focuses on plant biology (Arabidopsis thaliana) and vascular patterning, and does not mention testosterone or human pharmacogenomics. |
| popPK | Jain_2026 | irrelevant | 0 | 0 | The study focuses on Granzyme B as a biomarker for nivolumab therapy in lung cancer and does not contain any pharmacokinetic data for 1-testosterone. |
| PGx | Jastrzebska_2005 | not_relevant | 0 | 0 | The paper focuses on genetic polymorphisms affecting fibrinolytic markers (PAI-1, ACE) and does not mention testosterone or any pharmacokinetic/pharmacodynamic parameters related to it. |
| popPK | Ji_2023 | irrelevant | 0 | 0 | The study investigates the efficacy of a cognitive-behavioral therapy intervention for gaming disorder in adolescents and contains no pharmacokinetic data or parameters for testosterone. |
| popPK | Jia_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of rivaroxaban, not testosterone. |
| PGx | Joseph_2025 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects for thiopurines (6-MP), not for testosterone. |
| popPK | Kakorin_1996 | irrelevant | 0 | 0 | The paper discusses membrane electroporation and optical properties of lipid bilayers, not the pharmacokinetics of 1_testosterone. |
| popPK | Kamal_2026 | irrelevant | 0 | 0 | The paper is an MRI imaging study of the pancreas and does not contain any pharmacokinetic data for 1_testosterone. |
| popPK | Kang_2026 | irrelevant | 0 | 0 | The study focuses on pharmacokinetics of multiple myeloma drugs (carfilzomib, lenalidomide, etc.) and does not involve testosterone. |
| PGx | Kees_2001 | not_relevant | 0 | 0 | The paper investigates the pharmacokinetics of tropisetron and its relationship to CYP2D6 activity, not the pharmacogenomics of testosterone. |
| popPK | Kernohan_2005 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of yohimbine and L-arginine, not testosterone. |
| popPK | Knieling_2022 | irrelevant | 0 | 0 | The paper describes a contrast-enhanced ultrasound study for cerebral perfusion in neonates, not a pharmacokinetic study of testosterone. |
| popPK | Komatsu_2026 | irrelevant | 0 | 0 | The paper describes a population pharmacokinetic model for cibenzoline, not testosterone. |
| popPK | Konsil_2002 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for carbamazepine and its metabolite, not for 1_testosterone. |
| popPK | Kuipers-Connarn_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of xaluritamig, not testosterone. |
| popPK | Kumar_2012 | irrelevant | 0 | 0 | The study evaluates the antiparasitic efficacy of piperine in goldfish and does not involve the pharmacokinetics of testosterone. |
| popPK | Labrador-Espinosa_2026 | irrelevant | 0 | 0 | The paper investigates tau biomarkers in Alzheimer's disease and does not report pharmacokinetic parameters for testosterone. |
| popPK | Lai_2018 | irrelevant | 0 | 0 | The paper is a 13C MRS study of cerebral metabolic flux in mice, not a pharmacokinetic study of testosterone. |
| PGx | Lamharzi_2003 | not_relevant | 0 | 0 | The study investigates the association between SRD5A2 polymorphisms and prostate cancer risk, not the effect of these variants on the pharmacokinetic or pharmacodynamic parameters of exogenous testosterone. |
| popPK | Lauenstein_2014 | irrelevant | 0 | 0 | The paper is an in vitro immunotoxicity study of industrial chemicals in lung slices and does not study testosterone pharmacokinetics. |
| PGx | Lee_1998 | not_relevant | 0 | 0 | The paper studies the metabolism of nonylphenol, not testosterone. |
| popPK | Lekamge_2019 | irrelevant | 0 | 0 | The paper investigates the ecotoxicity and trophic transfer of silver nanoparticles in Daphnia, which is unrelated to the pharmacokinetics of 1_testosterone. |
| PGx | León-Reyes_2022 | not_relevant | 0 | 0 | The paper examines the association between a genetic variant and lipid levels (triglycerides) in a general population context, with no mention of the drug testosterone. |
| popPK | Li_2008 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Nickel (63Ni-NiCl2), not 1_testosterone. |
| popPK | Li_2016 | irrelevant | 0 | 0 | The paper analyzes the pharmacokinetics of trastuzumab emtansine (T-DM1), not 1_testosterone. |
| popPK | Li_2018 | irrelevant | 0 | 0 | The study investigates T-type calcium channel activity and heart rate regulation in mice, not the pharmacokinetics of testosterone. |
| PGx | Li_2019 | not_relevant | 0 | 0 | The paper focuses on forensic kinship analysis using STR and SNP data and does not investigate pharmacogenomic effects on testosterone pharmacokinetics or pharmacodynamics. |
| popPK | Li_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of fluticasone propionate and salmeterol xinafoate, not 1_testosterone. |
| popPK | Li_2025 | irrelevant | 0 | 0 | The study focuses on the synthesis and antifungal activity of β-carboline derivatives and does not involve the pharmacokinetics of testosterone. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics and pharmacodynamics of PF-06804103, not testosterone. |
| popPK | Li_2026_2 | irrelevant | 0 | 0 | The study characterizes the population pharmacokinetics of gotistobart, not testosterone. |
| popPK | Liao_2023 | irrelevant | 0 | 0 | The paper is a magnetic resonance imaging (MRI) technique study and contains no pharmacokinetic data for testosterone. |
| popPK | Lim_2026 | irrelevant | 0 | 0 | The study concerns the pharmacokinetics of osimertinib, not 1_testosterone. |
| popPK | Liu_1996 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and pharmacodynamics of diltiazem, not 1_testosterone. |
| popPK | Liu_2015 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for loganin, ferulic acid, and stilbene glucoside, not testosterone. |
| popPK | Locchi_2003 | irrelevant | 0 | 0 | The paper describes a respiratory mechanics model for passive expiration in ventilated subjects and does not involve the pharmacokinetics of testosterone. |
| popPK | Lovett_2023 | irrelevant | 0 | 0 | The paper describes a protocol for a psychosocial and chronic disease self-management cohort study, containing no pharmacokinetic data for testosterone. |
| popPK | Ludwików_1993 | irrelevant | 0 | 0 | The paper describes a micronucleus formation model in mouse erythrocytes for clastogens (mitomycin C, 6-mercaptopurine, Ara-C) and does not involve testosterone pharmacokinetics. |
| popPK | Lurvink_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of oxaliplatin, not testosterone. |
| popPK | Matsumoto_2005 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of TF-505, a 5-alpha-reductase inhibitor, and uses DHT as a pharmacodynamic surrogate, but does not report the pharmacokinetic parameters of testosterone itself. |
| popPK | McLeod_2019 | irrelevant | 0 | 0 | The paper focuses on PI3K inhibitors (Idelalisib, etc.) and does not report pharmacokinetic parameters for 1_testosterone. |
| PGx | Mecheri_1991 | not_relevant | 0 | 0 | The paper discusses B cell interactions and Mls-1 genotype in immunology, with no mention of testosterone or pharmacokinetics/pharmacodynamics. |
| PGx | Mononen_2006 | not_relevant | 0 | 0 | The study examines the association of genetic variants with prostate cancer risk and progression, not pharmacokinetic or pharmacodynamic parameters of testosterone. |
| PGx | Morita_2000 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects for nortriptyline, not testosterone. |
| popPK | Müller_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of mycophenolic acid (MPA), not 1_testosterone. |
| PGx | Naisbitt_2003 | not_relevant | 0 | 0 | The paper studies lamotrigine hypersensitivity and T-cell characteristics, and does not mention testosterone or its PK/PD parameters. |
| popPK | Nayak_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and pharmacodynamics of marstacimab, not testosterone. |
| popPK | Nielsen-Kudsk_1980 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of naproxen and an HPLC method for anti-inflammatory drugs; testosterone is not the subject drug or mentioned in the evidence. |
| popPK | Papini_2006 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for lorazepam, not for 1_testosterone. |
| popPK | Patel_2013 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for caffeine, not 1_testosterone. |
| popPK | Pei_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of polymyxin B, not 1-testosterone. |
| popPK | Petrov_2018 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of C-547, not 1_testosterone. |
| PGx | Pi_2017 | not_relevant | 1 | 2 | The paper is a review on GPRC6A functions and polymorphisms regarding general metabolic and disease risks (MetS, PCa) but does not report specific pharmacokinetic or pharmacodynamic parameters of testosterone administration. |
| PGx | Pi_2021 | not_relevant | 0 | 0 | The paper discusses GPRC6A signaling and polymorphisms affecting metabolic functions and testosterone release in an endocrine context, but does not report a pharmacogenomic effect on the PK/PD parameters of exogenous testosterone administration. |
| popPK | Pihoker_1998 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of GHRP-2, not 1_testosterone. |
| popPK | Portnoy_2017 | irrelevant | 0 | 0 | The paper is an in-vitro study on MRI relaxation times for blood oxygen saturation and hematocrit, containing no pharmacokinetic data for testosterone. |
| popPK | Portnoy_2018 | irrelevant | 0 | 0 | The paper characterizes magnetic resonance properties (relaxation times and susceptibility) of fetal blood, which is unrelated to the pharmacokinetics of 1_testosterone. |
| popPK | Prentiss_2026 | irrelevant | 0 | 0 | The paper is about MRI biophysical diffusion models for white matter tracts in patients with meningiomas, containing no pharmacokinetic data for testosterone. |
| PGx | Ragavan_2026 | not_relevant | 0 | 0 | The study investigates cardiac metabolic flux in hypertrophic cardiomyopathy mouse models and does not involve testosterone or its pharmacokinetics/pharmacodynamics. |
| PGx | Rahman_2004 | not_relevant | 0 | 0 | The paper studies genetic polymorphisms related to acute pancreatitis and antioxidant enzymes, not pharmacogenomics of testosterone. |
| popPK | Ratz_2000 | irrelevant | 0 | 0 | The study investigates glyceryl trinitrate tolerance in rats and does not involve testosterone or its pharmacokinetics. |
| PGx | Rau_2006 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects of ABCC2 polymorphisms on methotrexate pharmacokinetics, not testosterone. |
| popPK | Ravier_1996 | irrelevant | 0 | 0 | The paper focuses on MRI imaging sequences for biopsy needle guidance and contains no pharmacokinetic data for testosterone. |
| popPK | Rijk_2009 | irrelevant | 0 | 0 | The paper describes a bioassay for detecting steroids in dietary supplements and does not report pharmacokinetic disposition parameters for 1-testosterone. |
| PGx | Romani_2019 | not_relevant | 0 | 0 | The paper studies immunological biomarkers for HCV viral clearance and does not report any pharmacogenomic effect on the pharmacokinetics or pharmacodynamics of testosterone. |
| PGx | Roy_2006 | not_relevant | 0 | 0 | The paper investigates pharmacogenomic effects on tacrolimus, not testosterone. |
| PGx | Sakurada_2010 | not_relevant | 0 | 0 | The paper investigates the effect of the LOC387715 genotype on visual prognosis after photodynamic therapy, which is unrelated to the pharmacokinetics or pharmacodynamics of testosterone. |
| popPK | Sampol_2000 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for cefepime, not 1_testosterone. |
| popPK | Santos_2000 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of sotalol, not testosterone. |
| PGx | Schuit_2005 | not_relevant | 0 | 0 | The paper investigates the effect of ESR1 genotypes on endogenous estradiol and testosterone levels, not the pharmacokinetic or pharmacodynamic effects of exogenous testosterone administration. |
| popPK | Serkland_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ocrelizumab, not 1_testosterone. |
| popPK | Shepherd_2006 | irrelevant | 0 | 0 | The paper describes MRI microscopy of rat hippocampal slice cultures and does not study testosterone pharmacokinetics. |
| PGx | Shrestha_2007 | not_relevant | 0 | 0 | The paper investigates HPV clearance in the context of HIV and IL10 polymorphisms, and does not involve testosterone or its pharmacokinetics/pharmacodynamics. |
| popPK | Song_2005 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of (-)-clausenamide in beagle dogs, not 1_testosterone. |
| popPK | Starybrat_2022 | irrelevant | 0 | 0 | The paper is a veterinary study on acute kidney injury biomarkers in dogs and does not report pharmacokinetic parameters for 1_testosterone. |
| popPK | Sueitt_2015 | irrelevant | 0 | 0 | The paper studies the ecotoxicological effects of calcium nitrate on freshwater organisms and contains no pharmacokinetic data for testosterone. |
| popPK | Sullivan_2006 | irrelevant | 0 | 0 | The study investigates receptor binding kinetics of GnRH antagonists in vitro, not the pharmacokinetics of testosterone. |
| popPK | Suo_2007 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of andrographolide, not 1_testosterone. |
| popPK | Suthahar_2026 | irrelevant | 0 | 0 | The paper is a systematic review regarding the pharmacokinetics of 5-fluorouracil, not 1-testosterone. |
| popPK | Tan_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of busulfan, not 1_testosterone. |
| popPK | Tarabová_2006 | irrelevant | 0 | 0 | The paper investigates the effects of mercury on calcium channels in vitro and does not contain any pharmacokinetic data for testosterone. |
| popPK | Terayama_1977 | irrelevant | 0 | 0 | The paper studies the physiological response of the slime mold Physarum polycephalum to salts and sugars, with no mention of testosterone or pharmacokinetics. |
| PGx | TomHon_2021 | not_relevant | 0 | 0 | The paper describes a magnetic resonance imaging/hyperpolarization reactor technology, which is unrelated to the pharmacogenomics of testosterone. |
| PGx | Varela_2026 | not_relevant | 0 | 0 | The paper reports a case study of testosterone therapy in AIP but does not present a pharmacogenomic effect of a specific variant on the PK/PD parameters of testosterone. |
| popPK | Verschuuren_1990 | irrelevant | 0 | 0 | The paper is about 1,1,1-trichloroethane, not testosterone. |
| popPK | Wan_2006 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of chlorzoxazone and its metabolite in rats, not testosterone. |
| popPK | Wang_2007 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of flunarizine, not 1-testosterone. |
| PGx | Wang_2012 | not_relevant | 0 | 0 | The paper studies phenanthrene metabolism and does not mention testosterone. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The paper describes PK/PD modeling for a bispecific checkpoint inhibitor (CD47/PD-L1 antibody), not 1-testosterone. |
| popPK | Wang_2026_2 | irrelevant | 0 | 0 | The paper focuses on population pharmacokinetic models for polymyxin B, not testosterone. |
| popPK | Wang_2026_3 | irrelevant | 0 | 0 | The paper is a systematic review of voriconazole pharmacokinetics in pediatric patients and does not involve the drug 1_testosterone. |
| popPK | Wanika_2026 | irrelevant | 0 | 0 | The paper is a methodological case study using simulated data and does not report PK parameters for 1_testosterone. |
| popPK | Wilson_2023 | irrelevant | 0 | 0 | The paper investigates quantitative MRI biomarkers for osteoarthritis and contains no pharmacokinetic data for testosterone. |
| popPK | Woodcock_2026 | irrelevant | 0 | 0 | The study focuses on PET imaging of neuroimmune markers (TSPO) in opioid use disorder and does not involve the pharmacokinetics of testosterone. |
| popPK | Xia_2019 | irrelevant | 0 | 0 | The paper studies salpratlactones A and B as calcium channel agonists and contains no pharmacokinetic data or values for testosterone. |
| popPK | Xin_2015 | irrelevant | 0 | 0 | The study focuses on metabolic fluxes in the mouse brain using NMR spectroscopy and does not report pharmacokinetic parameters for testosterone. |
| popPK | Xu_2026 | irrelevant | 0 | 0 | The paper is a review of vancomycin pharmacokinetics, not 1-testosterone. |
| popPK | Xu_2026_2 | irrelevant | 0 | 0 | The paper is a review of AI methods for population pharmacokinetics, with a focus on antiepileptic drugs (lacosamide, lamotrigine, oxcarbazepine), and does not report quantitative PK parameters for 1_testosterone. |
| popPK | Yan_2009 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for 6beta-naltrexol, not 1_testosterone. |
| popPK | Yang_2021 | irrelevant | 0 | 0 | The paper studies antiviral activity of chemical derivatives against Tobacco Mosaic Virus in plants, with no mention of testosterone or its pharmacokinetics. |
| popPK | Yang_2024 | irrelevant | 0 | 0 | The study is a psychological investigation of fear of cancer recurrence in lung cancer patients and contains no pharmacokinetic data for testosterone or any other drug. |
| popPK | Yang_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of Linezolid, not 1_testosterone. |
| popPK | Yao_2010 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of jasminoidin in rabbits, not 1_testosterone. |
| popPK | Yarotskyy_2012 | irrelevant | 0 | 0 | The study investigates the electrophysiological mechanism of roscovitine on calcium channels and does not contain any pharmacokinetic data for 1_testosterone. |
| popPK | Yin_2009 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of evodiamine and rutaecarpine in rats, not the subject drug 1_testosterone. |
| popPK | Yuan_2026 | irrelevant | 0 | 0 | The paper is a narrative review focused on mycophenolate sodium and mycophenolic acid pharmacokinetics, and does not study testosterone. |
| PGx | Zhang_2004_2 | not_relevant | 0 | 0 | The paper investigates the association between MTHFR polymorphism and esophageal cancer risk, not the pharmacokinetics or pharmacodynamics of testosterone. |
| PGx | Zhang_2008 | not_relevant | 0 | 0 | The paper investigates the pharmacogenomics of mycophenolic acid, not testosterone. |
| popPK | Zhang_2023 | irrelevant | 0 | 0 | The paper is about an immunotoxin for PD-1 cells and does not contain any pharmacokinetic data for testosterone. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for imatinib, not 1_testosterone. |
| popPK | Zhao_1999 | irrelevant | 0 | 0 | The study focuses on the effects of quercetin on endothelial cell mediators (ET-1, t-PA, PGI2) and does not involve testosterone or its pharmacokinetics. |
| popPK | Zhao_2010 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for matrine, not testosterone. |
| popPK | Zhu_2005 | irrelevant | 0 | 0 | The study reports pharmacokinetics for the drug rhein, not 1_testosterone. |
| popPK | van_2005 | irrelevant | 0 | 0 | The paper investigates ADAM33 polymorphisms and lung function decline in a general population, containing no pharmacokinetic data for testosterone. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5B1_testosterone%5D&amp;body=Drug%3A%201_testosterone%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_1_testosterone%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
