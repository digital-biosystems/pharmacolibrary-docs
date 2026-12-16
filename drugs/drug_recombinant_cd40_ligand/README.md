<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Recombinant CD40-ligand&quot;}]"></div>

# Recombinant CD40-ligand

- **generic name:** Recombinant CD40-ligand
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15015](https://go.drugbank.com/drugs/DB15015) · **PubChem:** none

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Vonderheide_2001_reference](drugs/drug_recombinant_cd40_ligand/RecombinantCd40Ligand_Vonderheide2001_reference.md) | — | 1-compartment (no model) | 1 | Vonderheide RH et al., Phase I study of recombinant human CD40…, Journal of clinical oncolog… (2001) | [10.1200/JCO.2001.19.13.3280](https://doi.org/10.1200/JCO.2001.19.13.3280) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 0.00).">in vitro</span> | [Divine_2021_T_cell_proliferation](drugs/drug_recombinant_cd40_ligand/pd_Divine_2021_T_cell_proliferation.md) | T cell proliferation ← recombinant_cd40_ligand · direct Emax (saturable) effect | — | Divine R et al., Designed proteins assemble antibodies i…, Science (New York, N.Y.) (2021) | [10.1126/science.abd9994](https://doi.org/10.1126/science.abd9994) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 11:14 | 14:02 | 1/0/0 | 1/0/0 | 0/0/0 | 452,353/18,447 | einfracz / qwen3.8-27b | 13 | 3/10 | 13/0 | 0 |

## Coverage

- **PubMed hits:** 166 matched, 96 returned
- **screened:** 9  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Vonderheide_2001.pdf` | Vonderheide RH et al., Phase I study of recombinant human CD40…, Journal of clinical oncolog… (2001) | popPK | 8 | [10.1200/JCO.2001.19.13.3280](https://doi.org/10.1200/JCO.2001.19.13.3280) | [11432896](https://pubmed.ncbi.nlm.nih.gov/11432896) | The study is a Phase I PK study in humans reporting the half-life of rhuCD40L (24.8 +/- 22.8 hours), but lacks other quantitative disposition parameters like clearance or volume of distribution. |

<sub>queue written 2026-12-12 11:13 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Acharya_2023 | irrelevant | 2 | 0 | The study analyzes dapirolizumab pegol (a CD40L inhibitor), not the drug recombinant_cd40_ligand itself, and no PK values for recombinant_cd40_ligand are provided. |
| popPK | Ahodantin_2026 | irrelevant | 0 | 0 | The study is an immunological analysis of an HBV vaccine in mice and does not report pharmacokinetic parameters for recombinant CD40 ligand. |
| popPK | Albach_2018 | irrelevant | 0 | 0 | The study investigates BI 655064 (an anti-CD40 antibody), not recombinant CD40 ligand as the subject drug. |
| popPK | Barcia_2008 | irrelevant | 0 | 0 | The paper investigates the spatial organization of immune synapses and CD40 ligand recruitment in primate brains, not the pharmacokinetics of recombinant CD40 ligand as a drug. |
| popPK | Bendas_2025 | irrelevant | 0 | 0 | The paper is a review of platelet CD40L biology and immune modulation, not a pharmacokinetic study of recombinant CD40 ligand, and it contains no PK parameters. |
| popPK | Bishop_2015 | irrelevant | 0 | 0 | The paper is a study on chemokine expression and Pneumocystis infection in mice, not a pharmacokinetic study of recombinant CD40 ligand. |
| popPK | Bognàr_2024 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics and clinical outcomes of busulfan in hematopoietic cell transplantation, not recombinant CD40 ligand. |
| popPK | Byun_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the BTK inhibitor poseltinib, not recombinant CD40 ligand. |
| popPK | Campa-Carranza_2026 | irrelevant | 0 | 0 | The study focuses on anti-CD40L (an antibody), not recombinant CD40 ligand, and primarily describes qualitative biodistribution and immunomodulation rather than specific PK parameters for the target drug. |
| popPK | Daley_2008 | irrelevant | 0 | 0 | The study focuses on the immunological efficacy of anti-CD40L antibodies in mice, not the pharmacokinetics of recombinant CD40 ligand itself, and no PK parameters are reported. |
| popPK | Daver_2026 | irrelevant | 3 | 0 | The study includes pharmacokinetics as a secondary objective, but the provided text lacks any quantitative PK parameter values (CL, V, etc.) for SL-172154, which appears to be a fusion protein containing recombinant CD40L rather than the drug itself in isolation. |
| popPK | Davis_2001 | irrelevant | 0 | 0 | The paper studies a monoclonal antibody (IDEC-131) that targets CD40-ligand, rather than recombinant CD40-ligand itself as the subject drug. |
| popPK | Divine_2021 | irrelevant | 0 | 0 | The paper describes the design and structural characterization of antibody nanocages, not the pharmacokinetics of recombinant CD40 ligand. |
| popPK | Durlanik_2016 | irrelevant | 0 | 0 | The study is a mechanistic immunology paper investigating CD40L signaling in T-cell responses to LCMV in mice, not a pharmacokinetic study of a recombinant CD40 ligand drug. |
| popPK | Fadul_2021 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of toralizumab, a monoclonal antibody that binds CD40 ligand, but does not measure the pharmacokinetic parameters of the recombinant CD40 ligand protein itself. |
| popPK | Fatima_2024 | irrelevant | 0 | 0 | The paper is a clinical review of Frexalimab targeting the CD40L pathway and does not report quantitative pharmacokinetic parameters for the drug recombinant_cd40_ligand itself. |
| popPK | Fawzy_2023 | irrelevant | 0 | 0 | The study analyzes soluble CD40L (sCD40L) as a diagnostic biomarker for platelet activation in COPD, not the pharmacokinetics of recombinant CD40 ligand therapy. |
| popPK | Fawzy_2026 | irrelevant | 0 | 0 | The paper studies platelet activation biomarkers (including sCD40L) in a COPD cohort, not the pharmacokinetics of recombinant CD40 ligand. |
| popPK | Franzin_2023 | irrelevant | 0 | 0 | The paper is a review of immune dysfunction in hemodialysis and does not report pharmacokinetic parameters for recombinant CD40 ligand. |
| popPK | Furie_2021 | irrelevant | 0 | 0 | The study evaluates the efficacy and safety of dapirolizumab pegol (an anti-CD40L antibody) in SLE, not the pharmacokinetics of recombinant CD40 ligand. |
| popPK | Goelz_2020 | irrelevant | 0 | 0 | The paper is a clinical study on pediatric immune thrombocytopenia measuring cytokine/chemokine levels and does not report pharmacokinetic parameters for recombinant CD40 ligand. |
| popPK | Goodall_2021 | irrelevant | 0 | 0 | The paper describes a study on multivalent presentation of CD40 ligand on virus-like particles for signaling potency (EC50) and contains no pharmacokinetic data. |
| popPK | Harcourt_2003 | irrelevant | 0 | 0 | The study focuses on CD40L as an immune modulator in a vaccine context, not on the pharmacokinetic disposition of recombinant CD40 ligand. |
| popPK | He_2013 | irrelevant | 0 | 0 | The study is an in-vitro immunological investigation of macrophage responses to Mycobacterium tuberculosis, measuring CD40L expression rather than pharmacokinetic parameters for a recombinant CD40L drug. |
| popPK | Ho_2025 | irrelevant | 0 | 0 | The study is a mechanistic immunology study in mice using plasmid gene therapy, not a pharmacokinetic study reporting quantitative disposition parameters for recombinant CD40 ligand. |
| popPK | Ho_2025_2 | irrelevant | 0 | 0 | The paper describes a mechanistic immunotherapy study using plasmid DNA to express CD40 ligand, not a pharmacokinetic study of recombinant CD40 ligand protein, and no PK parameters are reported. |
| popPK | Huang_2024 | irrelevant | 0 | 0 | The paper describes CD40L as an immunological adjuvant for a DNA vaccine in ducks and reports immune responses, not pharmacokinetic parameters (CL, V, half-life). |
| popPK | Huang_2026 | irrelevant | 0 | 0 | The study evaluates an anti-CD40 antibody (SHR-2106), not recombinant CD40 ligand, and reports PK for the antibody rather than the target ligand. |
| popPK | Imbimbo_2013 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the drug CHF5074, while soluble CD40 ligand is mentioned only as a pharmacodynamic biomarker whose levels were measured, not as the subject drug. |
| popPK | Inoue_2012 | irrelevant | 0 | 0 | The paper is an immunology study on malaria and CD40 ligand expression by T cells, not a pharmacokinetic study of recombinant CD40 ligand. |
| popPK | Khanam_2022 | irrelevant | 0 | 0 | The paper is an immunology study characterizing T-cell subsets in chronic hepatitis B and does not contain any pharmacokinetic data for recombinant CD40 ligand. |
| popPK | Kim_2026 | irrelevant | 0 | 0 | The study focuses on Fc engineering for antibodies and does not report pharmacokinetic parameters for recombinant CD40L as a subject drug. |
| popPK | Kivitz_2023 | irrelevant | 0 | 0 | The study reports clinical efficacy (DAS28-CRP) and safety for dazodalibep, a CD40L antagonist, but provides no pharmacokinetic parameter values. |
| popPK | Lakhani_2025 | irrelevant | 0 | 0 | The study investigates SL-172154 (a bispecific CD47 inhibitor/CD40 agonist Fc-fusion protein), not the specific drug recombinant CD40 ligand. |
| popPK | Lamens_2025 | irrelevant | 0 | 0 | The study investigates the immunological role of CD40L in viral clearance in a mouse model and does not report pharmacokinetic parameters for recombinant CD40 ligand. |
| popPK | Lederman_2026 | irrelevant | 0 | 0 | The study investigates TNX-1500, an anti-CD154 (anti-CD40L) monoclonal antibody, not the recombinant CD40 ligand protein itself. |
| popPK | Lee_2010 | irrelevant | 0 | 0 | The study focuses on the immunological effects of CD40-CD154 blockade in an animal model and does not report any quantitative pharmacokinetic parameters (e.g., clearance, volume) for recombinant CD40 ligand. |
| popPK | Lokhande_2015 | irrelevant | 0 | 0 | The paper is a review of immunological assays for HCV-specific T cells and does not contain pharmacokinetic data for recombinant CD40 ligand as a drug. |
| popPK | Marcelletti_1996 | irrelevant | 0 | 0 | The paper is an in-vitro immunology study investigating B cell proliferation mechanisms and does not report pharmacokinetic parameters for recombinant CD40 ligand. |
| popPK | Mason_2005 | irrelevant | 0 | 0 | The study measures endogenous biomarker levels of CD40 ligand in patients and does not report pharmacokinetic parameters for recombinant CD40 ligand as a drug. |
| popPK | McCune_2013 | irrelevant | 0 | 0 | The paper focuses on busulfan pharmacokinetics, not recombinant_cd40_ligand. |
| popPK | Middleton_2020 | irrelevant | 0 | 0 | The study investigates the pharmacogenomic predictors of response (transcriptional subtypes) for dabrafenib, trametinib, and panitumumab in colorectal cancer, and does not involve the drug recombinant CD40 ligand or report any pharmacokinetic parameters. |
| popPK | Mueller_2010 | irrelevant | 0 | 0 | This is an immunology study using CD40 ligand (CD154) as a T-cell activation marker to assess HCV infection, not a pharmacokinetic study of a recombinant CD40 ligand drug. |
| popPK | Nauta_2005 | irrelevant | 0 | 0 | The paper describes PTX3 expression in human renal cells and mentions CD40L (recombinant_cd40_ligand) only as a stimulant in a mechanistic in vitro study, without reporting any pharmacokinetic parameters for CD40L. |
| popPK | Pascutti_2015 | irrelevant | 0 | 0 | The paper focuses on immunology and viral infection mechanisms in mice, with no pharmacokinetic data for recombinant CD40 ligand. |
| popPK | Perrin_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of tegoprubart (an anti-CD40L antibody), not recombinant CD40 ligand itself. |
| popPK | Pietrella_2004 | irrelevant | 0 | 0 | The study investigates the immunological effects of genetic knockout of CD40L in mice on fungal infection, not the pharmacokinetic parameters (CL, V, t1/2) of a drug administered to the host. |
| popPK | Ramshaw_1997 | irrelevant | 0 | 0 | The paper is a review on cytokine roles in viral immunity using mouse models and engineered viruses, containing no pharmacokinetic data for recombinant CD40 ligand. |
| popPK | Rich_2012 | irrelevant | 0 | 0 | The study measures soluble CD40 ligand as a biomarker for inflammation in response to air pollution, not the pharmacokinetics of recombinant CD40 ligand as a drug. |
| popPK | Ruby_1995 | irrelevant | 0 | 0 | The study focuses on the antiviral activity and viral clearance of recombinant vaccinia viruses in mice, not the pharmacokinetic disposition parameters (CL, V, etc.) of the recombinant CD40 ligand protein itself. |
| popPK | Salemi_2011 | irrelevant | 0 | 0 | The paper focuses on the mechanism of microglial activation and neurodegeneration, not the pharmacokinetic disposition of recombinant CD40L. |
| popPK | Samant_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of KPL-404 (an anti-CD40 antibody), not recombinant CD40 ligand. |
| popPK | Santurio_2025 | irrelevant | 0 | 0 | The paper focuses on mathematical modeling of CAR-T cell therapy and cytokine release syndrome, not the pharmacokinetics of recombinant CD40 ligand as a drug. |
| popPK | Schwabe_2018 | irrelevant | 0 | 0 | The study evaluates BI 655064 (an anti-CD40 antibody), not recombinant CD40 ligand as the subject drug. |
| popPK | Sitati_2007 | irrelevant | 0 | 0 | The paper studies CD40-CD40L interactions in the context of West Nile virus infection and immune cell trafficking, reporting no pharmacokinetic parameters for recombinant CD40 ligand. |
| popPK | Svajger_2014 | irrelevant | 0 | 0 | The study is a mechanistic immunology paper focusing on dendritic cell responses to IFN-γ and CD40L stimulation, containing no pharmacokinetic data for recombinant CD40 ligand. |
| popPK | Swain_2008 | irrelevant | 0 | 0 | The paper is a review of hepatic NKT cells and mentions CD40 ligand only as a surface molecule, providing no pharmacokinetic parameters for recombinant CD40 ligand. |
| popPK | Taglieri_2025 | irrelevant | 0 | 0 | The paper is a review of colorectal organoid culture and modeling, containing no pharmacokinetic data or parameters for recombinant CD40 ligand. |
| popPK | Tocoian_2015 | irrelevant | 0 | 0 | The study investigates an anti-CD40L antibody (CDP7657), not the recombinant CD40 ligand itself. |
| popPK | Todd_2004 | irrelevant | 0 | 0 | The paper describes behavioral effects of an anti-CD40L antibody in mice, not the pharmacokinetic parameters of recombinant CD40 ligand. |
| popPK | Tripp_2000 | irrelevant | 0 | 0 | The study investigates the immunological effects of CD40 ligand on RSV infection in mice and does not report any pharmacokinetic parameters (e.g., clearance, volume, half-life) for the drug. |
| popPK | Vestereng_2001 | irrelevant | 0 | 0 | The study investigates the therapeutic efficacy of recombinant CD40 ligand in a mouse infection model and does not report pharmacokinetic parameters. |
| popPK | Villeneuve_2017 | irrelevant | 0 | 0 | The paper is a mechanistic immunology study investigating the role of CD40 Ligand in granulomatous inflammation in mice, and it contains no pharmacokinetic data (CL, V, t1/2, etc.) for the drug. |
| popPK | Vishwakarma_2014 | irrelevant | 0 | 0 | The paper is a microbiology and immunology study on Salmonella attenuation and vaccine efficacy in mice, reporting no pharmacokinetic parameters for recombinant CD40 ligand. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | The paper describes a cellular therapy (CAR-NK cells) and does not report pharmacokinetic parameters for a small molecule drug or protein called "recombinant_cd40_ligand". |
| popPK | Wenzel_2012 | irrelevant | 0 | 0 | The study measures soluble CD40L release as a marker of platelet function in blood products, not the pharmacokinetic parameters (CL, V, ka) of recombinant CD40L as a drug. |
| popPK | Wheat_2002 | irrelevant | 0 | 0 | The study is an immunological/efficacy trial in mice assessing the effect of CD40L on histoplasmosis, with no pharmacokinetic parameters (CL, V, ka, t1/2) reported. |
| popPK | Wongthida_2020 | irrelevant | 0 | 0 | The paper investigates the immunological mechanism and therapeutic efficacy of an adenoviral vector expressing CD40L, rather than the pharmacokinetics of a recombinant CD40L protein. |
| popPK | Xu_2011 | irrelevant | 0 | 0 | The study is about the pharmacokinetics of sirukumab (an anti-IL-6 antibody), not recombinant CD40 ligand. |
| popPK | Xu_2019 | irrelevant | 0 | 0 | The study investigates the effect of air pollution on inflammatory biomarkers and does not report pharmacokinetic parameters for recombinant CD40 ligand. |
| popPK | Zhan_2000 | irrelevant | 0 | 0 | The study is a mechanistic immunology experiment in mice investigating CD40/CD40L interactions in CTL induction, not a pharmacokinetic study of recombinant CD40 ligand as a drug. |
| popPK | de_2005 | irrelevant | 0 | 0 | The study investigates soluble CD40 ligand (sCD40L) as a biomarker for atherosclerosis and does not report pharmacokinetic parameters for recombinant CD40 ligand. |
| popPK | unknown_2015 | irrelevant | 0 | 0 | no_text gate: only 48 chars of text extracted (&lt; 400) |
| popPK | Świerczek_2024 | irrelevant | 0 | 0 | The paper is a review of pharmacometrics in autoimmune diseases and does not report any pharmacokinetic parameters for recombinant CD40 ligand. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Brecombinant_cd40_ligand%5D&amp;body=Drug%3A%20recombinant_cd40_ligand%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_recombinant_cd40_ligand%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-12 11:13 UTC</sub>
