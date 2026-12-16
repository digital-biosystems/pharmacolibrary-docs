<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Nalotimagene carmaleucel&quot;}]"></div>

# Nalotimagene carmaleucel

- **generic name:** Nalotimagene carmaleucel
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB19155](https://go.drugbank.com/drugs/DB19155) · **PubChem:** none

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
| 2026-12-14 08:24 | 10:45 | 0/0/0 | 0/0/0 | 0/0/0 | 677,410/14,310 | einfracz / qwen3.8-27b | 12 | 12/0 | 12/0 | 0 |

## Coverage

- **PubMed hits:** 123 matched, 91 returned
- **screened:** 12  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Ding_2009.pdf` | Ding ZX et al., [Inhibitory effects of HSV-tk/GCV syste…, [Zhonghua yan ke za zhi] Ch… (2009) | pd | 4 |  | [19957678](https://www.ncbi.nlm.nih.gov/pubmed/19957678) | metadata signals extractable PD data (IC50) |
| `Sha_1998.pdf` | Sha H et al., [Experimental studies on human lung can…, Zhonghua jie he he hu xi za… (1998) | pd | 4 |  | [11326946](https://www.ncbi.nlm.nih.gov/pubmed/11326946) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-14 08:23 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Acklin_2020 | irrelevant | 0 | 0 | The paper studies cisplatin-induced neuropathy in mice and does not involve nalotimagene_carmaleucel or any pharmacokinetic parameters. |
| popPK | Agbaria_2001 | irrelevant | 0 | 0 | The paper studies ganciclovir in murine cells, not nalotimagene_carmaleucel. |
| popPK | Alauddin_2007 | irrelevant | 0 | 0 | The paper studies the biodistribution of radiolabeled adenosine derivatives in mice, not the pharmacokinetics of nalotimagene_carmaleucel. |
| popPK | Balzarini_1993 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study of antiherpetic drugs on murine cells and does not involve nalotimagene_carmaleucel or report any pharmacokinetic parameters. |
| popPK | Barba_1993 | irrelevant | 0 | 0 | The paper studies HSV-thymidine kinase gene therapy and ganciclovir in rat brain tumors, not the pharmacokinetics of nalotimagene_carmaleucel. |
| popPK | Bashyal_2022 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics and safety of HSV-TK gene-modified MSCs and ganciclovir/valganciclovir, not the pharmacokinetics of nalotimagene_carmaleucel. |
| popPK | Bi_2003 | irrelevant | 0 | 0 | The paper studies thymidine kinase gene therapy for neuroblastoma and does not involve nalotimagene_carmaleucel or its pharmacokinetics. |
| popPK | Blumenthal_2007 | irrelevant | 0 | 0 | The paper describes a gene therapy study in mice involving suicide genes (HSV-TK) and ganciclovir, and does not report pharmacokinetic parameters for nalotimagene_carmaleucel. |
| popPK | Boggian_2000 | irrelevant | 0 | 0 | The paper describes a virology study on HSV-1 infection in mice and contains no pharmacokinetic data for nalotimagene_carmaleucel. |
| popPK | Boucher_2000 | irrelevant | 0 | 0 | The paper studies the mechanism of action of ganciclovir and hydroxyurea in cell lines, not the pharmacokinetics of nalotimagene_carmaleucel. |
| popPK | Buschhausen_1985 | irrelevant | 0 | 0 | The paper describes an in vitro study on DNA methylation and gene expression in rat cells, containing no pharmacokinetic data for nalotimagene_carmaleucel. |
| popPK | Chen_1995 | irrelevant | 0 | 0 | The paper studies ganciclovir and HSV-tk in rat glioma cells, not nalotimagene_carmaleucel. |
| popPK | Chu_2025 | irrelevant | 0 | 0 | The paper is a study on periodontitis and senescence in mice and does not involve nalotimagene_carmaleucel or any pharmacokinetic parameters. |
| popPK | Colombo_2005 | irrelevant | 0 | 0 | The paper describes a clinical gene therapy study for glioblastoma and does not report pharmacokinetic parameters for nalotimagene_carmaleucel. |
| popPK | Cordeiro_2025 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro evaluation of mesoporous silica nanoparticles for gene delivery and chemotherapy, and does not contain any pharmacokinetic data for nalotimagene_carmaleucel. |
| popPK | Ding_2009 | irrelevant | 0 | 0 | The paper studies the HSV-tk/GCV suicide gene system in rabbit lens cells and does not involve nalotimagene_carmaleucel or its pharmacokinetics. |
| popPK | Drinkwater_1986 | irrelevant | 0 | 0 | The paper describes a molecular biology study on chemically induced mutagenesis in a shuttle vector and contains no pharmacokinetic data for nalotimagene_carmaleucel. |
| popPK | Eckert_1987 | irrelevant | 0 | 0 | The paper describes a mutagenesis study in Escherichia coli and does not involve the drug nalotimagene_carmaleucel or any pharmacokinetic parameters. |
| popPK | Eckert_1997 | irrelevant | 0 | 0 | The paper describes an in vitro DNA polymerase mutation assay and does not contain any pharmacokinetic data for nalotimagene_carmaleucel. |
| popPK | Eckert_1999 | irrelevant | 0 | 0 | The paper is a review of DNA polymerase mechanisms and in vitro mutagenesis assays, containing no pharmacokinetic data for nalotimagene_carmaleucel. |
| popPK | Esmaeili_2025 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics and pharmacodynamics of molnupiravir, not nalotimagene_carmaleucel. |
| popPK | Esmaeli_2026 | irrelevant | 0 | 0 | The paper is a review of curcumin's anticancer potential and does not contain pharmacokinetic data for nalotimagene_carmaleucel. |
| popPK | Evrard_1996 | irrelevant | 0 | 0 | The paper describes an in vitro screening method for nucleoside analogs in gene therapy and does not involve nalotimagene_carmaleucel or report any pharmacokinetic parameters. |
| popPK | Fan_2025 | irrelevant | 0 | 0 | The paper is a review of flavonoids in neurological diseases and does not mention nalotimagene_carmaleucel or report any pharmacokinetic parameters for it. |
| popPK | Fisher_2010 | irrelevant | 0 | 0 | The paper is a developmental neurobiology study on pallial growth in mice and does not contain any pharmacokinetic data for nalotimagene_carmaleucel. |
| PGx | Frank_2002 | not_relevant | 0 | 0 | The paper investigates the cytotoxicity of prodrugs (4-IM, 2-AA) activated by CYP4B1 in gliosarcoma cells, not the pharmacokinetics or pharmacodynamics of nalotimagene_carmaleucel. |
| popPK | Ge_1997 | irrelevant | 0 | 0 | The paper studies the gene therapy of glioma cells using cytosine deaminase and 5-fluorocytosine, not the pharmacokinetics of nalotimagene_carmaleucel. |
| popPK | Guan_2001 | irrelevant | 0 | 0 | The paper describes in vitro gene therapy experiments with ovarian cancer cells and does not involve nalotimagene_carmaleucel or any pharmacokinetic parameters. |
| popPK | Gynther_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ganciclovir, not nalotimagene_carmaleucel. |
| popPK | Gómez-Perales_2021 | irrelevant | 0 | 0 | no_text gate: only 59 chars of text extracted (&lt; 400) |
| popPK | Haberkorn_1998 | irrelevant | 0 | 0 | The study investigates ganciclovir uptake in cell lines and does not involve nalotimagene_carmaleucel. |
| popPK | Hayashi_2006 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of acyclovir and ganciclovir in the context of HSV-TK gene therapy, not nalotimagene_carmaleucel. |
| PGx | Hu_2010 | not_relevant | 0 | 0 | The paper discusses ganciclovir and glioblastoma, not nalotimagene_carmaleucel. |
| popPK | Iijima_1999 | irrelevant | 0 | 0 | The paper describes an in-vitro gene therapy study using a Sindbis virus vector and ganciclovir, and does not involve the drug nalotimagene_carmaleucel or report any pharmacokinetic parameters. |
| popPK | Jeon_2017 | irrelevant | 0 | 0 | The paper is a preclinical study on senescent cells and osteoarthritis in mice and does not involve the drug nalotimagene_carmaleucel or any pharmacokinetic parameters. |
| popPK | Jung_1998 | irrelevant | 0 | 0 | The paper studies GnRH gene regulation in GT1-1 cells and does not involve nalotimagene_carmaleucel or any pharmacokinetic parameters. |
| popPK | Kajiwara_2007 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ganciclovir (GCV) in liposomes, not nalotimagene_carmaleucel. |
| popPK | Khairullina_2023 | irrelevant | 0 | 0 | The paper is a QSAR study on HSV-TK inhibitors and does not report pharmacokinetic parameters for nalotimagene_carmaleucel. |
| popPK | Ladd_2013 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on ganciclovir and vorinostat, and does not involve nalotimagene_carmaleucel or report any pharmacokinetic parameters. |
| popPK | Liu_2001 | irrelevant | 0 | 0 | The paper describes an in-vitro gene transfer study using pseudotyped HIV vectors and does not involve the drug nalotimagene_carmaleucel or any pharmacokinetic parameters. |
| popPK | Marquez_2005 | irrelevant | 0 | 0 | The paper is a mechanistic study of herpes thymidine kinase and nucleoside analogues, not a pharmacokinetic study of nalotimagene_carmaleucel. |
| popPK | Martin_2001 | irrelevant | 0 | 0 | The paper describes in vitro inhibitors of herpes simplex virus thymidine kinase and does not involve nalotimagene_carmaleucel or its pharmacokinetics. |
| popPK | McMasters_1998 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on gene therapy bystander effects in colon cell lines and does not involve nalotimagene_carmaleucel or report any pharmacokinetic parameters. |
| popPK | Mendonça_2024 | irrelevant | 0 | 0 | The paper investigates the antiviral activity of Myrtaceae plant extracts against SARS-CoV-2 and does not mention nalotimagene_carmaleucel or report any pharmacokinetic parameters. |
| popPK | Miyagawa_2003 | irrelevant | 0 | 0 | The paper studies ganciclovir and imaging tracers in a rat brain tumor model, not nalotimagene_carmaleucel. |
| popPK | Miyagawa_2008 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of radiotracers ([18F]FEAU, [18F]FFEAU) for imaging HSV-tk expression, not the drug nalotimagene_carmaleucel. |
| popPK | Mutlu_2024 | irrelevant | 0 | 0 | The paper describes the mechanism of action of a STING degrader (AK59) and does not contain any pharmacokinetic data for nalotimagene_carmaleucel. |
| popPK | Nash_2022 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of Interleukin-2 (IL2) produced by engineered cells, not nalotimagene_carmaleucel. |
| popPK | Nimmagadda_2007 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the imaging agent (18)F-FIAU in dogs, not the drug nalotimagene_carmaleucel. |
| popPK | Nishihara_1997 | irrelevant | 0 | 0 | The paper studies gene therapy efficacy (HSV-tk/GCV) in thyroid carcinoma cells and mice, not the pharmacokinetics of nalotimagene_carmaleucel. |
| popPK | Noy_2002 | irrelevant | 0 | 0 | The paper studies N-methanocarbathymidine, not nalotimagene_carmaleucel, and focuses on antitumor activity rather than PK parameters. |
| popPK | Noy_2002_2 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of N-methanocarbathymidine, not nalotimagene_carmaleucel. |
| popPK | Pasanen_2003 | irrelevant | 0 | 0 | The paper studies HSV-TK/GFP gene therapy in rat and mouse tumor models and does not involve nalotimagene_carmaleucel or report its pharmacokinetic parameters. |
| popPK | Patil_2000 | irrelevant | 0 | 0 | The paper studies gene therapy mechanisms (HSV-tk/ganciclovir) in breast cancer cells and does not report pharmacokinetic parameters for nalotimagene_carmaleucel. |
| popPK | Rainov_2001 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics of temozolomide and ganciclovir in glioma models, not the pharmacokinetics of nalotimagene_carmaleucel. |
| popPK | Rettig_2003 | irrelevant | 0 | 0 | The paper describes gene therapy for GVHD using a suicide gene system and does not report pharmacokinetic parameters for nalotimagene_carmaleucel. |
| popPK | Sant_1998 | irrelevant | 0 | 0 | The paper studies gene therapy in rabbits and does not report pharmacokinetic parameters for nalotimagene_carmaleucel. |
| popPK | Serabe_1999 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ganciclovir, not nalotimagene_carmaleucel. |
| popPK | Sha_1998 | irrelevant | 0 | 0 | The paper studies the HSV-TK/GCV gene therapy system in lung cancer cells and mice, not the pharmacokinetics of nalotimagene_carmaleucel. |
| popPK | Shao_2014 | irrelevant | 0 | 0 | The paper describes a gene therapy imaging study using quantum dots and does not report pharmacokinetic parameters for nalotimagene_carmaleucel. |
| popPK | Shewach_1994 | irrelevant | 0 | 0 | The paper studies the cytotoxicity of antiviral drugs (ganciclovir, etc.) in rat glioma cells and does not involve nalotimagene_carmaleucel or its pharmacokinetics. |
| PGx | Tanaka_2001 | not_relevant | 0 | 0 | The paper discusses the HSV-TK/GCV suicide gene therapy mechanism in HeLa cells, not the pharmacogenomics of nalotimagene_carmaleucel. |
| popPK | Trinh_1995 | irrelevant | 0 | 0 | The paper is an in-vitro/in-vivo gene therapy study comparing enzyme/prodrug systems (CD/5-FC and TK/GCV) and does not report pharmacokinetic parameters for nalotimagene_carmaleucel. |
| popPK | Unuofin_2026 | irrelevant | 0 | 0 | The paper is a review of breast cancer epidemiology and genetics, containing no pharmacokinetic data for nalotimagene_carmaleucel. |
| popPK | Vincent_1996 | irrelevant | 0 | 0 | The paper describes a gene therapy study in rats involving HSV-tk and ganciclovir, and does not contain any pharmacokinetic data for nalotimagene_carmaleucel. |
| popPK | Wang_2000 | irrelevant | 0 | 0 | The paper is an in-vitro gene therapy study involving HSV-tk and ganciclovir, unrelated to the pharmacokinetics of nalotimagene_carmaleucel. |
| popPK | Wang_2006 | irrelevant | 0 | 0 | The paper describes an in-vitro study of the HSV-tk gene system on human Tenon capsule fibroblasts and does not involve the drug nalotimagene_carmaleucel or any pharmacokinetic parameters. |
| popPK | Wei_2021 | irrelevant | 0 | 0 | The paper is a review of acyclovir (ACV), which is a completely different drug from nalotimagene_carmaleucel. |
| popPK | Whartenby_1999 | irrelevant | 0 | 0 | The paper studies the synergistic effect of interferon alpha2a and ganciclovir on tumor cell killing, not the pharmacokinetics of nalotimagene_carmaleucel. |
| popPK | Whartenby_2002 | irrelevant | 0 | 0 | The paper investigates the mechanism of action of ganciclovir in tumor cells and does not report pharmacokinetic parameters for nalotimagene_carmaleucel. |
| popPK | Wildner_2003 | irrelevant | 0 | 0 | The paper studies the inhibition of adenoviral vectors by antiviral drugs (e.g., ganciclovir, cidofovir) and does not report pharmacokinetic parameters for nalotimagene_carmaleucel. |
| popPK | Xu_1997 | irrelevant | 0 | 0 | The paper describes a gene therapy study using HSV-tk and gancyclovir in mice, not a pharmacokinetic study of nalotimagene_carmaleucel. |
| popPK | Xu_1998 | irrelevant | 0 | 0 | The paper describes a gene therapy study using an adenoviral vector and HSV-tk gene in cancer cells, which is unrelated to the pharmacokinetics of nalotimagene_carmaleucel. |
| popPK | Xu_1998_2 | irrelevant | 0 | 0 | The paper describes in vitro suicide gene systems in vascular cells and does not involve nalotimagene_carmaleucel or its pharmacokinetics. |
| popPK | Xu_1998_3 | irrelevant | 0 | 0 | The paper describes the construction of a recombinant adenovirus vector for gene therapy and its in vitro cytotoxic effects, containing no pharmacokinetic data for nalotimagene_carmaleucel. |
| popPK | Yadav_2022 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for anti-CD79b/CD3 and anti-gD/CD3 bispecific antibodies, not for nalotimagene_carmaleucel. |
| popPK | Zhang_1998 | irrelevant | 0 | 0 | The paper studies gene therapy (HSV-TK/CD) and prodrug sensitivity in pancreatic cancer cells, not the pharmacokinetics of nalotimagene_carmaleucel. |
| PGx | Zhou_2011 | not_relevant | 0 | 0 | The paper studies corneal epithelial cell regeneration and signaling pathways, unrelated to nalotimagene_carmaleucel or pharmacogenomics. |
| PGx | Zhou_2015 | not_relevant | 0 | 0 | The paper discusses corneal tissue engineering and stem cell proliferation, which is unrelated to the pharmacogenomics of nalotimagene_carmaleucel. |
| popPK | ter_2006 | irrelevant | 0 | 0 | The study investigates the delivery of adenoviral vectors in a glioma xenograft model and does not report pharmacokinetic parameters for nalotimagene_carmaleucel. |
| popPK | unknown_2015 | irrelevant | 0 | 0 | no_text gate: only 48 chars of text extracted (&lt; 400) |
| popPK | unknown_2021 | irrelevant | 0 | 0 | no_text gate: only 24 chars of text extracted (&lt; 400) |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bnalotimagene_carmaleucel%5D&amp;body=Drug%3A%20nalotimagene_carmaleucel%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_nalotimagene_carmaleucel%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
