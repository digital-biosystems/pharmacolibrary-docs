<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N-Acetyl-L-Glutamate&quot;}]"></div>

# N-Acetyl-L-Glutamate

- **generic name:** N-Acetyl-L-Glutamate
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB04075](https://go.drugbank.com/drugs/DB04075) · **PubChem:** [CID 70914](https://pubchem.ncbi.nlm.nih.gov/compound/70914)
- **molar mass:** 189.1659 g/mol (C7H11NO5) — DrugBank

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
| 2026-12-15 17:51 | 26:14 | 0/0/0 | 0/0/0 | 0/0/0 | 982,342/21,781 | einfracz / qwen3.8-27b | 21 | 9/12 | 21/0 | 0 |

## Coverage

- **PubMed hits:** 399 matched, 132 returned
- **screened:** 21  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Zhang_2015.pdf` | Zhang B et al., Increased L-arginine Production by Site…, Biomedical and environmenta… (2015) | pd | 4 | [10.3967/bes2015.120](https://doi.org/10.3967/bes2015.120) | [26777906](https://www.ncbi.nlm.nih.gov/pubmed/26777906) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-15 17:50 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Aasarød_2000 | irrelevant | 0 | 0 | The paper is a clinical study on renal involvement in Sjögren's syndrome and does not report pharmacokinetic parameters for N-acetyl-L-glutamate. |
| popPK | Abd-Ellah_2007 | irrelevant | 0 | 0 | The study investigates the nephroprotective effects of Ginkgo biloba extract on adriamycin-induced toxicity in rats and does not report pharmacokinetic parameters for N-acetyl-L-glutamate. |
| popPK | Abdelrahman_2010 | irrelevant | 0 | 0 | The study investigates N-acetylcysteine (NAC), not N-acetyl-L-glutamate, and focuses on renal hemodynamics rather than pharmacokinetic parameters. |
| popPK | Abdelrahman_2019 | irrelevant | 0 | 0 | The study investigates cisplatin nephrotoxicity and levosimendan protection in rats, with no pharmacokinetic data for N-acetyl-L-glutamate. |
| popPK | Abdelrahman_2019_2 | irrelevant | 0 | 0 | The study investigates the nephroprotective effects of canagliflozin on cisplatin-induced toxicity in mice and does not report pharmacokinetic parameters for N-acetyl-L-glutamate. |
| popPK | Abdelrahman_2019_3 | irrelevant | 0 | 0 | The study investigates the effect of tocilizumab on diabetic nephropathy in rats and does not report pharmacokinetic parameters for N-acetyl-L-glutamate. |
| popPK | Abdelrahman_2020 | irrelevant | 0 | 0 | The study investigates doxorubicin-induced nephrotoxicity and infliximab's protective effects in rats, with no mention of N-acetyl-L-glutamate pharmacokinetics. |
| popPK | Abdelrahman_2020_2 | irrelevant | 0 | 0 | The study focuses on the therapeutic effects of levosimendan on diabetic nephropathy in rats and does not report pharmacokinetic parameters for N-acetyl-L-glutamate. |
| popPK | Abdelrahman_2025 | irrelevant | 0 | 0 | The study investigates the renoprotective effects of riociguat in rats and does not report pharmacokinetic parameters for N-acetyl-L-glutamate. |
| popPK | Abdelsattar_2026 | irrelevant | 0 | 0 | The paper is a metabolomic study on MASLD biomarkers and does not report pharmacokinetic parameters for N-acetyl-L-glutamate. |
| popPK | Abe_1993 | irrelevant | 0 | 0 | The study investigates the effect of prostaglandin E1 on renal function and uses N-acetyl-beta-D-glucosaminidase (NAG) as a biomarker, not N-acetyl-L-glutamate as a subject drug for PK analysis. |
| popPK | Adla_2021 | irrelevant | 0 | 0 | The paper investigates the cellular uptake of synthetic neurosteroids via OATP transporters in vitro and does not report pharmacokinetic parameters for N-acetyl-L-glutamate. |
| popPK | Aggarwal_2005 | irrelevant | 0 | 0 | The study evaluates renal function in asphyxiated newborns using N-acetyl-beta-D-glucosaminidase (NAG) as a biomarker, not N-acetyl-L-glutamate (NAL) as a subject drug for PK analysis. |
| popPK | Aho_2004 | irrelevant | 0 | 0 | The paper studies N-acetyl-beta-D-glucosaminidase (NAG) as a renal biomarker, not N-acetyl-L-glutamate (NAL) pharmacokinetics. |
| popPK | Altunbaşak_2001 | irrelevant | 0 | 0 | The study investigates the effects of valproic acid on renal tubular function and does not report pharmacokinetic parameters for N-acetyl-L-glutamate. |
| popPK | Anwar_2025 | irrelevant | 0 | 0 | The paper describes a novel DHODH inhibitor (NK-A 17E-233I) and its effects on cancer cells, containing no pharmacokinetic data for n-acetyl-L-glutamate. |
| popPK | Assael_1985 | irrelevant | 0 | 0 | The study focuses on gentamicin nephrotoxicity and prostaglandins in rats; N-acetylglucosaminidase (NAG) is a biomarker enzyme, not the drug N-acetyl-L-glutamate, and no PK parameters for the target drug are reported. |
| PGx | Baud_2010 | not_relevant | 0 | 0 | The paper discusses PII protein regulation in Arabidopsis seeds and its effect on fatty acid composition, not the pharmacokinetics or pharmacodynamics of N-acetyl-L-glutamate in humans. |
| popPK | Beduschi_1999 | irrelevant | 0 | 0 | The study investigates the nephrotoxicity of gentamicin in rats and measures N-acetyl-beta-glucosaminidase (NAG) as a biomarker, not the pharmacokinetics of N-acetyl-L-glutamate. |
| popPK | Breborowicz_2006 | irrelevant | 0 | 0 | The study measures N-acetyl-beta-glucosaminidase (NAG) as a renal biomarker, not N-acetyl-L-glutamate, and does not report pharmacokinetic parameters for the target drug. |
| popPK | Brillet_1991 | irrelevant | 0 | 0 | The study evaluates the renal tolerance of the contrast agent AMI 25 in rats, and N-acetyl glucosaminidase (NAG) is a biomarker, not the drug N-acetyl-L-glutamate. |
| popPK | Brillet_1993 | irrelevant | 0 | 0 | The study investigates the nephrotoxicity of cisplatin in rats and mentions NAG only as a biomarker of renal function, not as the subject of a pharmacokinetic analysis. |
| popPK | Buamah_1982 | irrelevant | 0 | 0 | The study assesses renal function using N-acetyl-B-glucosaminidase (NAG) as a biomarker, not N-acetyl-L-glutamate as a subject drug, and contains no PK parameters for N-acetyl-L-glutamate. |
| popPK | Cantwell_2026 | irrelevant | 0 | 0 | The paper describes a GlyT2 inhibitor (RPI-GLYT2-82) and its structural/functional characterization, not the pharmacokinetics of n-acetyl-L-glutamate. |
| popPK | Chatterjee_2001 | irrelevant | 0 | 0 | The study investigates the effects of calpain inhibitor-1 on renal injury in rats and does not report pharmacokinetic parameters for N-acetyl-L-glutamate. |
| popPK | Chen_2026 | irrelevant | 0 | 0 | The paper studies MYST acetyltransferase inhibitors (PF-9363, etc.) and does not report pharmacokinetic parameters for n-acetyl-L-glutamate. |
| popPK | Cheng_1992 | irrelevant | 0 | 0 | The study focuses on the protective effect of lysine on hemolysis-induced kidney damage in rats and does not report pharmacokinetic parameters for N-acetyl-L-glutamate. |
| popPK | Collias_2020 | irrelevant | 0 | 0 | The paper describes CRISPR-Cas9 molecular biology and PAM recognition, containing no pharmacokinetic data for n-acetyl-L-glutamate. |
| popPK | Corlatti_2026 | irrelevant | 0 | 0 | The paper is a review of the phytochemistry and biological activities of the Helianthus genus (sunflowers) and contains no data regarding the pharmacokinetics of N-acetyl-L-glutamate. |
| popPK | Dardano_2026 | irrelevant | 0 | 0 | The paper is a review on the gut-brain axis, neuroinflammation, and epilepsy, and does not contain any pharmacokinetic data or parameters for N-acetyl-L-glutamate. |
| popPK | Daugaard_1988 | irrelevant | 0 | 0 | The study evaluates renal tubular function in cisplatin patients and does not report pharmacokinetic parameters for N-acetyl-L-glutamate. |
| popPK | Dehne_2002 | irrelevant | 0 | 0 | The paper studies renal function markers (including NAG, which is N-acetyl-beta-D-glucosaminidase, not N-acetyl-L-glutamate) in patients undergoing surgery and does not report pharmacokinetic parameters for N-acetyl-L-glutamate. |
| popPK | EFSA_2024 | irrelevant | 0 | 0 | The paper is a risk assessment for tetrabromobisphenol A (TBBPA) and does not involve n_acetyl_l_glutamate or its pharmacokinetics. |
| popPK | EFSA_2026 | irrelevant | 0 | 0 | The paper concerns the safety re-evaluation of sucralose (E 955), not the pharmacokinetics of n-acetyl-L-glutamate. |
| PGx | Elshereef_2026 | not_relevant | 0 | 0 | The paper describes the structural biology of the PII-NAGK protein complex in photoautotrophs, not the pharmacogenomics of N-acetyl-L-glutamate as a drug. |
| popPK | Emmens_2016 | irrelevant | 0 | 0 | The paper studies kidney injury molecule-1 (KIM-1) in heart failure and does not report pharmacokinetic parameters for N-acetyl-L-glutamate. |
| popPK | Errey_2005 | irrelevant | 0 | 0 | The paper describes the enzymatic kinetics of ArgA in Mycobacterium tuberculosis, not the pharmacokinetics of N-acetyl-L-glutamate as a drug. |
| popPK | Fernández-Murga_2004 | irrelevant | 0 | 0 | The paper describes the enzymatic kinetics of N-acetyl-L-glutamate kinase in a bacterium, not the pharmacokinetics of N-acetyl-L-glutamate as a drug. |
| PGx | Fokina_2010 | not_relevant | 0 | 0 | The paper studies protein-protein interactions in bacteria, not human pharmacogenomics or drug PK/PD. |
| popPK | Fraser_2001 | irrelevant | 0 | 0 | The paper studies renal markers in inflammatory bowel disease patients and does not report pharmacokinetic parameters for N-acetyl-L-glutamate. |
| popPK | Hamdam_2013 | irrelevant | 0 | 0 | The paper is a review of safety pharmacology concepts and does not report any pharmacokinetic parameters for n_acetyl_l_glutamate. |
| popPK | Hara_1998 | irrelevant | 0 | 0 | The study measures N-acetyl-beta-D-glucosaminidase (NAG) as a renal biomarker, not the drug N-acetyl-L-glutamate, and does not report PK parameters for the target drug. |
| popPK | Haustein_1992 | irrelevant | 0 | 0 | The study evaluates the renal safety of gadolinium-DTPA, and N-acetyl-beta-D-glucosaminidase (beta-NAG) is used as a urinary biomarker, not as the subject drug for pharmacokinetic analysis. |
| popPK | Hazar_2009 | irrelevant | 0 | 0 | The study assesses renal function in children after HSCT and does not report pharmacokinetic parameters for N-acetyl-L-glutamate. |
| popPK | Holtbäck_1999 | irrelevant | 0 | 0 | The study investigates the mechanism of FK506/520 on renal Na+,K+-ATPase activity and does not report pharmacokinetic parameters for N-acetyl-L-glutamate. |
| popPK | Homma_1992 | irrelevant | 0 | 0 | The study focuses on beta-2-microglobulin and NAG (N-acetyl-beta-D-glucosaminidase) as renal markers, not the pharmacokinetics of N-acetyl-L-glutamate. |
| popPK | Hong_2007 | irrelevant | 0 | 0 | The paper is a clinical study on diabetic nephropathy pathology and prognosis, not a pharmacokinetic study of N-acetyl-L-glutamate. |
| popPK | Hori_2018 | irrelevant | 0 | 0 | The study focuses on the uricosuric effects of calcium channel blockers in mice and does not report pharmacokinetic parameters for N-acetyl-L-glutamate. |
| popPK | Huang_2019 | irrelevant | 0 | 0 | The paper focuses on a duplex optical reporter for imaging kidney injury in mice and does not report pharmacokinetic parameters for N-acetyl-L-glutamate. |
| popPK | Hussein_2026 | irrelevant | 0 | 0 | The paper is a systematic review of preclinical studies on the plant Orostachys japonica and does not report pharmacokinetic parameters for n-acetyl-L-glutamate. |
| popPK | Inselmann_2003 | irrelevant | 0 | 0 | The study investigates the nephrotoxicity of amphotericin B in rats and does not report pharmacokinetic parameters for N-acetyl-L-glutamate. |
| popPK | Kanauchi_1993 | irrelevant | 0 | 0 | The paper is a histological study of diabetic nephropathy and does not report pharmacokinetic parameters for N-acetyl-L-glutamate. |
| popPK | Kanauchi_1995 | irrelevant | 0 | 0 | The paper studies urinary fibronectin in diabetic nephropathy and does not involve n_acetyl_l_glutamate or its pharmacokinetics. |
| popPK | Kanauchi_1996 | irrelevant | 0 | 0 | The study investigates TIMP-1 in diabetic nephropathy and does not involve n_acetyl_l_glutamate or its pharmacokinetics. |
| popPK | Khan_2006 | irrelevant | 0 | 0 | The study investigates the nephroprotective effects of Spirulina on Cyclosporine-induced toxicity in rats and does not report pharmacokinetic parameters for N-acetyl-L-glutamate. |
| popPK | Kharasch_1998 | irrelevant | 0 | 0 | The paper discusses the nephrotoxicity of Compound A (a sevoflurane degradant) and mentions NAG (N-acetylglucosamine) only as a renal biomarker, not as a pharmacokinetic subject. |
| popPK | Kihara_1991 | irrelevant | 0 | 0 | The study investigates the protective effect of urinastatin on renal injury in rabbits and measures urinary N-acetyl-beta-D-glucosaminidase (NAG) as a biomarker, not the pharmacokinetics of N-acetyl-L-glutamate. |
| popPK | Kobayashi_2001 | irrelevant | 0 | 0 | The study investigates cisplatin-induced vomiting and renal toxicity in humans, and does not report pharmacokinetic parameters for n-acetyl-L-glutamate. |
| popPK | Kojima_1991 | irrelevant | 0 | 0 | The paper investigates urinary endothelin concentration in esophageal cancer patients and does not involve n-acetyl-L-glutamate or its pharmacokinetics. |
| popPK | Kojima_1994 | irrelevant | 0 | 0 | The study measures N-acetyl-beta-D-glucosaminidase (NAG) as a biomarker for renal tubular damage, not the pharmacokinetics of N-acetyl-L-glutamate. |
| popPK | Kolaja_1994 | irrelevant | 0 | 0 | The study investigates the nephrotoxicity of D-ormaplatin in rats and does not report pharmacokinetic parameters for N-acetyl-L-glutamate. |
| popPK | Lema_1995 | irrelevant | 0 | 0 | The study measures renal function and urinary N-acetyl-beta-D-glucosaminidase (NAG) activity, not the pharmacokinetics of N-acetyl-L-glutamate. |
| popPK | Lim_2001 | irrelevant | 0 | 0 | The paper studies renal dysfunction in workers exposed to lead and does not report pharmacokinetic parameters for N-acetyl-L-glutamate. |
| popPK | Liu_2025 | irrelevant | 0 | 0 | The paper investigates arginine metabolism and ASS1 in ulcerative colitis, not the pharmacokinetics of N-acetyl-L-glutamate. |
| popPK | Lu_2019 | irrelevant | 0 | 0 | The paper studies the effects of Hirsutella sinensis on diabetic nephropathy in mice and does not report pharmacokinetic parameters for N-acetyl-L-glutamate. |
| popPK | Lufft_2002 | irrelevant | 0 | 0 | The paper studies contrast media nephropathy and uses beta-N-acetyl-glucosaminidase (an enzyme) as a marker, not the drug N-acetyl-L-glutamate. |
| popPK | Manitius_1997 | irrelevant | 0 | 0 | The paper studies N-acetyl-beta-D-glucosaminidase (NAG), a renal enzyme marker, not the drug N-acetyl-L-glutamate. |
| popPK | McCune_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of busulfan and its association with endogenous metabolites, not the pharmacokinetics of N-acetyl-L-glutamate. |
| popPK | Muthuraman_2011 | irrelevant | 0 | 0 | The study focuses on the renoprotective effects of flunarizine against gentamicin-induced nephrotoxicity and does not report pharmacokinetic parameters for N-acetyl-L-glutamate. |
| popPK | Nascimben_2025 | irrelevant | 0 | 0 | The paper describes a bioinformatics tool for analyzing bacterial biofilm gene expression (RNA-seq) and contains no pharmacokinetic data for N-acetyl-L-glutamate. |
| popPK | Novotná_2023 | irrelevant | 0 | 0 | The paper studies pharmacokinetics of DON prodrugs (e.g., P11, DRP-104) in mice, not n-acetyl-L-glutamate. |
| popPK | Obrador_2026 | irrelevant | 0 | 0 | The paper is a review of radiomitigators for radiation injury and does not contain pharmacokinetic data for n-acetyl-L-glutamate. |
| popPK | Ohtake_2008 | irrelevant | 0 | 0 | The study focuses on the pathological effects of ARB therapy in glomerulonephritis and does not report pharmacokinetic parameters for N-acetyl-L-glutamate. |
| popPK | Oláh_2026 | irrelevant | 0 | 0 | The paper investigates the neurobiology of GluN2D NMDARs and the pharmacology of ketamine and NAB14, not the pharmacokinetics of n-acetyl-L-glutamate. |
| popPK | Omozee_2019 | irrelevant | 0 | 0 | The study measures urinary N-acetyl-beta-d-glucosaminidase (NAG) as a diagnostic marker for diabetic nephropathy, not the pharmacokinetics of N-acetyl-L-glutamate. |
| popPK | Ong-ajyooth_1998 | irrelevant | 0 | 0 | The paper studies renal function in beta-thalassemia patients and does not report pharmacokinetic parameters for N-acetyl-L-glutamate. |
| popPK | Orozco-Ibarra_2007 | irrelevant | 0 | 0 | The study investigates D-serine-induced nephrotoxicity and oxidative stress markers, not the pharmacokinetics of N-acetyl-L-glutamate. |
| popPK | Pak_1987 | irrelevant | 0 | 0 | The study investigates the nephrotoxicity of cyclosporin in rats and uses N-acetyl-s-D-glucosaminidase (NAG) as a diagnostic biomarker, not N-acetyl-L-glutamate as the subject drug for PK analysis. |
| popPK | Pascal_2023 | irrelevant | 0 | 0 | The paper is a bioinformatics study on gut microbiome metabolic pathways and does not report pharmacokinetic parameters for N-acetyl-L-glutamate. |
| popPK | Patzer_2001 | irrelevant | 0 | 0 | The paper studies renal function markers (including beta-N-acetylglucosaminidase) in children after stem cell transplantation and does not report pharmacokinetic parameters for N-acetyl-L-glutamate. |
| popPK | Pearson_2026 | irrelevant | 0 | 0 | The study focuses on the metabolomic and lipidomic effects of retatrutide, not the pharmacokinetics of N-acetyl-L-glutamate. |
| popPK | Piper_2003 | irrelevant | 0 | 0 | The study investigates renal biomarkers (including N-acetyl-beta-glucosaminidase) in cardiac surgery patients, not the pharmacokinetics of N-acetyl-L-glutamate. |
| popPK | Qi_2021 | irrelevant | 0 | 0 | The paper is a metabolomics study where N-acetyl-L-glutamate is identified as a biomarker/metabolite in rats, not a pharmacokinetic study of the drug itself. |
| popPK | Raguenez-Viotte_1988 | irrelevant | 0 | 0 | The study investigates the renal toxicity of celiptium (N2-methyl-9-hydroxyellipticinium acetate) in rats, not the pharmacokinetics of n-acetyl-L-glutamate. |
| popPK | Ramos_2007 | irrelevant | 0 | 0 | The study investigates the anti-inflammatory effects of phosphatidylserine liposomes in mice and does not report pharmacokinetic parameters for N-acetyl-L-glutamate. |
| popPK | Reece_1986 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cisplatin (platinum), not n-acetyl-l-glutamate. |
| PGx | Reid_2025 | not_relevant | 0 | 0 | The paper describes promiscuous enzyme activities and metabolic engineering in bacteria, not the pharmacogenomics of N-acetyl-l-glutamate as a drug. |
| popPK | Riau_2019 | irrelevant | 0 | 0 | The paper studies the surface immobilization of nano-silver on medical devices and has no relation to the pharmacokinetics of n_acetyl_l_glutamate. |
| popPK | Roberts_1990 | irrelevant | 0 | 0 | The paper studies N-acetyl-beta-D-glucosaminidase (NAG) as a renal marker, not N-acetyl-L-glutamate, and contains no PK parameters for the target drug. |
| popPK | Robertshaw_1993 | irrelevant | 0 | 0 | The study measures urinary excretion of N-acetyl-beta-glucosaminidase (NAG) as a renal biomarker, not the pharmacokinetics of N-acetyl-L-glutamate. |
| popPK | Rojanasthien_2001 | irrelevant | 0 | 0 | The paper studies fosfomycin and cisplatin nephrotoxicity, and the "N-acetyl" mentioned refers to N-acetyl-beta-D-glucosaminidase (NAG), not the drug N-acetyl-L-glutamate. |
| popPK | Ronca_1998 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of chondroitin sulfate, not n-acetyl-L-glutamate. |
| popPK | Rosenman_1987 | irrelevant | 0 | 0 | The paper studies nephrotoxicity of silver exposure in workers and does not report pharmacokinetic parameters for N-acetyl-L-glutamate. |
| popPK | Rustom_2001 | irrelevant | 0 | 0 | The study focuses on renal tubular catabolism of Aprotinin and does not report pharmacokinetic parameters for N-acetyl-L-glutamate. |
| popPK | Rusu_2026 | irrelevant | 0 | 0 | The paper is a review of pyrrolidine-based antibacterial agents and does not contain pharmacokinetic data for n-acetyl-L-glutamate. |
| popPK | Rutkowski_1999 | irrelevant | 0 | 0 | The paper uses N-acetyl-L-glutamate (NAG) as a urinary biomarker for tubular damage in hypertension, not as a subject drug for pharmacokinetic modeling. |
| popPK | Rygaard_1988 | irrelevant | 0 | 0 | The study investigates the effects of contrast media (diatrizoate, iohexol, ioxilan) in rabbits and does not involve n_acetyl_l_glutamate. |
| popPK | Sandborgh-Englund_1996 | irrelevant | 0 | 0 | The study investigates renal toxicity from mercury exposure and measures N-acetyl-beta-glucosaminidase (NAG), not the drug N-acetyl-L-glutamate. |
| popPK | Satarug_2019 | irrelevant | 0 | 0 | The paper studies cadmium exposure and kidney injury markers (NAG, beta2-microglobulin) and does not report pharmacokinetic parameters for N-acetyl-L-glutamate. |
| popPK | Schmelter_2023 | irrelevant | 0 | 0 | The paper is a proteomic study on glaucoma neuroprotection using a CDR1 peptide and does not report any pharmacokinetic parameters for n-acetyl-L-glutamate. |
| popPK | Schnabel_1991 | irrelevant | 0 | 0 | The study investigates cyclosporine nephrotoxicity in rats and does not report pharmacokinetic parameters for N-acetyl-L-glutamate. |
| popPK | Shelley_2014 | irrelevant | 0 | 0 | The paper is an epidemiological study on uranium exposure and kidney outcomes, using N-acetyl-β-D-glucosaminidase (NAG) as a biomarker, not a pharmacokinetic study of N-acetyl-L-glutamate. |
| popPK | Sheu_1993 | irrelevant | 0 | 0 | The paper studies renal function in neonates using N-acetyl-beta-D-glucosaminidase (NAG) as a marker, not the pharmacokinetics of N-acetyl-L-glutamate. |
| popPK | Shibasaki_1993 | irrelevant | 0 | 0 | The study investigates the nephroprotective effects of polyaspartic acid on cadmium-induced toxicity in rats and does not report pharmacokinetic parameters for N-acetyl-L-glutamate. |
| popPK | Sirwi_2026 | irrelevant | 0 | 0 | The paper is a review of fangchinoline, not n_acetyl_l_glutamate, and contains no PK data for the target drug. |
| popPK | Smets_2012 | irrelevant | 0 | 0 | The study focuses on renal function in dogs with Cushing's syndrome and does not report pharmacokinetic parameters for N-acetyl-L-glutamate. |
| popPK | Smolkin_2008 | irrelevant | 0 | 0 | The study focuses on renal function in thalassemia patients and measures N-acetyl-D-glucosaminidase (NAG), which is a different compound from the target drug N-acetyl-L-glutamate. |
| popPK | Stillman_1997 | irrelevant | 0 | 0 | The study focuses on the histopathology of cyclosporine nephropathy in rats, and N-acetyl-beta-D-glucosaminidase (NAG) is used as a urinary biomarker, not as the subject drug for pharmacokinetic analysis. |
| popPK | Su_2026 | irrelevant | 0 | 0 | The paper is a clinical study on heart failure and SGLT2 inhibitors focusing on ketone body metabolomics, with no mention of n-acetyl-L-glutamate pharmacokinetics. |
| popPK | Suleimani_2023 | irrelevant | 0 | 0 | The study investigates the nephroprotective effects of diminazene, lisinopril, and valsartan in rats, and does not report pharmacokinetic parameters for N-acetyl-L-glutamate. |
| popPK | Sözeri_1997 | irrelevant | 0 | 0 | The study investigates renal function markers (including NAG) in Wilson's disease patients treated with D-penicillamine, not the pharmacokinetics of N-acetyl-L-glutamate. |
| popPK | Takano_1989 | irrelevant | 0 | 0 | The study focuses on guanidinoacetic acid (GAA) as a marker for renal damage and does not report pharmacokinetic parameters for N-acetyl-L-glutamate. |
| popPK | Tiuliandin_1996 | irrelevant | 0 | 0 | The paper studies ifosfamide pharmacokinetics/toxicity and mentions N-acetyl-D-hexoaminidase (NAG) only as a renal biomarker, not N-acetyl-L-glutamate PK. |
| popPK | Toutain_1987 | irrelevant | 0 | 0 | The study investigates the nephrotoxicity of gentamicin and muzolimine in rats, and n-acetyl-beta-D-glucosaminidase is mentioned only as a renal enzyme marker, not as the subject drug n-acetyl-L-glutamate. |
| popPK | Uozumi_1996 | irrelevant | 0 | 0 | The study investigates cisplatin nephrotoxicity and uses N-acetyl-beta-D-glucosaminidase (NAG) as a biomarker, not N-acetyl-L-glutamate as the subject drug. |
| popPK | Voskaridou_2006 | irrelevant | 0 | 0 | The paper studies N-acetyl-beta-D-glucosaminidase (NAG) as a renal biomarker, not the drug N-acetyl-L-glutamate, and contains no pharmacokinetic parameters. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The paper describes the structural and mechanistic insights of the enzyme OkaE in the biosynthesis of okaramines, not the pharmacokinetics of N-acetyl-L-glutamate. |
| popPK | Weaver_2003 | irrelevant | 0 | 0 | The paper studies lead biomarkers and renal function, and the "N-acetyl" mentioned refers to N-acetyl-beta-D-glucosaminidase (NAG), not the drug N-acetyl-L-glutamate. |
| popPK | Weaver_2011 | irrelevant | 0 | 0 | The study investigates the association between urine cadmium and kidney function in lead workers, and does not report pharmacokinetic parameters for N-acetyl-L-glutamate. |
| popPK | Whiting_1996 | irrelevant | 0 | 0 | The study investigates gentamicin nephrotoxicity and renal enzyme activities (NAG, AAP, GGT), not the pharmacokinetics of N-acetyl-L-glutamate. |
| popPK | Wolfgang_1994 | irrelevant | 0 | 0 | The study investigates the nephrotoxicity of platinum compounds (cisplatin, carboplatin, CI-973) in rats and does not involve n-acetyl-L-glutamate. |
| popPK | Yang_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of Fuzi constituents (aconitine, hypaconitine, mesaconitine) in mice, not n-acetyl-L-glutamate. |
| popPK | Zahmatkesh_2009 | irrelevant | 0 | 0 | The study investigates cyclosporine nephrotoxicity in rats and measures N-acetyl-beta-D-glucosaminidase (NAG) activity, which is a different compound from N-acetyl-L-glutamate. |
| popPK | Zhou_2025 | irrelevant | 0 | 0 | The paper is a proteomic study of blood-brain barrier transporters and does not report pharmacokinetic parameters for n-acetyl-L-glutamate. |
| popPK | van_2016 | irrelevant | 0 | 0 | The study focuses on the safety and efficacy of an SGLT2 inhibitor (ISIS 388626) and does not report pharmacokinetic parameters for N-acetyl-L-glutamate. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bn_acetyl_l_glutamate%5D&amp;body=Drug%3A%20n_acetyl_l_glutamate%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_n_acetyl_l_glutamate%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
