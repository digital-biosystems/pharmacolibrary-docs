<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Interleukin-15, human recombinant&quot;}]"></div>

# Interleukin-15, human recombinant

- **generic name:** Interleukin-15, human recombinant
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB17467](https://go.drugbank.com/drugs/DB17467) · **PubChem:** none

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--red">Rejected</span> | [Park_2025_ALC](drugs/drug_interleukin_15_human_recombinant/pd_Park_2025_ALC.md) | Absolute Lymphocyte Count ← rhIL-7-hyFc · delayed effect through transit (transduction) compartments | — | Park S et al., Population Pharmacokinetic and Pharmaco…, Drug design, development an… (2025) | [10.2147/dddt.s564085](https://doi.org/10.2147/dddt.s564085) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 10:59 | 38:28 | 0/0/0 | 0/1/0 | 0/0/0 | 1,352,588/74,433 | einfracz / qwen3.8-27b | 48 | 42/6 | 48/0 | 0 |

## Coverage

- **PubMed hits:** 1122 matched, 199 returned
- **screened:** 46  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_4 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Desai_2026.pdf` | Desai DA et al., Quantitative Characterization of Innate…, The AAPS journal (2026) | pd | 5 | [10.1208/s12248-026-01314-y](https://doi.org/10.1208/s12248-026-01314-y) | [42760488](https://www.ncbi.nlm.nih.gov/pubmed/42760488) | metadata signals extractable PD data (PK-PD) |
| `Joslyn_2025.pdf` | Joslyn LR et al., A quantitative systems pharmacology mod…, European journal of pharmac… (2025) | pd | 5 | [10.1016/j.ejps.2025.107303](https://doi.org/10.1016/j.ejps.2025.107303) | [41033565](https://www.ncbi.nlm.nih.gov/pubmed/41033565) | metadata signals extractable PD data (PKPD) |
| `He_2023.pdf` | He Y et al., [Screening of small molecule inhibitors…, Sheng li xue bao : [Acta ph… (2023) | pd | 4 |  | [37909133](https://www.ncbi.nlm.nih.gov/pubmed/37909133) | metadata signals extractable PD data (IC50) |
| `Shi_2017.pdf` | Shi S et al., A novel self-cleavable tag Zbasic-∆I-CM…, Applied microbiology and bi… (2017) | pd | 4 | [10.1007/s00253-016-7848-2](https://doi.org/10.1007/s00253-016-7848-2) | [27683210](https://www.ncbi.nlm.nih.gov/pubmed/27683210) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-15 10:57 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Adib-Conquy_2014 | irrelevant | 0 | 0 | The paper is a review of NK cell immunology and TLR signaling, not a pharmacokinetic study of interleukin-15. |
| popPK | Alnabhan_2015 | irrelevant | 0 | 0 | The paper is an in-vitro immunology study on NK cell activation by cytokines, not a pharmacokinetic study of recombinant IL-15. |
| PGx | Alvarez_2002 | not_relevant | 2 | 5 | The paper studies the pharmacodynamic effect of IL-15 on adipose tissue in genetic obesity models (fa/fa, ob/ob), but these are disease models rather than pharmacogenomic variants affecting the drug's PK/PD in a standard population context. |
| popPK | Bachanova_2014 | irrelevant | 0 | 0 | The study focuses on the clinical efficacy of NK cell infusions and IL-2DT in AML, mentioning IL-15 only as a serum biomarker for correlation with NK expansion, without reporting any pharmacokinetic parameters for recombinant IL-15. |
| popPK | Barrenäs_2021 | irrelevant | 0 | 0 | The paper is an immunological study on vaccine efficacy in macaques focusing on IL-15 signaling pathways, not a pharmacokinetic study reporting quantitative disposition parameters for recombinant IL-15. |
| popPK | Becknell_2005 | irrelevant | 0 | 0 | The paper is a review of the biological roles of IL-2 and IL-15 in NK cells and does not report pharmacokinetic parameters for recombinant IL-15. |
| popPK | Bender_2024 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for mosunetuzumab, not interleukin_15_human_recombinant. |
| PGx | Benham_2015 | not_relevant | 0 | 0 | The paper studies a dendritic cell immunotherapy (Rheumavax) and its effect on cytokine levels, not the pharmacokinetics or pharmacodynamics of recombinant interleukin-15. |
| popPK | Bentebibel_2021 | irrelevant | 0 | 0 | The paper is a review of cytokines in melanoma treatment and does not report quantitative pharmacokinetic parameters for interleukin_15_human_recombinant. |
| popPK | Bergamaschi_2021 | irrelevant | 0 | 0 | The paper is a review of IL-15 immunotherapy that mentions favorable pharmacokinetics qualitatively but provides no quantitative PK parameters or models. |
| PGx | Bergamaschi_2021 | not_relevant | 0 | 0 | The paper is a review of IL-15 immunotherapy mechanisms and clinical trials, containing no data on pharmacogenomic effects of gene variants on PK or PD parameters. |
| popPK | Berger_2009 | irrelevant | 2 | 0 | The study focuses on immunologic effects and safety in nonhuman primates, mentioning plasma levels and clearance qualitatively but providing no quantitative PK parameters (CL, V, t1/2) or compartmental models. |
| popPK | Bergmann_2018 | irrelevant | 0 | 0 | The study is a mechanistic/therapeutic investigation of IL-15 inhibition in a mouse arthritis model and does not report pharmacokinetic parameters for recombinant human IL-15. |
| popPK | Bevilacqua_2024 | irrelevant | 0 | 0 | The paper is a mechanistic immunology study on T cell metabolism and does not report pharmacokinetic parameters for interleukin-15. |
| popPK | Bhat_2025 | irrelevant | 0 | 0 | The paper is a review of Model-Informed Drug Development (MIDD) and discusses PK for other drugs (nivolumab, atezolizumab, mavacamten), but contains no data for interleukin_15_human_recombinant. |
| popPK | Board_2024 | irrelevant | 0 | 0 | The paper focuses on the immunological mechanism of bispecific antibodies for HIV clearance and does not report pharmacokinetic parameters for interleukin-15. |
| popPK | Bobbala_2017 | irrelevant | 0 | 0 | The paper is a mechanistic immunology study on autoimmune diabetes pathogenesis and does not report pharmacokinetic parameters for recombinant IL-15. |
| popPK | Bonanni_2019 | irrelevant | 0 | 0 | The study focuses on NK cell immunotherapy and homing mechanisms in mice, not the pharmacokinetic disposition of interleukin-15. |
| popPK | Borthwick_2000 | irrelevant | 0 | 0 | The paper is an immunological study on T-cell differentiation and apoptosis, not a pharmacokinetic study of interleukin-15. |
| popPK | Boyman_2009 | irrelevant | 0 | 0 | The paper is a review of T-cell homeostasis mechanisms and does not report any pharmacokinetic parameters for interleukin-15. |
| popPK | Brighton_2017 | irrelevant | 0 | 0 | The paper describes the immunological mechanism of senescent cell clearance in the endometrium and does not report pharmacokinetic parameters for recombinant interleukin-15. |
| popPK | Campisciano_2019 | irrelevant | 0 | 0 | The paper is a microbiome/immunology study where IL-15 is mentioned only as a cytokine marker of immune response, not as a pharmacokinetic subject. |
| popPK | Cardoso_2020 | irrelevant | 0 | 0 | The paper investigates the immunological role of TRAIL and IL-15 signaling in NK cells during viral infection, not the pharmacokinetics of recombinant human IL-15. |
| popPK | Chang_2026 | irrelevant | 0 | 0 | The paper describes the engineering of CAR NK cells and their efficacy in cancer models, not the pharmacokinetic parameters of interleukin-15. |
| popPK | Cheng_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of KL130008, not interleukin_15_human_recombinant, which is only mentioned as a biomarker that was not affected. |
| popPK | Chua_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for mirikizumab (an anti-IL-23 antibody), not for interleukin_15_human_recombinant. |
| popPK | Cole_2026 | irrelevant | 0 | 0 | The paper describes a cytokine fusion protein (HCW9206) for CAR T cell manufacturing and efficacy in disease models, not the pharmacokinetics of recombinant interleukin-15. |
| popPK | Coquet_2007 | irrelevant | 0 | 0 | The paper focuses on the immunological effects of IL-21 on NKT cells and does not report pharmacokinetic parameters for interleukin_15_human_recombinant. |
| popPK | Cupi_2014 | irrelevant | 0 | 0 | The paper is a mechanistic study on celiac disease and scavenger receptors, not a pharmacokinetic study of recombinant interleukin-15. |
| popPK | Dann_2005 | irrelevant | 0 | 0 | The paper is an immunological study on NK cell activation and does not report any pharmacokinetic parameters for interleukin-15. |
| popPK | Dashti_2023 | irrelevant | 0 | 0 | The study focuses on the efficacy of AZD5582 and antibodies in reducing viral reservoirs in macaques, with no pharmacokinetic parameters reported for interleukin_15_human_recombinant (N-803 is a superagonist, not the recombinant protein itself, and no PK data is provided). |
| popPK | Dean_2006 | irrelevant | 0 | 0 | The study investigates the immunological effects of recombinant IL-15 in cats, not its pharmacokinetic parameters. |
| PGx | Di_2006 | not_relevant | 0 | 0 | The paper investigates the association between IL-15Ralpha genotypes and metabolic phenotypes (body composition, RMR) in a disease context, not the pharmacokinetics or pharmacodynamics of recombinant IL-15 as a therapeutic drug. |
| popPK | Di_2016 | irrelevant | 0 | 0 | The study is an immunological investigation of cytokine therapy in HBV transgenic mice and does not report pharmacokinetic parameters for interleukin-15. |
| popPK | Dunn_2009 | irrelevant | 0 | 0 | The study investigates immune responses in acute hepatitis B and mentions interleukin-15 only as a cytokine that was not induced, without reporting any pharmacokinetic parameters for recombinant interleukin-15. |
| popPK | Durbin_2000 | irrelevant | 0 | 0 | The paper is an immunological study on influenza infection in mice and does not report pharmacokinetic parameters for recombinant human interleukin-15. |
| popPK | El_2021 | irrelevant | 0 | 0 | The paper is an immunological study on Hepatitis E Virus pathogenesis and does not report pharmacokinetic parameters for interleukin-15. |
| popPK | Enose-Akahata_2019 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of Hu-Mikβ1 (an antibody), not interleukin_15_human_recombinant, which is only the target of the antibody. |
| popPK | Farinre_2025 | irrelevant | 0 | 0 | The study focuses on viral kinetics and reservoir establishment in SIV-infected macaques, not the pharmacokinetic parameters of interleukin_15_human_recombinant. |
| popPK | Fauchet_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for nemolizumab, not interleukin_15_human_recombinant. |
| PGx | Ficek_2019 | not_relevant | 0 | 0 | The paper studies the effect of IL-15 gene polymorphisms on body composition changes in response to exercise training, not the pharmacokinetics or pharmacodynamics of the drug interleukin_15_human_recombinant. |
| popPK | Fu_2025 | irrelevant | 0 | 0 | The study focuses on the efficacy and safety of engineered NK cells secreting IL-15, not the pharmacokinetic disposition parameters (CL, V, t1/2) of recombinant IL-15 itself. |
| popPK | Garcia-Chagollan_2013 | irrelevant | 0 | 0 | The paper is an immunological study on T-cell populations in cervical neoplasia and does not report pharmacokinetic parameters for recombinant interleukin-15. |
| popPK | Garrido_2018 | irrelevant | 0 | 0 | The study is an in-vitro immunological investigation of NK cell function and HIV clearance, not a pharmacokinetic study reporting disposition parameters for interleukin-15. |
| popPK | Geng_2026 | irrelevant | 0 | 0 | The paper investigates the immunological role of endogenous IL-15 in inflammation, not the pharmacokinetics of recombinant IL-15 as a drug. |
| popPK | Geyeregger_2014 | irrelevant | 0 | 0 | The paper describes an adoptive immunotherapy clinical trial where IL-15 is used as a culture reagent for T-cell expansion, not as the subject drug for pharmacokinetic analysis. |
| popPK | Ghobadi_2025 | irrelevant | 0 | 0 | The study evaluates a CAR-NK cell therapy (FT596) that incorporates an IL-15 fusion protein, but it does not report pharmacokinetic parameters for recombinant interleukin-15 as a standalone drug. |
| popPK | Giehl_2021 | irrelevant | 0 | 0 | The paper describes an immunotherapy study using an oncolytic virus expressing IL-15, not a pharmacokinetic study of recombinant IL-15 as a drug. |
| popPK | Gil-Cruz_2016 | irrelevant | 0 | 0 | The paper is an immunological study on the role of IL-15 in inflammation and does not report pharmacokinetic parameters for recombinant IL-15. |
| popPK | Giuliani_2019 | irrelevant | 0 | 0 | The paper investigates the immunological effects of HMBA on NK cells and mentions IL-15 only as a stimulant in an in vitro cytotoxicity assay, not as the subject of a pharmacokinetic study. |
| popPK | Golden-Mason_2014 | irrelevant | 0 | 0 | The paper investigates the immunological effects of HCV core protein on NK cells and does not report pharmacokinetic parameters for interleukin-15. |
| popPK | Gollnick_2023 | irrelevant | 0 | 0 | The paper is an immunological study on IL-27 and macrophages, not a pharmacokinetic study of interleukin-15. |
| PGx | Granado_2011 | not_relevant | 0 | 0 | The paper studies the neurotoxicity of methamphetamine and MDMA in D2 receptor knockout mice, not the pharmacokinetics or pharmacodynamics of recombinant human interleukin-15. |
| popPK | Hangasky_2020 | irrelevant | 2 | 1 | The paper is a review that consolidates half-life data for various IL-15 agonists (e.g., ALT-803, NKTR-255) rather than reporting original quantitative disposition parameters (CL, V, Q) for native recombinant human IL-15. |
| popPK | He_2013 | irrelevant | 0 | 0 | The study measures endogenous cytokine expression levels in HBV patients, not the pharmacokinetics of recombinant interleukin-15. |
| popPK | Helfer_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of lansoprazole, not interleukin_15_human_recombinant. |
| popPK | Henningsson_2012 | irrelevant | 0 | 0 | The paper is a mechanistic study on the role of IL-15 in arthritis in mice and does not report any pharmacokinetic parameters for recombinant IL-15. |
| popPK | Hoffman-Censits_2024 | irrelevant | 0 | 0 | The paper describes a clinical trial design where recombinant human IL-15 is a co-administered agent, and no quantitative pharmacokinetic parameters for IL-15 are reported. |
| popPK | Hsieh_2010 | irrelevant | 0 | 0 | The paper is a study on hepcidin transgenes in fish and immune gene expression, not a pharmacokinetic study of recombinant human interleukin-15. |
| popPK | Hsuchou_2009 | irrelevant | 2 | 0 | The study focuses on blood-brain barrier permeation and distribution in EAE mice rather than reporting standard quantitative population pharmacokinetic parameters (CL, V, ka) for the drug. |
| PGx | Humińska-Lisowska_2026 | not_relevant | 0 | 0 | The study examines associations between cytokine gene variants and physiological traits (fitness, hematological markers) in healthy adults, not the pharmacokinetics or pharmacodynamics of recombinant interleukin-15 as a therapeutic drug. |
| popPK | Huntington_2007 | irrelevant | 0 | 0 | The paper is an immunological study on NK cell maturation and KLRG1 expression, not a pharmacokinetic study of interleukin-15. |
| popPK | Huntington_2014 | irrelevant | 0 | 0 | The paper is a review of IL-15 biology and NK cell homeostasis, containing no pharmacokinetic data or quantitative disposition parameters. |
| popPK | Höcker_2008 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of basiliximab, not interleukin_15_human_recombinant, which is only mentioned as a potential signaling pathway in the discussion. |
| popPK | Intlekofer_2005 | irrelevant | 0 | 0 | The paper is a mechanistic immunology study in mice focusing on transcription factors and T-cell fate, not a pharmacokinetic study of interleukin-15. |
| popPK | Iwai_2008 | irrelevant | 0 | 0 | The paper is an immunological study on T cell proliferation mechanisms and does not report pharmacokinetic parameters for interleukin-15. |
| popPK | Jabeen_2024 | irrelevant | 0 | 0 | The study investigates cytokine expression levels (mRNA) in HCV patients, not the pharmacokinetics of recombinant interleukin-15. |
| popPK | James_2014 | irrelevant | 0 | 0 | The paper is an immunology study on TRAIL-based immunotherapy in mice and does not report pharmacokinetic parameters for interleukin-15. |
| popPK | Jamois_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of tocilizumab (an IL-6 receptor antagonist), not interleukin-15. |
| popPK | Jang_2026 | irrelevant | 0 | 0 | The study focuses on the immunological effects of rhIL-7-hyFc, and IL-15 is only used as a comparator cytokine in ex vivo experiments, with no PK parameters reported for it. |
| popPK | Jeon_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for recombinant human interleukin-7 hybrid Fc (rhIL-7-hyFc), not interleukin-15. |
| popPK | Ji_2024 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of PF-07209960, a bispecific fusion protein (anti-PD-1 antibody linked to an IL-15 mutein), rather than recombinant human interleukin-15 itself. |
| popPK | Jiravejchakul_2025 | irrelevant | 0 | 0 | The study profiles cytokine levels in dengue patients and identifies IL-15 as a biomarker, but does not report pharmacokinetic parameters (CL, V, etc.) for recombinant IL-15 as a dosed drug. |
| popPK | Jones_2026 | irrelevant | 0 | 0 | The study investigates ketamine and psilocybin as antidepressants, using IL-15 only as a biomarker for immune pathway analysis, not as the subject drug for pharmacokinetic modeling. |
| popPK | Joslyn_2025 | irrelevant | 2 | 0 | The paper describes a QSP model for engineered IL-15 therapeutics (Fc-fusions and TaCks) rather than the specific drug 'interleukin_15_human_recombinant' (native rIL-15), and no specific numeric PK parameter values (CL, V, etc.) are present in the provided evidence. |
| popPK | Kandikattu_2020 | irrelevant | 0 | 0 | The paper is a review of IL-15 immunotherapy for COVID-19 and does not report quantitative pharmacokinetic parameters for recombinant human IL-15. |
| popPK | Kim_2025 | irrelevant | 0 | 0 | The paper is a review of gene editing strategies for CAR-NK therapy and does not report quantitative pharmacokinetic parameters for interleukin-15. |
| popPK | Kim_2026 | irrelevant | 0 | 0 | The paper focuses on the mathematical derivation of a competitive TMDD model and applies it to anakinra and rhIL-7-hyFc, not interleukin_15_human_recombinant. |
| popPK | Kobayashi_2000 | irrelevant | 2 | 0 | The study is a preclinical biodistribution and qualitative PK comparison in mice, and no quantitative PK parameter values (CL, V, t1/2) are provided in the evidence. |
| popPK | Koch_2002 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for daclizumab, not interleukin_15_human_recombinant. |
| PGx | Koh_2009 | not_relevant | 0 | 0 | The study investigates the association between IL-15 gene polymorphisms and bone mineral density in postmenopausal women, not the pharmacokinetics or pharmacodynamics of recombinant IL-15 as a therapeutic drug. |
| popPK | Lantier_2020 | irrelevant | 0 | 0 | The paper focuses on the antitumor efficacy of the protozoan Neospora caninum, and while it mentions an engineered strain secreting IL-15, it does not report pharmacokinetic parameters (CL, V, etc.) for recombinant IL-15. |
| popPK | Lapaque_2009 | irrelevant | 0 | 0 | The paper is an immunological study on NK cell interactions with Salmonella-infected macrophages and does not report pharmacokinetic parameters for recombinant interleukin-15. |
| popPK | Lara-Aguilar_2023 | irrelevant | 0 | 0 | The paper is an observational immunology study on HCV/HIV coinfection and senescence, not a pharmacokinetic study of recombinant interleukin-15. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper is a systematic review of the pharmacokinetics of anakinra (IL-1 receptor antagonist), not interleukin-15 (IL-15). |
| popPK | Liu_2018 | irrelevant | 2 | 2 | The study focuses on ALT-803 (an IL-15 superagonist complex), not recombinant IL-15 itself, and only reports half-life and Cmax without full compartmental PK parameters (CL, V). |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for venetoclax, not interleukin_15_human_recombinant. |
| PGx | Loro_2018 | not_relevant | 0 | 0 | The paper investigates the physiological effects of IL15RA gene deletion on muscle mitochondrial structure in mice, not the pharmacokinetics or pharmacodynamics of recombinant IL-15 as a therapeutic drug. |
| PGx | Lu_2020 | not_relevant | 0 | 0 | The paper studies the effect of a Traditional Chinese Medicine on CPT-11-induced diarrhea and does not report any pharmacogenomic effects on the PK or PD of recombinant human interleukin-15. |
| popPK | Lui_2023 | irrelevant | 0 | 0 | The paper is a review of the mechanism of action and clinical efficacy of N803 (an IL-15 heterodimeric agonist) and does not report quantitative pharmacokinetic parameters (CL, V, etc.) for recombinant IL-15. |
| popPK | Luo_2026 | irrelevant | 0 | 0 | The paper describes a multifunctional fusion protein (hyperIL-15×sCD4-Fc) for HIV reservoir reduction and does not report pharmacokinetic parameters for recombinant interleukin-15. |
| popPK | Luu_2022 | irrelevant | 0 | 0 | The paper is a mechanistic study on NK cell development and gene regulation, not a pharmacokinetic study of interleukin-15. |
| popPK | Mah_2017 | irrelevant | 0 | 0 | The paper is a mechanistic immunology study focusing on NK cell metabolism and viral control, not a pharmacokinetic study of interleukin-15. |
| popPK | Maldonado_2025 | irrelevant | 0 | 0 | The study focuses on a cancer vaccine and immune response, using interleukin-15 (N-803) only as a co-administered agent without reporting any pharmacokinetic parameters for it. |
| popPK | Marchand_2023 | irrelevant | 0 | 0 | The paper describes a proof-of-concept for switchable protein therapeutics (including an Fc-fused IL-15) but does not report quantitative population pharmacokinetic parameters (CL, V, etc.) for interleukin_15_human_recombinant. |
| popPK | Marques_2024 | irrelevant | 0 | 0 | The paper is a general review of precision medicine and in silico approaches, containing no specific pharmacokinetic data or models for interleukin_15_human_recombinant. |
| popPK | Martinez_2008 | irrelevant | 0 | 0 | The paper is an immunological study on NK cell activation and viral clearance, not a pharmacokinetic study of interleukin-15. |
| popPK | McMahon_2002 | irrelevant | 0 | 0 | The paper is an immunology study on NK cell receptor expression in mice and does not report pharmacokinetic parameters for interleukin-15. |
| popPK | Meng_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of gecacitinib, not interleukin_15_human_recombinant. |
| popPK | Miller_2013 | irrelevant | 0 | 0 | The paper is a review of NK cell therapy and mentions IL-15 only as a cytokine for expansion, without reporting any pharmacokinetic parameters or quantitative disposition data. |
| popPK | Muthukrishnan_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for clazakizumab (an anti-IL-6 antibody), not for interleukin_15_human_recombinant. |
| popPK | Naskar_2026 | irrelevant | 0 | 0 | The paper is an immunological study on NK cell-mediated clearance of bacteria in mice, not a pharmacokinetic study of interleukin-15. |
| popPK | Nath_2018 | irrelevant | 0 | 0 | The paper is an immunological study on CD47 and NK cells in mice, with no pharmacokinetic data for interleukin-15. |
| popPK | Navarathna_2019 | irrelevant | 0 | 0 | The paper is an immunology study in mice regarding Candida albicans infection and does not report pharmacokinetic parameters for interleukin-15. |
| popPK | Ng_2018 | irrelevant | 0 | 0 | The paper is an immunological study on dendritic cells and T cell responses to influenza, not a pharmacokinetic study of recombinant interleukin-15. |
| popPK | Nguyen_2026 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for dupilumab, not interleukin_15_human_recombinant. |
| popPK | Ni_2012 | irrelevant | 0 | 0 | The study investigates the effect of irbesartan on urinary cytokine excretion (including IL-15) in CKD patients, not the pharmacokinetics of recombinant human IL-15. |
| popPK | Nicolai_2020 | irrelevant | 0 | 0 | The paper is an immunology study on NK cell-mediated tumor rejection and does not report pharmacokinetic parameters for interleukin-15. |
| popPK | Noorsaeed_2025 | irrelevant | 0 | 0 | The paper investigates HIV-1 latency mechanisms and Hsp90 regulation, not the pharmacokinetics of interleukin_15_human_recombinant. |
| popPK | Ochoa_2013 | irrelevant | 0 | 0 | The paper is a review of IL-15 gene therapy mechanisms and does not report quantitative pharmacokinetic parameters for recombinant IL-15. |
| popPK | Oh_2004 | irrelevant | 0 | 0 | The paper is an immunological study on T cell avidity maturation and does not report pharmacokinetic parameters for interleukin-15. |
| popPK | Ojara_2026 | irrelevant | 0 | 0 | The paper is a review of serum biomarkers (CEA, CYFRA 21-1, CRP, IL-6, LDH) in NSCLC and does not report pharmacokinetic parameters for interleukin_15_human_recombinant. |
| popPK | Pan_2015 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for Hu714MuXHu, an anti-IL-15 antibody, not for interleukin_15_human_recombinant itself. |
| popPK | Pang_2026 | irrelevant | 0 | 0 | The paper describes a cancer immunotherapy mechanism involving IL-15-expressing probiotics and does not report pharmacokinetic parameters for recombinant human IL-15. |
| popPK | Park_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for rhIL-7-hyFc (interleukin-7), not interleukin-15. |
| popPK | Parretta_2005 | irrelevant | 0 | 0 | The paper is an immunological study on CD8 T cell memory in mice and does not report pharmacokinetic parameters for interleukin-15. |
| popPK | Parrot_2026 | irrelevant | 0 | 0 | The paper is a review on nanoparticle pharmacokinetics and does not report any data for interleukin_15_human_recombinant. |
| popPK | Patil_2016 | irrelevant | 0 | 0 | The study is an immunological efficacy trial in mice assessing immune cell populations and survival, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, t1/2) for IL-15. |
| popPK | Pratumchai_2026 | irrelevant | 0 | 0 | The paper describes a PD-1-targeted IL-15 immunocytokine (SAR445877) and focuses on immunological mechanisms and efficacy, not the pharmacokinetic parameters of recombinant human IL-15 itself. |
| popPK | Prosty_2024 | irrelevant | 0 | 0 | The paper is a biomarker study on omalizumab in COVID-19 patients, not a pharmacokinetic study of recombinant interleukin-15. |
| popPK | Puttur_2016 | irrelevant | 0 | 0 | The paper is an immunology study on CMV infection in mice and does not report pharmacokinetic parameters for interleukin-15. |
| popPK | Pérez-Domínguez_2025 | irrelevant | 0 | 0 | The paper is a review of oncolytic viruses for colorectal cancer and does not report pharmacokinetic parameters for recombinant interleukin-15. |
| PGx | Quinn_2008 | not_relevant | 0 | 0 | The paper is a review of IL-15's role in body composition and does not report pharmacogenomic effects on the PK/PD of recombinant IL-15. |
| PGx | Raichur_2007 | not_relevant | 0 | 0 | The paper discusses the regulation of IL-15 gene expression by RORgamma in skeletal muscle, not the pharmacokinetics or pharmacodynamics of recombinant IL-15 as a drug. |
| popPK | Rantanen_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for methylprednisolone, not interleukin_15_human_recombinant. |
| popPK | Reeder_2018 | irrelevant | 0 | 0 | The paper is an immunological study in mice investigating the role of IL-15 signaling in cytokine regulation and fungal clearance, not a pharmacokinetic study of recombinant IL-15. |
| popPK | Rettinger_2026 | irrelevant | 0 | 0 | The study evaluates the clinical efficacy and safety of IL15-activated CIK cells as a cellular therapy, not the pharmacokinetic disposition parameters of recombinant interleukin-15 itself. |
| popPK | Reyes_2022 | irrelevant | 0 | 0 | The study is a qualitative imaging study tracking the spatial distribution of fluorescently labeled IL-15 in a mouse tumor model, not a quantitative pharmacokinetic study reporting parameters like clearance or volume. |
| popPK | Rodríguez-Álvarez_2017 | irrelevant | 0 | 0 | The paper describes the production and biological activity (EC50) of recombinant simian IL-15 for vaccine development, not the pharmacokinetic disposition parameters (CL, V, t1/2) of human recombinant IL-15. |
| popPK | Sadiq_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for tozorakimab (an anti-IL-33 antibody), not for interleukin_15_human_recombinant. |
| popPK | Saraiva_2018 | irrelevant | 0 | 0 | The study measures circulating cytokine levels (including IL-15) as biomarkers of inflammation in HCV patients, not the pharmacokinetics of recombinant IL-15 as a drug. |
| popPK | Schildgen_2006 | irrelevant | 0 | 0 | The study investigates cytokine mRNA expression in woodchucks with viral infection, not the pharmacokinetics of recombinant human IL-15. |
| popPK | Seigel_2013 | irrelevant | 0 | 0 | The paper is an immunology study on HCV-specific T cells and does not report pharmacokinetic parameters for interleukin-15. |
| popPK | Shao_2024 | irrelevant | 2 | 0 | The paper focuses on the mechanism of NK cell activation and tumor growth delay, mentioning improved half-life qualitatively but providing no quantitative PK parameters (CL, V, ka) for IL-15. |
| popPK | Shehata_2024 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of NK cell cytotoxicity and does not report quantitative pharmacokinetic parameters (CL, V, t1/2) for the drug. |
| popPK | Shi_2017 | irrelevant | 0 | 0 | The paper describes the expression and purification of recombinant IL-15 in E. coli and reports an in vitro potency assay (EC50), but contains no pharmacokinetic data or disposition parameters. |
| popPK | Shi_2024 | irrelevant | 0 | 0 | The study focuses on the therapeutic efficacy and biodistribution of extracellular vesicles, not the pharmacokinetic parameters (CL, V, etc.) of recombinant interleukin-15. |
| popPK | Simões_2012 | irrelevant | 0 | 0 | The study focuses on immunological responses (NK cell function) in cats infected with FIV, not the pharmacokinetic parameters of interleukin-15. |
| popPK | Steinway_2013 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the antibody Hu-Mikβ1, not interleukin_15_human_recombinant, and no PK parameters for IL-15 are reported. |
| popPK | Storgaard_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for gentamicin, not interleukin_15_human_recombinant. |
| popPK | Sukhram_2026 | irrelevant | 0 | 0 | The paper is a scoping review of ketamine/esketamine in diabetes, not a pharmacokinetic study of interleukin_15_human_recombinant. |
| popPK | Söderberg_1997 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of IL-15's biological activity (DNA synthesis induction) and does not report any pharmacokinetic parameters. |
| popPK | Takahashi_1996 | irrelevant | 0 | 0 | The paper is a mechanistic study on Jak3 expression in kidney tissue and does not report any pharmacokinetic parameters for interleukin-15. |
| popPK | Takechi_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for nemolizumab (an anti-IL-31RA antibody), not for interleukin_15_human_recombinant. |
| popPK | Tang_2018 | irrelevant | 0 | 0 | The paper describes a nanoparticle drug delivery system for T cell therapy and reports therapeutic efficacy (tumor clearance, T cell expansion) rather than quantitative pharmacokinetic parameters (CL, V, t1/2) for interleukin-15. |
| popPK | Tang_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for vixarelimab (an anti-OSMRβ antibody), not interleukin_15_human_recombinant. |
| popPK | Vahedi_2019 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of IL-15's antiviral activity against HCV and does not report any pharmacokinetic parameters. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The paper is a systematic review of population pharmacokinetic models for polymyxin B, not interleukin_15_human_recombinant. |
| popPK | Wang_2026_2 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of firsekibart (an anti-IL-1β antibody), not interleukin_15_human_recombinant. |
| popPK | Watson_2016 | irrelevant | 0 | 0 | The study focuses on the production and delivery of extracellular vesicles, not the pharmacokinetic parameters of interleukin-15 itself. |
| popPK | Wu_2026 | irrelevant | 0 | 0 | The paper describes a novel VNAR-IL-15 fusion protein for cancer immunotherapy and reports efficacy/toxicity data, but does not provide pharmacokinetic disposition parameters (CL, V, t1/2) for the drug. |
| popPK | Xie_2026 | irrelevant | 0 | 0 | The paper is an immunological study on T cell differentiation and does not report pharmacokinetic parameters for interleukin-15. |
| popPK | Xu_2025 | irrelevant | 0 | 0 | The paper is a study on a Helicobacter pylori nanovaccine in mice and does not report pharmacokinetic parameters for interleukin_15_human_recombinant. |
| popPK | Yadav_2024 | irrelevant | 2 | 8 | The study reports PK parameters for a targeted cytokine fusion protein (PD1/IL15 TaCk), not the standalone drug interleukin_15_human_recombinant. |
| popPK | Yadava_2013 | irrelevant | 0 | 0 | The paper is an immunological study on TSLP and influenza in mice, not a pharmacokinetic study of interleukin-15. |
| PGx | Yang_2009 | not_relevant | 0 | 0 | The paper investigates germline variants associated with treatment response in ALL, not the pharmacokinetics or pharmacodynamics of recombinant interleukin-15. |
| popPK | Yang_2025 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for polymyxin B, not interleukin_15_human_recombinant. |
| popPK | Yang_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for voriconazole, not interleukin_15_human_recombinant. |
| popPK | Yu_2025 | irrelevant | 0 | 0 | The paper is a mechanistic immunology study investigating the HBsAg/IL-15/mTOR axis in NK cells and does not report pharmacokinetic parameters for recombinant human IL-15. |
| popPK | Zheng_2003 | irrelevant | 0 | 0 | The paper describes an immunological mechanism for transplantation tolerance using IL-15-related fusion proteins, but does not report quantitative pharmacokinetic parameters (CL, V, etc.) for recombinant human IL-15. |
| popPK | Zhu_2010 | irrelevant | 0 | 0 | The paper is an immunology study on TLR ligands and T cell responses in mice, not a pharmacokinetic study of interleukin-15. |
| popPK | Zuo_2005 | irrelevant | 0 | 0 | The paper is an immunological study on CD8+ T cell memory and viral clearance in mice, not a pharmacokinetic study of recombinant IL-15. |
| popPK | van_2005 | irrelevant | 0 | 0 | The paper is an immunological study on T-cell subsets and does not report pharmacokinetic parameters for interleukin-15. |
| popPK | Špirić_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for amikacin, not interleukin_15_human_recombinant. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Binterleukin_15_human_recombinant%5D&amp;body=Drug%3A%20interleukin_15_human_recombinant%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_interleukin_15_human_recombinant%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
