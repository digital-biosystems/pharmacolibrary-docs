<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Aprinocarsen&quot;}]"></div>

# Aprinocarsen

- **generic name:** Aprinocarsen
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB06451](https://go.drugbank.com/drugs/DB06451) · **PubChem:** none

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
| 2026-12-15 05:38 | 13:37 | 0/0/0 | 0/0/0 | 0/0/0 | 394,280/13,955 | einfracz / qwen3.8-27b | 2 | 1/1 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 223 matched, 106 returned
- **screened:** 2  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_10 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Clerk_1994.pdf` | Clerk A et al., Differential activation of protein kina…, The Journal of biological c… (1994) | pd | 4 |  | [7806510](https://www.ncbi.nlm.nih.gov/pubmed/7806510) | metadata signals extractable PD data (EC50) |
| `Dean_1994.pdf` | Dean NM et al., Inhibition of protein kinase C-alpha ex…, Proceedings of the National… (1994) | pd | 4 | [10.1073/pnas.91.24.11762](https://doi.org/10.1073/pnas.91.24.11762) | [7972137](https://www.ncbi.nlm.nih.gov/pubmed/7972137) | metadata signals extractable PD data (IC50) |
| `Gschwendt_1994.pdf` | Gschwendt M et al., Rottlerin, a novel protein kinase inhib…, Biochemical and biophysical… (1994) | pd | 4 | [10.1006/bbrc.1994.1199](https://doi.org/10.1006/bbrc.1994.1199) | [8123051](https://www.ncbi.nlm.nih.gov/pubmed/8123051) | metadata signals extractable PD data (IC50) |
| `Khan_1993.pdf` | Khan WA et al., Selective regulation of protein kinase…, The Journal of biological c… (1993) | pd | 4 |  | [8444883](https://www.ncbi.nlm.nih.gov/pubmed/8444883) | metadata signals extractable PD data (EC50) |
| `Kuan_2005.pdf` | Kuan YH et al., Inhibition of phospholipase D activatio…, Biochemical pharmacology (2005) | pd | 4 | [10.1016/j.bcp.2005.06.009](https://doi.org/10.1016/j.bcp.2005.06.009) | [16024001](https://www.ncbi.nlm.nih.gov/pubmed/16024001) | metadata signals extractable PD data (IC50) |
| `Rao_1997.pdf` | Rao YP et al., Activation of protein kinase C alpha an…, Journal of lipid research (1997) | pd | 4 |  | [9458268](https://www.ncbi.nlm.nih.gov/pubmed/9458268) | metadata signals extractable PD data (EC50) |
| `Saraiva_2003.pdf` | Saraiva L et al., Isoform-selectivity of PKC inhibitors a…, Journal of enzyme inhibitio… (2003) | pd | 4 | [10.1080/14756360310001603158](https://doi.org/10.1080/14756360310001603158) | [15008511](https://www.ncbi.nlm.nih.gov/pubmed/15008511) | metadata signals extractable PD data (EC50) |
| `Scoditti_2014.pdf` | Scoditti E et al., Hydroxytyrosol suppresses MMP-9 and COX…, Atherosclerosis (2014) | pd | 4 | [10.1016/j.atherosclerosis.2013.10.017](https://doi.org/10.1016/j.atherosclerosis.2013.10.017) | [24401212](https://www.ncbi.nlm.nih.gov/pubmed/24401212) | metadata signals extractable PD data (IC50) |
| `Slack_1993.pdf` | Slack BE et al., Regulation of amyloid precursor protein…, Annals of the New York Acad… (1993) | pd | 4 | [10.1111/j.1749-6632.1993.tb23040.x](https://doi.org/10.1111/j.1749-6632.1993.tb23040.x) | [8239270](https://www.ncbi.nlm.nih.gov/pubmed/8239270) | metadata signals extractable PD data (EC50) |
| `Tobias_1997.pdf` | Tobias ES et al., Co-transfection with protein kinase D c…, The Biochemical journal (1997) | pd | 4 | [10.1042/bj3260545](https://doi.org/10.1042/bj3260545) | [9291130](https://www.ncbi.nlm.nih.gov/pubmed/9291130) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-15 05:37 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Albrecht-Schgör_2025 | irrelevant | 0 | 0 | The paper is an immunology study on cerebral malaria in mice and does not report pharmacokinetic parameters for aprinocarsen. |
| PGx | Alli_2026 | not_relevant | 0 | 0 | The paper studies the drug N1,N11-diethylnorspermine (DENSPM), not aprinocarsen. |
| popPK | Arita_1992 | irrelevant | 0 | 0 | The paper investigates protein kinase C signaling in human melanocytes and does not mention aprinocarsen or report any pharmacokinetic parameters. |
| PGx | Arrighetti_2016 | not_relevant | 0 | 0 | The paper studies cisplatin resistance in ovarian carcinoma, not aprinocarsen. |
| popPK | Awumey_2007 | irrelevant | 0 | 0 | The paper describes in vitro calcium signaling mechanisms in HEK293 cells and does not involve aprinocarsen or any pharmacokinetic parameters. |
| popPK | Baxter_1992 | irrelevant | 0 | 0 | The paper describes protein kinase C isoforms in a lung cancer cell line and contains no pharmacokinetic data for aprinocarsen. |
| popPK | Belaunzarán_2009 | irrelevant | 0 | 0 | The paper investigates the mechanism of Trypanosoma cruzi metacyclogenesis and does not involve the drug aprinocarsen or any pharmacokinetic analysis. |
| popPK | Belin_2007 | irrelevant | 0 | 0 | The paper investigates protein kinase C-alpha signaling and myofilament function in heart failure, containing no pharmacokinetic data for aprinocarsen. |
| popPK | Belin_2011 | irrelevant | 0 | 0 | The paper is a mechanistic study of myofilament function in rat heart failure and does not involve aprinocarsen or pharmacokinetic parameters. |
| PGx | Blackburn_1998 | not_relevant | 0 | 0 | The paper studies sodium nitroprusside, not aprinocarsen. |
| popPK | Bogoyevitch_1993 | irrelevant | 0 | 0 | The paper characterizes protein kinase C isotypes in rat heart and does not involve aprinocarsen or pharmacokinetic parameters. |
| popPK | Brehmer_2004 | irrelevant | 0 | 0 | The paper is an in-vitro proteomics study on protein kinase C inhibitors and does not report pharmacokinetic parameters for aprinocarsen. |
| popPK | Buchholz_2026 | irrelevant | 0 | 0 | The paper studies isothiocyanates in platelets and does not involve aprinocarsen or its pharmacokinetics. |
| popPK | Chang_2011 | irrelevant | 0 | 0 | The paper studies the signaling mechanisms of a phospholipase D inhibitor (CHS-111) in rat neutrophils and does not mention aprinocarsen or report any pharmacokinetic parameters. |
| popPK | Chang_2026 | irrelevant | 0 | 0 | The paper is a transcriptomic survival analysis of mTOR inhibitors in hepatocellular carcinoma and does not contain any pharmacokinetic data for aprinocarsen. |
| popPK | Clerk_1994 | irrelevant | 0 | 0 | The paper studies protein kinase C signaling in rat cardiomyocytes and does not involve aprinocarsen or pharmacokinetics. |
| popPK | Corsini_2020 | irrelevant | 0 | 0 | The paper studies the antiproliferative effects of chalcone derivatives on leukemia cells and does not involve aprinocarsen or any pharmacokinetic parameters. |
| popPK | Courage_1995 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study of protein kinase C inhibitors (e.g., staurosporine, UCN-01) in cell lines and does not involve the drug aprinocarsen or report any pharmacokinetic parameters. |
| popPK | Cui_2025 | irrelevant | 0 | 0 | The paper is a bibliometric analysis of botanical interventions for diabetic neuropathy and does not contain any pharmacokinetic data for aprinocarsen. |
| popPK | Das_2009 | irrelevant | 0 | 0 | The paper investigates the molecular mechanism of alcohol binding to PKC epsilon and does not involve the drug aprinocarsen or any pharmacokinetic parameters. |
| PGx | Datta_1992 | not_relevant | 0 | 0 | The paper studies the effect of ionizing radiation on c-jun gene transcription in HL-60 cells and does not mention aprinocarsen or any pharmacokinetic/pharmacodynamic parameters of the drug. |
| popPK | Dean_1994 | irrelevant | 0 | 0 | The paper describes in vitro mechanistic studies of antisense oligonucleotides in A549 cells and does not report pharmacokinetic parameters for aprinocarsen. |
| popPK | Dean_1994_2 | irrelevant | 0 | 0 | no_text gate: only 137 chars of text extracted (&lt; 400) |
| popPK | Dietrich-Muszalska_2025 | irrelevant | 0 | 0 | The paper studies the antioxidant effects of curcumin against ziprasidone-induced lipid peroxidation in human plasma and does not involve aprinocarsen or pharmacokinetic modeling. |
| popPK | Ding_2006 | irrelevant | 0 | 0 | The study investigates the mechanism of bromocriptine in reversing multidrug resistance in hepatocarcinoma and does not involve aprinocarsen or its pharmacokinetics. |
| popPK | Ding_2007 | irrelevant | 0 | 0 | The paper investigates the mechanism of acetylcholine-induced contraction in pulmonary venous smooth muscle and does not report pharmacokinetic parameters for aprinocarsen. |
| popPK | Dinu_2025 | irrelevant | 0 | 0 | The paper is a review of sulfonamides for diabetes management and does not mention aprinocarsen or report any pharmacokinetic parameters for it. |
| popPK | Girisa_2021 | irrelevant | 0 | 0 | The paper is a review on curcuminoids for oral diseases and does not mention aprinocarsen or provide any pharmacokinetic data for it. |
| popPK | Gschwendt_1994 | irrelevant | 0 | 0 | no_text gate: only 43 chars of text extracted (&lt; 400) |
| popPK | Gschwendt_1995 | irrelevant | 0 | 0 | The paper studies protein kinase C inhibitors in mouse skin and does not involve aprinocarsen or its pharmacokinetics. |
| popPK | Han_2002 | irrelevant | 0 | 0 | The paper investigates protein kinase C isoenzymes in gastric cancer cell lines and does not mention aprinocarsen or report any pharmacokinetic parameters. |
| popPK | Hempel_1997 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on endothelial cell permeability and does not involve aprinocarsen or pharmacokinetic parameters. |
| popPK | Isakov_1993 | irrelevant | 0 | 0 | The paper studies the mechanism of bryostatin on protein kinase C in T cells and does not involve aprinocarsen or pharmacokinetic parameters. |
| popPK | Jain_2014 | irrelevant | 0 | 0 | The paper focuses on virtual screening and docking for PKC agonists and does not mention aprinocarsen or report any pharmacokinetic parameters. |
| popPK | Janoshazi_1999 | irrelevant | 0 | 0 | The paper describes in vitro conformational changes of PKC alpha using a fluorescent probe and does not involve aprinocarsen or pharmacokinetic parameters. |
| popPK | Ka_2016 | irrelevant | 0 | 0 | The paper studies the anti-inflammatory effects of a cinnamaldehyde derivative (HCAG) in mice and does not involve aprinocarsen or its pharmacokinetics. |
| popPK | Khan_1993 | irrelevant | 0 | 0 | The paper studies the effects of oleic acid on protein kinase C in human platelets and does not involve aprinocarsen or its pharmacokinetics. |
| PGx | Kim_2016 | not_relevant | 0 | 0 | The paper investigates the role of Protein Kinase C isoforms in a mouse model of myotonic dystrophy and does not mention aprinocarsen or any pharmacogenomic effects on its PK/PD parameters. |
| popPK | Kuan_2005 | irrelevant | 0 | 0 | The paper studies the mechanism of action of CYL-26z in rat neutrophils and does not involve aprinocarsen or pharmacokinetic parameters. |
| popPK | Kuo_2011 | irrelevant | 0 | 0 | The paper studies the anticancer mechanism of WJ9708012 in prostate cancer cells and does not involve aprinocarsen or pharmacokinetic parameters. |
| popPK | Lee_1998 | irrelevant | 0 | 0 | The paper studies the pharmacological effects of angoline and chelerythrine on protein kinase C and does not mention aprinocarsen or any pharmacokinetic parameters. |
| popPK | Marshall_2002 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and pharmacodynamics of Bryostatin-1, not aprinocarsen. |
| popPK | Nandi_1999 | irrelevant | 0 | 0 | The paper investigates protein kinase C in rabbit parietal cells and does not involve aprinocarsen or pharmacokinetic parameters. |
| popPK | Nureye_2025 | irrelevant | 0 | 0 | The paper is a review of medicinal plants for hypertension and does not mention aprinocarsen or report any pharmacokinetic parameters for it. |
| popPK | Okoshi_2004 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on aldosterone and cardiac hypertrophy in rat myocytes, with no mention of aprinocarsen or pharmacokinetic parameters. |
| popPK | Padalino_2023 | irrelevant | 0 | 0 | The paper focuses on schistosome drug discovery and does not mention aprinocarsen or report any pharmacokinetic parameters for it. |
| popPK | Palanisamy_2023 | irrelevant | 0 | 0 | The paper is an in vitro study on Nigella sativa extracts and does not involve aprinocarsen or its pharmacokinetics. |
| popPK | Papadopoulou_2025 | irrelevant | 0 | 0 | The paper is a review on marine bioactives for cosmetics and does not mention aprinocarsen or any pharmacokinetic parameters. |
| popPK | Parihar_2025 | irrelevant | 0 | 0 | The paper is a review on extracellular vesicles in cancer and contains no pharmacokinetic data for aprinocarsen. |
| popPK | Patel_2000 | irrelevant | 0 | 0 | The paper studies the effects of halothane on sodium channels in Xenopus oocytes and is unrelated to aprinocarsen pharmacokinetics. |
| popPK | Perez_2026 | irrelevant | 0 | 0 | The study investigates paricalcitol, gemcitabine, and nab-paclitaxel; aprinocarsen is not mentioned or studied. |
| popPK | Pogorelov_2024 | irrelevant | 0 | 0 | The paper is an immunological study on insect-venom allergen-specific immunotherapy and does not involve aprinocarsen or pharmacokinetic parameters. |
| popPK | Preston_2003 | irrelevant | 0 | 0 | The paper investigates alpha-1-adrenoceptor effects in prostatic stromal cells and does not involve aprinocarsen or pharmacokinetic parameters. |
| popPK | Prigozhina_2007 | irrelevant | 0 | 0 | The paper describes an image cytometry algorithm for plasma membrane analysis and does not involve aprinocarsen or pharmacokinetic parameters. |
| popPK | Qin_1996 | irrelevant | 0 | 0 | The paper studies dexniguldipine hydrochloride in vitro, not aprinocarsen, and contains no pharmacokinetic data. |
| popPK | Rao_1997 | irrelevant | 0 | 0 | The paper studies the activation of protein kinase C by bile acids in rat hepatocytes and does not involve aprinocarsen or its pharmacokinetics. |
| popPK | Rathi_2021 | irrelevant | 0 | 0 | The paper reports population pharmacokinetics for belantamab mafodotin, not aprinocarsen. |
| popPK | Raymond_2025 | irrelevant | 0 | 0 | The paper is a mechanistic study on cancer biology in mice and does not report pharmacokinetic parameters for aprinocarsen. |
| popPK | Remmel_2026 | irrelevant | 0 | 0 | The paper discusses (Z)-endoxifen (a tamoxifen metabolite) in the context of Duchenne Muscular Dystrophy and does not mention aprinocarsen or provide any pharmacokinetic parameters for it. |
| popPK | Rotenberg_1998 | irrelevant | 0 | 0 | The paper studies the mechanism of action of dequalinium (DECA) on protein kinase C and does not involve aprinocarsen or any pharmacokinetic parameters. |
| popPK | Ruiz_2020 | irrelevant | 0 | 0 | The paper focuses on PBPK modeling of benzene, toluene, ethylbenzene, and xylenes (BTEX) and does not mention aprinocarsen. |
| popPK | Saraiva_2001 | irrelevant | 0 | 0 | The paper studies PKC activation by daphnetoxin and mezerein in yeast, not the pharmacokinetics of aprinocarsen. |
| popPK | Saraiva_2003 | irrelevant | 0 | 0 | The paper studies PKC inhibitors in yeast and does not involve aprinocarsen or pharmacokinetic parameters. |
| popPK | Scoditti_2014 | irrelevant | 0 | 0 | no_text gate: only 124 chars of text extracted (&lt; 400) |
| popPK | Seynaeve_1994 | irrelevant | 0 | 0 | The paper studies the in vitro inhibition of protein kinase C by UCN-01, not the pharmacokinetics of aprinocarsen. |
| popPK | Slack_1993 | irrelevant | 0 | 0 | The paper studies amyloid precursor protein release in fibroblasts and does not involve aprinocarsen or pharmacokinetics. |
| popPK | Slater_1995 | irrelevant | 0 | 0 | The paper discusses the mechanism of action of vitamin D3 on protein kinase C and does not involve aprinocarsen or any pharmacokinetic parameters. |
| popPK | Smeets_1998 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on CCK receptors and PKC signaling, with no mention of aprinocarsen or pharmacokinetic parameters. |
| popPK | Soto-Vega_2004 | irrelevant | 0 | 0 | The paper investigates the mechanism of melatonin's effect on calmodulin phosphorylation in vitro and does not involve aprinocarsen or pharmacokinetic parameters. |
| popPK | Sugano_2006 | irrelevant | 0 | 0 | The paper studies insulin signaling pathways in bovine adrenal chromaffin cells and does not involve aprinocarsen or pharmacokinetics. |
| popPK | Sullivan_1992 | irrelevant | 0 | 0 | The paper describes the pharmacological mechanism of NPC 15437 (a PKC inhibitor) and does not mention aprinocarsen or report any pharmacokinetic parameters. |
| popPK | Szallasi_1994 | irrelevant | 0 | 0 | The paper studies protein kinase C regulation by bryostatin 1 and PMA in fibroblasts and does not involve aprinocarsen or pharmacokinetics. |
| popPK | Szallasi_1994_2 | irrelevant | 0 | 0 | The paper studies the mechanism of action of bryostatin 1 on protein kinase C in mouse keratinocytes and does not involve aprinocarsen or pharmacokinetic parameters. |
| popPK | Tavares_2018 | irrelevant | 0 | 0 | The paper is a review of Juniperus metabolites and does not mention aprinocarsen or report any pharmacokinetic parameters. |
| popPK | Tebbens_2018 | irrelevant | 0 | 0 | The paper is a review of mathematical models for PXR-regulated CYP induction and does not report pharmacokinetic parameters for aprinocarsen. |
| popPK | Tobias_1997 | irrelevant | 0 | 0 | The paper describes in-vitro cell signaling mechanisms involving glucagon receptors and protein kinase D, with no mention of aprinocarsen or pharmacokinetic parameters. |
| popPK | Tranque_1992 | irrelevant | 0 | 0 | The paper studies the mitogenic effects of IGF-I on rat astrocytes and is unrelated to aprinocarsen pharmacokinetics. |
| popPK | Traxler_1996 | irrelevant | 0 | 0 | The paper describes in vitro kinase inhibition of EGF-receptor by pyrrolopyrimidines and does not involve aprinocarsen or pharmacokinetic parameters. |
| popPK | Traxler_1997 | irrelevant | 0 | 0 | The paper describes the design and in vitro/in vivo efficacy of EGF-R tyrosine kinase inhibitors (pyrazolopyrimidines) and does not mention aprinocarsen or report its pharmacokinetic parameters. |
| popPK | Uberall_1997 | irrelevant | 0 | 0 | The paper is a mechanistic in-vitro study on protein kinase C isoforms in fibroblasts and contains no pharmacokinetic data for aprinocarsen. |
| popPK | Wali_2026 | irrelevant | 0 | 0 | The paper is a review of natural products as kinase inhibitors in lung cancer and does not mention aprinocarsen or report any pharmacokinetic parameters for it. |
| popPK | Wang_2022 | irrelevant | 0 | 0 | The paper studies the mechanism of chrysosplenol-C in rat ventricular myocytes and does not mention aprinocarsen or its pharmacokinetics. |
| popPK | Wu_2001 | irrelevant | 0 | 0 | The paper investigates PKC signaling in canine tracheal epithelial cells and does not involve aprinocarsen or pharmacokinetic parameters. |
| popPK | Xie_2025 | irrelevant | 0 | 0 | The paper is a multi-omics study on renal cell carcinoma and does not involve aprinocarsen or pharmacokinetic analysis. |
| popPK | Xu_2025 | irrelevant | 0 | 0 | The paper is a review of flavonoids in digestive diseases and does not mention aprinocarsen or report any pharmacokinetic parameters for it. |
| popPK | Yamamoto_2000 | irrelevant | 0 | 0 | The paper studies insulin receptor up-regulation in bovine adrenal chromaffin cells and does not involve aprinocarsen or its pharmacokinetics. |
| popPK | Yang_2008 | irrelevant | 0 | 0 | The paper investigates the effect of arginine vasopressin on vascular reactivity in rats and does not involve aprinocarsen or its pharmacokinetics. |
| popPK | Yang_2010 | irrelevant | 0 | 0 | The paper investigates the mechanism of arginine vasopressin (AVP) on vascular reactivity in rats and does not involve aprinocarsen or its pharmacokinetics. |
| popPK | Yoshida_2003 | irrelevant | 0 | 0 | The paper studies the mechanism of action of gnidimacrin, not the pharmacokinetics of aprinocarsen. |
| popPK | Yu_2015 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on dexmedetomidine-induced contraction in rat aorta and does not involve aprinocarsen or report any pharmacokinetic parameters. |
| PGx | Zhao_2022 | not_relevant | 0 | 0 | The paper discusses the SEMA7AR148W mutation's role in NAFLD pathogenesis and lipid accumulation, but does not mention aprinocarsen or any pharmacokinetic/pharmacodynamic parameters of a drug. |
| popPK | Zou_2017 | irrelevant | 0 | 0 | The paper investigates Cystatin C in Parkinson's disease models and does not mention aprinocarsen or report any pharmacokinetic parameters for it. |
| popPK | Zoukhri_1993 | irrelevant | 0 | 0 | The paper is a mechanistic study on phorbol ester-stimulated exocytosis in rat lacrimal glands and does not involve aprinocarsen or any pharmacokinetic parameters. |
| popPK | de_2023 | irrelevant | 0 | 0 | The paper is a review on the anticancer potential of flavonoids (specifically tangeretin) and does not mention aprinocarsen or report any pharmacokinetic parameters. |
| popPK | unknown_2024 | irrelevant | 0 | 0 | no_text gate: only 52 chars of text extracted (&lt; 400) |
| popPK | Şahin_2025 | irrelevant | 0 | 0 | The paper is a review of flavonoids for neurodegenerative diseases and does not mention aprinocarsen or report any pharmacokinetic parameters for it. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Baprinocarsen%5D&amp;body=Drug%3A%20aprinocarsen%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_aprinocarsen%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
