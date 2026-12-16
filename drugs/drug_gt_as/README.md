<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;GT-AS&quot;}]"></div>

# GT-AS

- **generic name:** GT-AS
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB17883](https://go.drugbank.com/drugs/DB17883) · **PubChem:** none

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--blue">Simulated</span> | [Zhou_2026_VAS](drugs/drug_gt_as/pd_Zhou_2026_VAS.md) | pain scores ← Ce · delayed effect through an effect compartment | — | Zhou L et al., Gabapentin CNS exposure and analgesic r…, Frontiers in pharmacology (2026) | [10.3389/fphar.2026.1760901](https://doi.org/10.3389/fphar.2026.1760901) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 10:23 | 13:36 | 0/0/0 | 1/0/0 | 0/0/0 | 448,728/13,892 | einfracz / qwen3.8-27b | 12 | 1/11 | 12/0 | 0 |

## Coverage

- **PubMed hits:** 594 matched, 107 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Mitra_2023.pdf` | Mitra A et al., Model-Informed Approaches and Innovativ…, Clinical pharmacology and t… (2023) | pd | 5 | [10.1002/cpt.2972](https://doi.org/10.1002/cpt.2972) | [37313953](https://www.ncbi.nlm.nih.gov/pubmed/37313953) | metadata signals extractable PD data (exposureresponse) |
| `Sore_2025.pdf` | Sore H et al., Phytochemical and Antiplasmodial Compar…, Pakistan journal of biologi… (2025) | pd | 4 | [10.3923/pjbs.2025.337.343](https://doi.org/10.3923/pjbs.2025.337.343) | [40377043](https://www.ncbi.nlm.nih.gov/pubmed/40377043) | metadata signals extractable PD data (sigmoid) |

<sub>queue written 2026-12-13 10:22 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Agbim_2025 | irrelevant | 0 | 0 | The paper is a systematic review of AAV gene therapy vectors and does not report pharmacokinetic parameters for the drug gt_as. |
| popPK | Al-Shihabi_2025 | irrelevant | 0 | 0 | The paper is a review on lipoplexes as gene delivery vectors and does not report pharmacokinetic parameters for gt_as. |
| popPK | Alemany_2007 | irrelevant | 0 | 0 | The paper is a review of oncolytic adenoviruses and does not report any pharmacokinetic parameters for gt_as. |
| popPK | Arese_2023 | irrelevant | 0 | 0 | The paper is a review regarding RNA aptamer gene therapy for prostate cancer and does not contain pharmacokinetic data for gt_as. |
| popPK | Aubry_2025 | irrelevant | 0 | 0 | The paper is an in-vitro pharmacodynamic study of antibiotic combinations (ceftazidime/avibactam and colistin) against bacteria, not a pharmacokinetic study of the drug gt_as. |
| popPK | Awad_2024 | irrelevant | 0 | 0 | The paper is a review of immune checkpoint blockers and delivery technologies, with no mention of gt_as or pharmacokinetic parameters. |
| popPK | Banoun_2023 | irrelevant | 0 | 0 | The paper discusses mRNA vaccine regulations and safety, not the pharmacokinetics of the drug gt_as. |
| popPK | Bell_2022 | irrelevant | 0 | 0 | The paper is a review of blood-brain barrier drug delivery technologies and does not contain pharmacokinetic data for gt_as. |
| PGx | Bellanti_2021 | not_relevant | 0 | 0 | The study investigates the impact of cellular senescence on HepaRG cell metabolism and does not involve any specific gene variant, genotype, or pharmacogenomic analysis of the target drug gt_as. |
| popPK | Boucher_1994 | irrelevant | 0 | 0 | The paper is a gene therapy study for cystic fibrosis and does not contain any pharmacokinetic data for the drug gt_as. |
| popPK | Cendrós_2025 | irrelevant | 0 | 0 | The subject drug is enflicoxib, not gt_as. |
| popPK | Cha_2025 | irrelevant | 0 | 0 | The study focuses on bacteriophage pharmacokinetics and pharmacodynamics against Pseudomonas aeruginosa, not the drug gt_as. |
| popPK | Chai_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of metoprolol, which is not the subject drug gt_as. |
| popPK | Chang_2014 | irrelevant | 0 | 0 | The paper is a review of cystic fibrosis pathogenesis and does not contain any pharmacokinetic parameters for gt_as. |
| popPK | Chanruang_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for dolutegravir (DTG), not gt_as. |
| PGx | Cheng_2010 | not_relevant | 0 | 0 | The paper investigates the transcriptional regulation of a grapevine CYP gene in response to bacterial infection, not the effect of human genetic variants on the pharmacokinetics or pharmacodynamics of the drug gt_as. |
| popPK | Cornetta_1989 | irrelevant | 0 | 0 | The paper describes gene transfer studies in primates and safety data, containing no pharmacokinetic parameters or disposition data for the drug gt_as. |
| popPK | Danner_1995 | irrelevant | 0 | 0 | The paper is a review of the physiology and pharmacology of cystic fibrosis, discussing drugs like amiloride, and does not contain any pharmacokinetic data for gt_as. |
| popPK | Darmawati_2022 | irrelevant | 0 | 0 | The paper is an immunogenicity study in mice and contains no pharmacokinetic data for gt_as. |
| popPK | Dayma_2025 | irrelevant | 0 | 0 | The paper is a review of Stargardt's disease pathogenesis and therapies, containing no pharmacokinetic data or quantitative parameters for the drug gt_as. |
| popPK | Ding_2020 | irrelevant | 0 | 0 | The paper is a review on exercise therapy for cystic fibrosis and does not contain pharmacokinetic data for gt_as. |
| popPK | Dolan_2018 | irrelevant | 0 | 0 | The paper is a review on haemophilia B and does not provide quantitative PK parameters for gt_as (which is likely a placeholder or unrelated to the specific drug studied in this context, or gt_as is not the subject). |
| popPK | Duong_2025 | irrelevant | 0 | 0 | The study focuses on vancomycin pharmacokinetics in hematologic cancer patients, not gt_as. |
| popPK | Enayati_1994 | irrelevant | 0 | 0 | The paper is a review of cytokine neutralization strategies in sepsis and contains no pharmacokinetic parameters for gt_as. |
| popPK | Engström_2023 | irrelevant | 0 | 0 | The paper is a methodological overview of the Gyrolab immunoassay platform using pembrolizumab and IL-2 as case studies, with no mention of the drug gt_as or any pharmacokinetic parameters for it. |
| popPK | Erdal_2025 | irrelevant | 0 | 0 | The paper is a review of amino acid metabolism in liver mitochondria and does not report pharmacokinetic parameters for gt_as. |
| popPK | Fan_2026 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for atomoxetine, not for the target drug gt_as. |
| popPK | Farooq_2019 | irrelevant | 0 | 0 | The study focuses on antioxidant interactions of green tea infusions and contains no pharmacokinetic data for gt_as. |
| popPK | Ferriero_2025 | irrelevant | 0 | 0 | The paper investigates AAV vector gene transfer efficiency in mice and does not report pharmacokinetic parameters for the drug gt_as. |
| popPK | Francke_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for tacrolimus, not gt_as. |
| popPK | Fu_2022 | irrelevant | 0 | 0 | The paper describes a high-throughput purification process for viral vectors (AAV) and contains no pharmacokinetic data or parameters for the drug gt_as. |
| popPK | Furuno_2022 | irrelevant | 0 | 0 | The paper describes a gene delivery method using gelatin nanofibers and contains no pharmacokinetic data for gt_as. |
| popPK | Furusho_2024 | irrelevant | 0 | 0 | The paper focuses on AAV gene therapy vectors and their biodistribution in the kidney, not the pharmacokinetics of the specific drug gt_as. |
| popPK | Ghosh_2022 | irrelevant | 0 | 0 | The paper concerns lentiviral vector purification processes and contains no pharmacokinetic data for the drug gt_as. |
| popPK | Gong_2026 | irrelevant | 0 | 0 | The paper discusses antibiotic concentration vs pharmacodynamic targets and drug penetration ratios in Klebsiella pneumoniae liver abscess, not the specific population pharmacokinetic parameters (CL, V, ka, etc.) of the subject drug gt_as. |
| popPK | Guo_2026 | irrelevant | 0 | 0 | The paper studies colistin and imipenem, not gt_as. |
| popPK | Harwood_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of tobramycin, not gt_as. |
| popPK | Hipp_2025 | irrelevant | 0 | 0 | The paper describes a Phase 1 trial of the antisense oligonucleotide rugonersen for Angelman syndrome, which is a completely different drug and indication from gt_as. |
| popPK | Iroanya_2025 | irrelevant | 0 | 0 | The paper is a review on AAV gene therapy immunity and does not report pharmacokinetic parameters for gt_as. |
| popPK | Jeyakumar_2023 | irrelevant | 0 | 0 | The paper evaluates a gene therapy (FLT190) for Fabry disease, which does not correspond to the subject drug gt_as. |
| popPK | Kang_2021 | irrelevant | 0 | 0 | The paper is a review of myeloid immunodeficiencies and contains no pharmacokinetic data for gt_as. |
| popPK | Kang_2023 | irrelevant | 0 | 0 | The paper discusses gene delivery via placental extracellular vesicles and does not report pharmacokinetic parameters for the drug gt_as. |
| popPK | Kavita_2023 | irrelevant | 0 | 0 | The paper is a position paper on AAV gene therapy PK/PD and does not contain pharmacokinetic data for the drug gt_as. |
| popPK | Kim_2019 | irrelevant | 0 | 0 | The paper is a review of siRNA delivery materials and does not report pharmacokinetic parameters for gt_as. |
| popPK | Kim_2026 | irrelevant | 0 | 0 | The paper describes the pharmacokinetics of CT-P16 (bevacizumab biosimilar), not gt_as. |
| popPK | Kumar_2025 | irrelevant | 0 | 0 | The paper describes an AAV-mediated gene therapy for asthma and does not contain any pharmacokinetic data for gt_as. |
| popPK | Lange_2025 | irrelevant | 0 | 0 | The paper is a gene therapy study regarding CFTR correction using prime editing and LNPs, not a pharmacokinetic study for the drug gt_as. |
| popPK | Lattanzi_2014 | irrelevant | 0 | 0 | The paper is a gene therapy study in mice for a genetic disorder and does not report pharmacokinetic parameters for the drug gt_as. |
| popPK | Leviner_2015 | irrelevant | 0 | 0 | The paper is a review of therapies for inherited cardiomyopathies and contains no pharmacokinetic data or mention of the drug gt_as. |
| popPK | Li_2024 | irrelevant | 0 | 0 | The paper is a perspective on non-small-molecule therapeutics for drug addiction and does not report pharmacokinetic parameters for the drug gt_as. |
| popPK | Liu_2020 | irrelevant | 0 | 0 | The paper is a review on cationic liposomes for gene therapy and does not contain any pharmacokinetic data for the drug gt_as. |
| popPK | Liu_2022 | irrelevant | 0 | 0 | The paper is a review of nucleic acid-functionalized extracellular vesicles for nanomedicine and does not report pharmacokinetic parameters for gt_as. |
| popPK | Lundstrom_2019 | irrelevant | 0 | 0 | The paper discusses RNA viruses for gene therapy and vaccines, and contains no pharmacokinetic data or parameters for gt_as. |
| popPK | López-Valdez_2021 | irrelevant | 0 | 0 | The paper is a general review of cystic fibrosis pathophysiology and management, containing no pharmacokinetic data or parameters for the drug gt_as. |
| PGx | Majid_2022 | not_relevant | 0 | 0 | The study analyzes HCV genotype (virus strain) rather than host pharmacogenomic variants and does not report any effect on PK or PD parameters for the drug. |
| popPK | March_1995 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of an adenoviral vector (Av1LacZ4) for gene delivery to bovine cells, not the drug gt_as. |
| popPK | Mauro_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for nilotinib, not gt_as. |
| popPK | Mourya_2025 | irrelevant | 0 | 0 | The paper is a review of mRNA and gene therapies for diabetes and does not contain pharmacokinetic parameters for gt_as. |
| popPK | Nascimento_2025 | irrelevant | 0 | 0 | The paper describes the purification process of AAV8 viral vectors via chromatography and contains no pharmacokinetic parameters or data for the drug gt_as. |
| popPK | Nguyen_2020 | irrelevant | 0 | 0 | The paper is an immunology study on Chlamydia vaccination and does not contain any pharmacokinetic data for gt_as. |
| popPK | Norman_1995 | irrelevant | 0 | 0 | no_text gate: only 114 chars of text extracted (&lt; 400) |
| popPK | Orlandini_2019 | irrelevant | 0 | 0 | The paper describes a methodology for mRNA therapeutic gene delivery and does not report any pharmacokinetic parameters for the drug gt_as. |
| popPK | Pignataro_2018 | irrelevant | 0 | 0 | The paper is a review on gene therapy for Parkinson's disease and does not report pharmacokinetic parameters for gt_as. |
| popPK | Pérez_2018 | irrelevant | 0 | 0 | This is a review of siRNA nanodelivery systems and does not report pharmacokinetic parameters for gt_as. |
| popPK | Pétermann_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetics for encorafenib and binimetinib, not for the target drug gt_as. |
| popPK | Ranzenigo_2024 | irrelevant | 0 | 0 | The paper is a review of HIV cure strategies and contains no pharmacokinetic data or parameter values for the drug gt_as. |
| popPK | Rees_1993 | irrelevant | 0 | 0 | The paper is a review of acute myeloid leukemia treatment and does not contain pharmacokinetic data for gt_as. |
| popPK | Russell_2020 | irrelevant | 0 | 0 | The paper is a review of nanomedicines in cancer and does not report pharmacokinetic parameters for gt_as. |
| popPK | Sadegh_2023 | irrelevant | 0 | 0 | The paper focuses on a gene therapy mechanism (NKCC1 overexpression) for hydrocephalus and does not report pharmacokinetic parameters for the drug gt_as. |
| popPK | Saporta_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of meropenem in mice, not gt_as. |
| popPK | Seo_2026 | irrelevant | 0 | 0 | The paper is a methodological study on time-to-event modeling in NONMEM and does not report pharmacokinetic parameters for gt_as. |
| popPK | Sexauer_1995 | irrelevant | 0 | 0 | The paper is a general review of cystic fibrosis treatments and does not report pharmacokinetic parameters for gt_as. |
| popPK | Shen_2015 | irrelevant | 0 | 0 | The paper discusses the pharmacokinetics of an adeno-associated virus (AAV9) vector, not the drug gt_as. |
| popPK | Shiga_2024 | irrelevant | 0 | 0 | The paper describes neurobiology and calcium homeostasis in glaucoma, containing no pharmacokinetic data for gt_as. |
| popPK | Singh_2021 | irrelevant | 0 | 0 | The paper is a review of TRAIL/TRAIL-R biology and therapy, not a PK study of gt_as. |
| popPK | Singh_2024 | irrelevant | 0 | 0 | The paper is a review on quantum computing applications in drug metabolism and delivery, containing no specific pharmacokinetic data or studies for the drug gt_as. |
| popPK | Soeorg_2026 | irrelevant | 0 | 0 | The study focuses on pharmacokinetic-pharmacodynamic modeling of meropenem and colistin/polymyxin B, not gt_as. |
| popPK | Sripada_2024 | irrelevant | 0 | 0 | The paper is a review of analytical technologies for viral vector manufacturing and does not contain pharmacokinetic data for the subject drug. |
| popPK | Srour_2026 | irrelevant | 0 | 0 | The paper discusses PRMT7 and CD8+ T cell mechanisms and explicitly notes that pharmacokinetic studies are a future step, providing no quantitative PK parameters. |
| popPK | Suter_1994 | irrelevant | 0 | 0 | The paper is a review of cystic fibrosis respiratory disease and gene therapy, with no mention of the drug gt_as or any pharmacokinetic parameters. |
| popPK | Tan_2021 | irrelevant | 0 | 0 | The paper is a review of respiratory care in myotubular myopathy and does not contain any pharmacokinetic data or parameters for gt_as. |
| popPK | Tan_2024 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for cabozantinib, not gt_as. |
| popPK | Tarab-Ravski_2024 | irrelevant | 0 | 0 | The paper is a review on targeted lipid nanoparticles for gene therapy and does not contain pharmacokinetic data for the drug gt_as. |
| popPK | Thakre_2026 | irrelevant | 0 | 0 | The paper reports population PK parameters for glecaprevir and pibrentasvir, not gt_as. |
| popPK | Tong_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of vancomycin, not gt_as. |
| popPK | Vucicevic_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for efavirenz (EFV), not for gt_as. |
| popPK | Wallace_1993 | irrelevant | 0 | 0 | The paper is a review of pharmacologic management for cystic fibrosis and does not report pharmacokinetic parameters for the drug gt_as. |
| popPK | White_2022 | irrelevant | 0 | 0 | The paper is a review of congenital adrenal hyperplasia treatments (focusing on hydrocortisone and other agents) and contains no pharmacokinetic data for gt_as. |
| popPK | Wilton-Clark_2021 | irrelevant | 0 | 0 | The paper discusses casimersen, which is a different drug from the target subject gt_as. |
| popPK | Wu_2024 | irrelevant | 0 | 0 | The paper describes gene therapy in mice for kidney disease and does not report pharmacokinetic parameters for gt_as. |
| popPK | Xu_2024 | irrelevant | 0 | 0 | The paper discusses the pharmacokinetics of caspofungin, which is a different drug from the subject drug gt_as. |
| popPK | Yang_2024 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for dabigatran, not gt_as. |
| popPK | Yang_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for linezolid, which is a different drug from gt_as. |
| popPK | Zhang_2021 | irrelevant | 0 | 0 | The paper is a review on ultrasound-mediated gene therapy in cancer and does not report pharmacokinetic parameters for gt_as. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for imatinib, not for the target drug gt_as. |
| popPK | Zhao_2018 | irrelevant | 0 | 0 | The paper is a review of polyester nanoparticles for nucleic acid delivery and does not report pharmacokinetic parameters for gt_as. |
| popPK | Zhou_2026 | irrelevant | 0 | 0 | The paper reports population PK parameters for gabapentin, not for the drug gt_as. |
| popPK | Zitzmann_2026 | irrelevant | 0 | 0 | The study models HCV RNA dynamics and antiviral efficacy for bemnifosbuvir and ruzasvir, not the pharmacokinetic parameters of gt_as. |
| popPK | Zitzmann_2026_2 | irrelevant | 0 | 0 | The study focuses on the antiviral efficacy and mechanism of action of bemnifosbuvir against HCV, not on the population pharmacokinetic parameters of gt_as. |
| popPK | van_2021 | irrelevant | 0 | 0 | The paper is a review of polymeric delivery systems for nucleic acid therapeutics and does not mention gt_as or report any PK parameters for it. |
| popPK | Špirić_2026 | irrelevant | 0 | 0 | The paper studies amikacin pharmacokinetics, not gt_as. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bgt_as%5D&amp;body=Drug%3A%20gt_as%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_gt_as%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
