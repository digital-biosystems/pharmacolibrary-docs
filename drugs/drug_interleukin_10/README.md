<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Interleukin-10&quot;}]"></div>

# Interleukin-10

- **generic name:** Interleukin-10
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12880](https://go.drugbank.com/drugs/DB12880) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Interleukin-10">Wikipedia</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| prednisolone | metabolite | 360.45 | C21H28O5 | PubChem | [5755](https://pubchem.ncbi.nlm.nih.gov/compound/5755) | Chakraborty_1999 |
| prednisone | metabolite | 358.434 | C21H26O5 | PubChem | [5865](https://pubchem.ncbi.nlm.nih.gov/compound/5865) | Chakraborty_1999 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q19 — no SI value to build from</sub> | [Chakraborty_1999_reference](drugs/drug_interleukin_10/Interleukin10_Chakraborty1999_reference.md) | — | parent + metabolite (no model) | 4 | Chakraborty A et al., Pharmacokinetic and adrenal interaction…, Journal of clinical pharmac… (1999) | [10.1177/00912709922008137](https://doi.org/10.1177/00912709922008137) |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only volume extracted — the engineer needs clearance/e…</sub> | [Hernández-Gago_2026_reference](drugs/drug_interleukin_10/Interleukin10_HernndezGago2026_reference.md) | — | 1-compartment (no model) | 1 | Hernández-Gago Y et al., Dosing Strategies for High-Alert Medica…, Pharmaceuticals (Basel, Swi… (2026) | [10.3390/ph19050766](https://doi.org/10.3390/ph19050766) |
| <span class="pk-rf" hidden data-species="human + animal" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 1.00).">human + animal</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Yang_2022_reference](drugs/drug_interleukin_10/Interleukin10_Yang2022_reference.md) | — | 1-compartment (no model) | 0 | Yang Z et al., Application of Pharmacokinetic/Pharmaco…, Frontiers in pharmacology (2022) | [10.3389/fphar.2022.829063](https://doi.org/10.3389/fphar.2022.829063) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 1.00).">human + animal</span> | [Yang_2022_cIL_18](drugs/drug_interleukin_10/pd_Yang_2022_cIL_18.md) | cynomolgus monkey IL-18 ← hFc-hIL-10 · indirect response — drug stimulates the production of cynomolgus monkey IL-18 | — | Yang Z et al., Application of Pharmacokinetic/Pharmaco…, Frontiers in pharmacology (2022) | [10.3389/fphar.2022.829063](https://doi.org/10.3389/fphar.2022.829063) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 1.00).">human + animal</span> | [Yang_2022_hematocrit](drugs/drug_interleukin_10/pd_Yang_2022_hematocrit.md) | Hematocrit ← hFc-hIL-10 · indirect response — drug inhibits the production of Hematocrit | — | Yang Z et al., Application of Pharmacokinetic/Pharmaco…, Frontiers in pharmacology (2022) | [10.3389/fphar.2022.829063](https://doi.org/10.3389/fphar.2022.829063) |
| <span class="pk-badge pk-badge--blue">Simulated</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 1.00).">human + animal</span> | [Yang_2022_mIL_18](drugs/drug_interleukin_10/pd_Yang_2022_mIL_18.md) | mouse IL-18 ← mFc-mIL-10 · indirect response — drug stimulates the production of mouse IL-18 | — | Yang Z et al., Application of Pharmacokinetic/Pharmaco…, Frontiers in pharmacology (2022) | [10.3389/fphar.2022.829063](https://doi.org/10.3389/fphar.2022.829063) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 1.00).">human + animal</span> | [Yang_2022_platelet](drugs/drug_interleukin_10/pd_Yang_2022_platelet.md) | Platelet count ← hFc-hIL-10 · indirect response — drug inhibits the production of Platelet count | — | Yang Z et al., Application of Pharmacokinetic/Pharmaco…, Frontiers in pharmacology (2022) | [10.3389/fphar.2022.829063](https://doi.org/10.3389/fphar.2022.829063) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span> | [Rakhit_1999_IFN_gamma](drugs/drug_interleukin_10/pd_Rakhit_1999_IFN_gamma.md) | interferon-gamma biomarker turnover ← interleukin_12 | — | Rakhit A et al., Down-regulation of the pharmacokinetic-…, Clinical pharmacology and t… (1999) | [10.1016/S0009-9236(99)90083-8](https://doi.org/10.1016/S0009-9236(99)90083-8) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span> | [Rakhit_1999_IL_10](drugs/drug_interleukin_10/pd_Rakhit_1999_IL_10.md) | interleukin-10 biomarker turnover ← interleukin_12 | — | Rakhit A et al., Down-regulation of the pharmacokinetic-…, Clinical pharmacology and t… (1999) | [10.1016/S0009-9236(99)90083-8](https://doi.org/10.1016/S0009-9236(99)90083-8) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Saville_1994_HIV_production](drugs/drug_interleukin_10/pd_Saville_1994_HIV_production.md) | HIV production ← rhIL-10 · inhibition effect | — | Saville MW et al., Interleukin-10 suppresses human immunod…, Blood (1994) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-14 14:41 | 4:37 | 2/1/0 | 7/0/0 | 0/0/0 | 51,488/21,758 | einfracz / qwen3.8-27b | 58 | 42/16 | 58/0 | 0 |

## Coverage

- **PubMed hits:** 3305 matched, 241 returned
- **screened:** 59  ·  **relevant:** 4
- **records:** 3  ·  extracted 0  ·  needs review 2  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Yang_2022_2.pdf` | Yang Z et al., Target-Mediated Drug Disposition Affect…, Drug metabolism and disposi… (2022) | popPK | 10 | [10.1124/dmd.121.000799](https://doi.org/10.1124/dmd.121.000799) | [35545256](https://pubmed.ncbi.nlm.nih.gov/35545256) | The study reports population PK/TMDD models for IL-10 Fc fusions in mice with qualitative clearance comparisons (200-fold slower) and AUC ratios, but specific numeric parameter values (CL, V, Q) are not present in the provided text. |
| `Chakraborty_1999.pdf` | Chakraborty A et al., Pharmacokinetic and adrenal interaction…, Journal of clinical pharmac… (1999) | popPK | 9 | [10.1177/00912709922008137](https://doi.org/10.1177/00912709922008137) | [10354967](https://pubmed.ncbi.nlm.nih.gov/10354967) | The study reports quantitative pharmacokinetic parameters (Cmax, tmax, AUC) for IL-10 in humans, though specific clearance or volume values are not explicitly listed in the provided abstract text. |
| `Rachmawati_2004.pdf` | Rachmawati H et al., Pharmacokinetic and biodistribution pro…, Pharmaceutical research (2004) | popPK | 9 | [10.1023/b:pham.0000048199.94510.b0](https://doi.org/10.1023/b:pham.0000048199.94510.b0) | [15587930](https://pubmed.ncbi.nlm.nih.gov/15587930) | The study reports a two-compartment PK model for IL-10 in rats, but the specific numeric parameter values (CL, Vss, etc.) are not present in the provided text, only qualitative descriptions. |

<sub>queue written 2026-12-14 14:38 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ahn_2020 | irrelevant | 0 | 0 | The paper is a meta-analysis on the efficacy of probiotics in a mouse IBD model, where IL-10 is used as a biomarker of inflammation, not as a drug subject to pharmacokinetic analysis. |
| popPK | Alabdulkarim_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for amikacin, not interleukin_10. |
| popPK | Ali_2026 | irrelevant | 0 | 0 | The study focuses on the antimalarial effects of curcumin and mentions IL-10 only as a cytokine measured in an immune response assay, not as a subject drug for pharmacokinetic analysis. |
| popPK | Almeida_2024 | irrelevant | 0 | 0 | The study evaluates the antimicrobial and immunomodulatory effects of a lectin, with interleukin-10 serving only as a biomarker for immune response, not as a pharmacokinetic subject. |
| popPK | Alonso-Castro_2015 | irrelevant | 0 | 0 | The study evaluates the anti-inflammatory effects of kramecyne on cytokine levels (including IL-10) rather than the pharmacokinetic parameters of interleukin_10 itself. |
| popPK | Alonso-Castro_2021 | irrelevant | 0 | 0 | The study evaluates the pharmacological effects of a plant extract on pain and inflammation and measures IL-10 production as a biological mediator, rather than characterizing the pharmacokinetics of interleukin-10 itself. |
| popPK | Alonso-Castro_2021_2 | irrelevant | 0 | 0 | The study focuses on the pharmacological effects of a plant extract on IL-10 production, not the pharmacokinetics of interleukin_10 itself. |
| popPK | Alves-Soares_2022 | irrelevant | 0 | 0 | The paper is an anti-inflammatory study in mice measuring cytokine concentrations (including IL-10) as a response to essential oil treatment, not a pharmacokinetic study of IL-10. |
| popPK | Amirkhanzadeh_2023 | irrelevant | 0 | 0 | The study investigates the association between inflammatory markers (including IL-10) and neuropsychological symptoms in cancer patients, not the pharmacokinetic disposition of interleukin-10. |
| popPK | Amorim_2013 | irrelevant | 0 | 0 | The study focuses on the anti-leishmanial activity of a Morita-Baylis-Hillman adduct and its effect on IL-10 production in vitro, not on the pharmacokinetic parameters of interleukin_10 itself. |
| popPK | Apryani_2020 | irrelevant | 0 | 0 | The study investigates the mechanism of cinobufagin's antinociceptive effects via IL-10 expression in rats, not the pharmacokinetics of interleukin-10. |
| popPK | Arana-Argáez_2021 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics (inflammation/IL-10 production) of an herbal extract, not the pharmacokinetics of interleukin-10. |
| popPK | Atkins_2026 | irrelevant | 0 | 0 | The study measures IL-10 as a biomarker for inflammation in a clinical cohort, not as a subject drug for pharmacokinetic parameter estimation. |
| popPK | Avisar_2023 | irrelevant | 0 | 0 | The study measures serum IL-10 concentrations as a biomarker of inflammation in cancer patients, not pharmacokinetic disposition parameters (CL, V, etc.) for IL-10 as a dosed drug. |
| popPK | Ayertey_2021 | irrelevant | 0 | 0 | The study is an in-vitro and in-vivo investigation of the anti-inflammatory mechanisms of a plant extract (Morinda lucida), where IL-10 is only measured as a cytokine biomarker, not as a drug undergoing pharmacokinetic analysis. |
| popPK | Bagge_2026 | irrelevant | 0 | 0 | The study is an in-vitro secretome analysis of stem cells where IL-10 is a measured cytokine product, not a pharmacokinetic study of IL-10 as a drug. |
| popPK | Ballester_2026 | irrelevant | 0 | 0 | The study measures interleukin-10 as a biomarker of inflammation in a clinical trial, not as a drug subject to pharmacokinetic analysis. |
| popPK | Barbeta_2025 | irrelevant | 0 | 0 | The study analyzes the association between driving pressure and biomarker levels (including IL-10) in ARDS patients, but does not report pharmacokinetic parameters (CL, V, etc.) for interleukin-10 as a dosed drug. |
| popPK | Bardol_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of clonidine and midazolam in children, and interleukin_10 is not the subject drug nor mentioned as a relevant compound for PK modeling. |
| popPK | Bertran-Cobo_2026 | irrelevant | 0 | 0 | The paper is a neurodevelopmental study measuring immune markers (including IL-10) as biomarkers, not a pharmacokinetic study of interleukin_10 as a drug. |
| popPK | Blackman_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for methotrexate, not interleukin_10. |
| popPK | Blanco_2026 | irrelevant | 0 | 0 | The study measures IL-10 as a biomarker of immune response to HIV therapy, not as a pharmacokinetic subject drug. |
| popPK | Bortoletto_2025 | irrelevant | 0 | 0 | The study investigates the clinical effects of palmitoylethanolamide (PEA) on psychosis symptoms and uses IL-10 only as a biomarker/covariate, not as the subject drug for pharmacokinetic analysis. |
| popPK | Braley_2018 | irrelevant | 0 | 0 | The study is a clinical trial of dimethyl fumarate for sleep apnea where IL-10 is measured as a cytokine biomarker, not a pharmacokinetic study of IL-10. |
| popPK | Bravo_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for odronextamab, not interleukin-10, which is only mentioned as a covariate. |
| popPK | Caffé_2023 | irrelevant | 0 | 0 | The paper analyzes concentrations of IL-10 in human milk to test evolutionary hypotheses about parental investment, not pharmacokinetic disposition parameters (CL, V, ka) following drug administration. |
| popPK | Calzetta_2026 | irrelevant | 0 | 0 | The study investigates the pharmacological effects of ensifentrine on airway tissue, and Interleukin-10 is merely one of several cytokines measured as a biomarker of inflammation, not a drug for which PK parameters were modeled. |
| popPK | Cappi_2026 | irrelevant | 0 | 0 | The study measures serum cytokine levels (including IL-10) as biomarkers in a psychiatric clinical trial, not pharmacokinetic disposition parameters. |
| popPK | Carmona_2026 | irrelevant | 0 | 0 | The study investigates the biological composition and mediator organization of platelet-rich gel in dogs, not the pharmacokinetic disposition parameters of interleukin-10 as a subject drug. |
| popPK | Cavaillon_2006 | irrelevant | 0 | 0 | The paper is a review of the pathophysiology of sepsis and SIRS, discussing the role of IL-10 as an anti-inflammatory mediator, but it does not report any quantitative pharmacokinetic parameters (e.g., clearance, volume, half-life) for interleukin-10. |
| popPK | Chakraborty_1999_2 | irrelevant | 2 | 0 | The study reports no numeric PK parameter values (CL, V, ka) for interleukin-10, stating only that no PK alterations were found. |
| popPK | Chakraborty_2005 | irrelevant | 2 | 1 | This is a pharmacodynamic study focused on cytokine inhibition and steroid kinetics, not a population-pharmacokinetic study providing quantitative disposition parameters (CL, V, etc.) for IL-10. |
| popPK | Chan_2015 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic assay of mushroom extracts on IL-10 expression, not a pharmacokinetic study of Interleukin-10 as a drug subject. |
| popPK | Chan_2026 | irrelevant | 0 | 0 | The study measures IL-10 as a biomarker/predictor of fatigue, not as a subject drug for pharmacokinetic analysis. |
| popPK | Chandrakanth_2026 | irrelevant | 0 | 0 | The paper describes the synthesis and immunological activity of TLR2 agonists, where IL-10 is only mentioned as a cytokine secreted in response to stimulation, not as a drug subject to pharmacokinetic analysis. |
| popPK | Chen_2025 | irrelevant | 0 | 0 | The study measures plasma concentrations of interleukin-10 as an immune marker in calves, not pharmacokinetic parameters (CL, V, etc.) for the drug. |
| popPK | Chen_2026 | irrelevant | 0 | 0 | The study analyzes metabolomic signatures associated with inflammatory protein levels (including IL-10) in chronic kidney disease, rather than reporting pharmacokinetic parameters for IL-10 as a dosed drug. |
| popPK | Cheng_2026 | irrelevant | 0 | 0 | The study is a clinical trial on dietary education and sleep, where interleukin-10 is measured as a biomarker of inflammation, not as a drug subject to pharmacokinetic analysis. |
| popPK | Cheung_2015 | irrelevant | 0 | 0 | The study measures plasma cytokine concentrations as biomarkers for cognitive impairment, not pharmacokinetic disposition parameters (CL, V, etc.) for interleukin-10. |
| popPK | Chidambaran_2024 | irrelevant | 0 | 0 | The study is a biomarker analysis of cytokine concentrations in relation to pain outcomes, not a pharmacokinetic study of interleukin-10. |
| popPK | Chidambaran_2024_2 | irrelevant | 0 | 0 | The study is an observational analysis of cytokine concentrations as pain biomarkers, not a pharmacokinetic study modeling the disposition parameters (CL, V, etc.) of IL-10. |
| popPK | Cho_2026 | irrelevant | 0 | 0 | The study measures IL-10 as an inflammatory biomarker in response to PAH exposure, not as a pharmacokinetic subject drug. |
| popPK | Chu_2026 | irrelevant | 0 | 0 | The study measures IL-10 as a biomarker of immune response to hyperbaric oxygen therapy, not as a subject drug for pharmacokinetic parameter estimation. |
| popPK | Croker_2014 | irrelevant | 0 | 0 | The paper studies complement receptor signaling mechanisms in macrophages and mentions IL-10 release as a biological outcome, but it is not a pharmacokinetic study and reports no disposition parameters (CL, V, etc.) for IL-10. |
| popPK | Davis_1997 | irrelevant | 0 | 0 | The study investigates the enzymatic inhibition of IL-10 release by 4-hydroxynonenal in vitro, not the pharmacokinetic disposition parameters of interleukin-10. |
| popPK | DeMauro_2012 | irrelevant | 0 | 0 | The study measures IL-10 as a biomarker for predicting cholestasis, not as the subject of a pharmacokinetic analysis; no PK parameters (CL, V, etc.) are reported. |
| popPK | Dean_1998 | irrelevant | 0 | 0 | This is an immunology study measuring cytokine mRNA expression in cats during FIV infection, not a pharmacokinetic study of Interleukin-10 as a dosed drug. |
| popPK | Deng_2021 | irrelevant | 0 | 0 | The study investigates the mechanism of thalidomide's analgesic effect via IL-10 signaling in rats, containing no pharmacokinetic parameters (CL, V, etc.) for interleukin-10. |
| popPK | Dos_2026 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of a compound's effect on cytokine production (including IL-10) in infected cells, not a pharmacokinetic study of interleukin_10. |
| popPK | Euclydes_2024 | irrelevant | 0 | 0 | The study investigates the association between maternal immune biomarkers (including IL-10) and neurodevelopmental outcomes, not the pharmacokinetics of interleukin_10. |
| popPK | Fan_2026 | irrelevant | 0 | 0 | The study focuses on the microbiome and immune regulation (including IL-10 as a cytokine marker) in asthma, not the pharmacokinetics of interleukin_10 as a drug. |
| popPK | Farias_2025 | irrelevant | 0 | 0 | The paper studies a trypsin inhibitor's effects on IL-10 release in vitro and does not report pharmacokinetic parameters for IL-10. |
| popPK | Fauchet_2026 | irrelevant | 0 | 0 | The paper describes the population pharmacokinetics of nemolizumab, not interleukin_10. |
| popPK | Foote_2023 | irrelevant | 0 | 0 | The study focuses on methylprednisolone pharmacokinetics and uses IL-10 only as a pharmacodynamic biomarker/comparator, not as the subject drug for PK parameter estimation. |
| popPK | Friedrich_2014 | irrelevant | 0 | 0 | The paper focuses on the pharmacodynamic activity of AMG 330, and while IL-10 is mentioned as a cytokine released, no pharmacokinetic parameters (clearance, volume, etc.) for interleukin_10 are reported. |
| popPK | Gallego-Hernández_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for the drug linezolid, not interleukin_10. |
| popPK | Gao_2021 | irrelevant | 0 | 0 | The study investigates associations between IL-10 levels and plasma metabolites in welders, not the pharmacokinetic disposition parameters (CL, V, etc.) of IL-10 as a drug. |
| popPK | Garcia-Vello_2020 | irrelevant | 0 | 0 | The paper is an immunological study of Lactobacillus plantarum glycans and does not contain any pharmacokinetic data for interleukin-10. |
| popPK | García_2021 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics and cardiac effects of BMS-986235, using IL-10 only as a biomarker of proresolution, rather than reporting pharmacokinetic parameters for IL-10. |
| popPK | Geng_2022 | irrelevant | 0 | 0 | The paper evaluates the antiviral activity of compound M355 and mentions IL-10 as a cytokine upregulated by the treatment, but it does not report any pharmacokinetic parameters for IL-10. |
| popPK | González-Correa_2008 | irrelevant | 0 | 0 | The study investigates the effects of propofol on nitric oxide pathways and cytokine levels (including IL-10) in humans, but does not report pharmacokinetic parameters (CL, V, etc.) for interleukin-10. |
| popPK | Guiotto_2008 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of Echinacea purpurea alkamides, not interleukin_10 (which is only measured as a cytokine response). |
| popPK | Gumbi_2008 | irrelevant | 0 | 0 | The paper investigates immune responses and cytokine levels (including IL-10) in the context of HIV infection but does not report pharmacokinetic parameters (e.g., clearance, half-life) for IL-10 as a drug. |
| popPK | He_2002 | irrelevant | 0 | 0 | The study is an in vitro/ex vivo mechanistic investigation of cytokine synthesis and IL-10 acts as a pharmacological agent, not as the subject of pharmacokinetic analysis. |
| popPK | Helfer_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of lansoprazole, not interleukin-10. |
| popPK | Henault_2005 | irrelevant | 0 | 0 | The study is an in-vitro immunology paper examining TLR9 signaling and cytokine secretion, containing no pharmacokinetic parameters for interleukin-10. |
| popPK | Hernández-Gago_2026 | irrelevant | 0 | 0 | The paper is a systematic review regarding pharmacokinetics in pediatric obesity and does not mention or provide data for interleukin_10. |
| popPK | Hernández-Valle_2014 | irrelevant | 0 | 0 | The paper measures cytokine concentrations (IL-10) in tissue homogenates as a pharmacodynamic endpoint for anti-inflammatory activity, not pharmacokinetic parameters (CL, V, etc.) for IL-10 as a drug. |
| popPK | Hirunsomboon_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for vancomycin, not interleukin-10. |
| popPK | Holliday_2016 | irrelevant | 0 | 0 | The study measures serum cytokine levels (including IL-10) as biomarkers of inflammation in a clinical trial, not pharmacokinetic parameters (CL, V, etc.) for IL-10 as a dosed drug. |
| popPK | Huang_2026 | irrelevant | 0 | 0 | The paper is a clinical trial protocol for acupuncture that measures cytokine levels (including IL-10) as secondary endpoints, but does not report pharmacokinetic parameters (CL, V, etc.) for interleukin_10. |
| popPK | Huo_2021 | irrelevant | 0 | 0 | The study focuses on the antiviral activity of benzimidazole derivatives against RSV, and interleukin-10 is only mentioned as a cytokine whose expression was measured in mouse tissues, not as a subject drug with pharmacokinetic parameters. |
| popPK | Jamois_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for tocilizumab (an IL-6 receptor antagonist), not for interleukin_10. |
| popPK | Jeong_2020 | irrelevant | 0 | 0 | The paper investigates a 5-ASA codrug and mentions IL-10 only as an anti-inflammatory cytokine whose levels are elevated, not as a subject drug for pharmacokinetic analysis. |
| popPK | Jin_2024 | irrelevant | 0 | 0 | The paper studies the effects of air pollution and exercise on cardiorespiratory health and inflammatory markers (including IL-10 levels), but does not report pharmacokinetic parameters (CL, V, etc.) for Interleukin-10 as a drug. |
| popPK | Johnson_2004 | irrelevant | 0 | 0 | The study investigates the effect of Neuromedin U on cytokine release (including IL-10) in an in vitro cell model, not the pharmacokinetics of IL-10. |
| popPK | Kabelitz_2022 | irrelevant | 0 | 0 | The study investigates in vitro cytokine production by monocytes and contains no pharmacokinetic parameters for interleukin_10. |
| popPK | Kallem_2024 | irrelevant | 0 | 0 | The study measures serum cytokine biomarkers (including IL-10) in ESKD patients to assess inflammation and symptom associations, but does not report pharmacokinetic parameters such as clearance or volume of distribution for administered IL-10. |
| popPK | Kang_2026 | irrelevant | 0 | 0 | The paper is a narrative review of radiation biology and redox-immune coupling, and while IL-10 is mentioned as a cytokine marker in biomarker panels, there are no pharmacokinetic or disposition parameters reported. |
| popPK | Kelly_2020 | irrelevant | 0 | 0 | The paper investigates inflammatory phenotypes and arterial stiffness in HIV patients; IL-10 is measured as a biomarker, not as a pharmacokinetic subject. |
| popPK | Khaliji_2025 | irrelevant | 0 | 0 | The study is an inflammatory model in horses measuring cytokine levels (including IL-10) as a biomarker, not a pharmacokinetic study of interleukin-10 as a drug. |
| popPK | Khatua_2021 | irrelevant | 0 | 0 | The paper focuses on the ethno-medicinal and pharmacological characterization of a mushroom species, where interleukin-10 is mentioned only as a cytokine affected by the extract, not as a subject of pharmacokinetic analysis. |
| popPK | Khatua_2021_2 | irrelevant | 0 | 0 | The paper studies mushroom polysaccharides and mentions IL-10 only as a cytokine marker in an in-vitro immune response assay, not as the subject drug for PK parameter estimation. |
| popPK | Kim_2026 | irrelevant | 0 | 0 | The paper focuses on competitive TMDD models for anakinra/IL-1 and rhIL-7-hyFc/IL-7, not interleukin_10. |
| popPK | Klabunde_2026 | irrelevant | 0 | 0 | The study focuses on ketone metabolism and sepsis survival, mentioning IL-10 only as a cytokine marker in a pediatric cohort, not as a subject drug for pharmacokinetic analysis. |
| popPK | Koelman_2020 | irrelevant | 0 | 0 | The study measures IL-10 as an inflammatory biomarker in response to dietary intervention, not as a pharmacokinetic subject for disposition modeling. |
| popPK | Kohka_2000 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of cytokine production (including IL-10) by histamine, not a pharmacokinetic study of IL-10. |
| popPK | Kokkoris_2026 | irrelevant | 0 | 0 | The study investigates BTLA and HVEM as prognostic biomarkers in critical illness, with IL-10 mentioned only as a correlated inflammatory marker, not as the subject of pharmacokinetic analysis. |
| popPK | Kroken_2026 | irrelevant | 0 | 0 | The study measures serum cytokine levels (including IL-10) as a biomarker of immunomodulatory response to antipsychotics, not the pharmacokinetics (disposition, clearance, volume) of interleukin-10 as a drug. |
| popPK | Lagunas-Herrera_2019 | irrelevant | 0 | 0 | The study measures cytokine levels (including IL-10) in kidney tissue as a biomarker of inflammation in a hypertension model, rather than performing pharmacokinetic analysis (clearance, volume, half-life) of Interleukin-10 as a drug. |
| popPK | Larsen_2021 | irrelevant | 0 | 0 | The study measures serum IL-10 concentrations as a biomarker to correlate with psychomotor speed in schizophrenia patients, not as a pharmacokinetic parameter (clearance, volume, etc.). |
| popPK | Leite_2022 | irrelevant | 0 | 0 | The study measures cytokine levels (including IL-10) in gingival crevicular fluid as biomarkers of inflammation, not as a pharmacokinetic study of the drug interleukin-10. |
| popPK | Li_2006 | irrelevant | 0 | 0 | The paper investigates the receptor mechanism (EP2) for oxidized phospholipids and mentions interleukin-10 only as a cytokine response measured in in-vitro assays, not as a subject drug for pharmacokinetic analysis. |
| popPK | Li_2007 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of tacrolimus; IL-10 is mentioned only as a genetic polymorphism (covariate) with no pharmacokinetic parameters reported for IL-10 itself. |
| popPK | Li_2019 | irrelevant | 0 | 0 | The study focuses on the toxicokinetics of aconitine, and interleukin-10 is only mentioned as an inflammatory cytokine measured in an in-vitro cell assay, not as a subject drug for PK modeling. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper is a systematic review of the pharmacokinetics of anakinra (interleukin-1 receptor antagonist), not interleukin-10. |
| popPK | Liliana_2023 | irrelevant | 0 | 0 | The study focuses on the anti-inflammatory and neuroprotective effects of plant extracts, with interleukin-10 (IL-10) mentioned only as a cytokine that was increased, not as the subject drug for pharmacokinetic analysis. |
| popPK | Lin_2026 | irrelevant | 0 | 0 | The paper is a clinical study on biological aging and stress in cancer patients, using interleukin-10 only as a biomarker, and does not report pharmacokinetic parameters for interleukin-10 as a drug. |
| popPK | Linderman_2015 | irrelevant | 0 | 0 | The paper is a computational systems biology study of the immune response to tuberculosis, not a pharmacokinetic study reporting quantitative disposition parameters for interleukin-10. |
| popPK | Liu_2023 | irrelevant | 0 | 0 | The study focuses on the anti-parasitic efficacy of coumarin derivatives in goldfish and only measures gene expression of IL-10, not the pharmacokinetics of the drug interleukin_10. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The paper is a meta-analysis of exercise interventions in postmenopausal women and does not report pharmacokinetic parameters for interleukin_10. |
| popPK | Ma_2017 | irrelevant | 0 | 0 | The study measures IL-10 levels as a biomarker of inflammation, not its pharmacokinetic disposition parameters (CL, V, etc.). |
| popPK | Maddirevula_2026 | irrelevant | 0 | 0 | The study measures IL-10 as an inflammatory biomarker in response to magnesium therapy, not as a pharmacokinetic subject drug. |
| popPK | Mallard_2019 | irrelevant | 0 | 0 | The study investigates the immunomodulatory effects of a mushroom formulation on cytokine expression (including IL-10) in human macrophages in vitro, not the pharmacokinetics of the drug interleukin_10. |
| popPK | Mansour_2026 | irrelevant | 0 | 0 | The study measures interleukin_10 as a biomarker of inflammation during ex vivo heart perfusion and does not report any pharmacokinetic parameters (clearance, volume, half-life, etc.) for the drug. |
| popPK | Mao_2019 | irrelevant | 0 | 0 | The study investigates the mechanistic role of IL-10 in a pain pathway using immunostaining and gene expression analysis, rather than reporting pharmacokinetic parameters (CL, V, t1/2) for IL-10. |
| popPK | Marcelletti_1996 | irrelevant | 0 | 0 | This is an in-vitro mechanistic study investigating the biological effects of IL-10 on B cell proliferation, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Marino_2010 | irrelevant | 0 | 0 | The paper is a mechanistic mathematical model of the immune response to tuberculosis, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, half-life) for interleukin-10. |
| popPK | Memarzia_2023 | irrelevant | 0 | 0 | The study measures IL-10 as a cytokine biomarker in a toxicology study, not as a pharmacokinetic subject drug. |
| popPK | Meng_2025 | irrelevant | 0 | 0 | The study investigates the effect of a prebiotic on gut microbiota and inflammatory markers (including interleukin-10 concentration) in patients with colorectal adenoma, but it does not report pharmacokinetic disposition parameters (CL, V, half-life) for interleukin-10 as a dosed drug. |
| popPK | Meng_2026 | irrelevant | 0 | 0 | The paper is a pharmacokinetic study of gecacitinib, not interleukin_10. |
| popPK | Miranda_2025 | irrelevant | 0 | 0 | The study is an in-vitro evaluation of a plant extract's antimicrobial and anti-inflammatory effects, mentioning IL-10 only as a cytokine marker of inflammation, not as a drug with pharmacokinetic parameters. |
| popPK | Mormède_2003 | irrelevant | 0 | 0 | The study focuses on conditioned behavioral responses and qualitative cytokine levels, reporting no quantitative pharmacokinetic parameters for interleukin-10. |
| popPK | Muthukrishnan_2025 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for clazakizumab (an anti-IL-6 monoclonal antibody), not for interleukin-10. |
| popPK | Nandi_2015 | irrelevant | 0 | 0 | The paper is a mechanistic immunology study on TLR2 signaling and cytokine release in murine cells, containing no pharmacokinetic parameters for interleukin-10. |
| popPK | Neacșa_2025 | irrelevant | 0 | 0 | The study analyzes cytokine detection rates and correlations in glaucoma patients, not the pharmacokinetic parameters of interleukin_10 as a drug. |
| popPK | Nieman_2012 | irrelevant | 2 | 0 | The study uses interleukin-10 only as a measured inflammatory marker in a mechanistic disease model of endotoxin-induced acute lung injury in swine, without reporting pharmacokinetic disposition parameters (CL, V, ka) for exogenous IL-10. |
| popPK | Noleto_2020 | irrelevant | 0 | 0 | The study investigates the in vitro antileishmanial activity of methyl gallate, and interleukin-10 is only mentioned as a cytokine measured to assess host-cell mechanisms, not as a subject drug for pharmacokinetic analysis. |
| popPK | Nosik_2023 | irrelevant | 0 | 0 | The study assesses the antiviral activity of DNA-Na and DNA-Na-Fe in vitro; Interleukin-10 is only mentioned as a cytokine secreted in response to treatment, not as the subject drug for PK analysis. |
| popPK | Nunes_2021 | irrelevant | 0 | 0 | The paper investigates the antileishmanial activity of curzerene and mentions IL-10 only as a cytokine measured in an immunomodulatory context, not as a subject drug for pharmacokinetic analysis. |
| popPK | Néris_2013 | irrelevant | 0 | 0 | The paper is an in-vitro study on the anti-leishmanial effects of Licarin A, where interleukin-10 is mentioned only as a cytokine whose production was reduced, not as a subject drug for PK modeling. |
| popPK | OHora_2024 | irrelevant | 0 | 0 | The study measures steady-state plasma levels of IL-10 as an inflammatory biomarker in a genetic cohort and does not report any pharmacokinetic parameters (clearance, volume, half-life, etc.) for IL-10 as a drug. |
| popPK | Ojara_2026 | irrelevant | 0 | 0 | The paper is a review on serum biomarkers (CEA, CYFRA 21-1, CRP, IL-6, LDH) for NSCLC prognosis and does not report pharmacokinetic parameters for interleukin_10. |
| popPK | Parrot_2026 | irrelevant | 0 | 0 | The paper is a review on nanoparticle pharmacokinetics and does not report specific quantitative PK parameters for the drug interleukin_10. |
| popPK | Poupouzas_2025 | irrelevant | 0 | 0 | The study measures IL-10 concentrations as a biomarker for inflammation to correlate with glucocorticoid receptor gene expression, but does not report any pharmacokinetic parameters (clearance, volume, half-life) for IL-10. |
| popPK | Promsut_2026 | irrelevant | 0 | 0 | The study measures IL-10 mRNA expression (gene transcription) in response to surgical stress, not the pharmacokinetic disposition (clearance, volume, half-life) of exogenous interleukin-10. |
| popPK | Pérez-López_2025 | irrelevant | 0 | 0 | This study reports steady-state cytokine concentrations as biomarkers in canine DMD, not pharmacokinetic parameters (clearance, volume, half-life) for interleukin-10 administration. |
| popPK | Qian_2026 | irrelevant | 0 | 0 | The study measures cytokine concentrations (IL-10) as biomarkers of immune response in HIV/TB patients, not pharmacokinetic parameters (CL, Vd, etc.) for interleukin-10 administered as a drug. |
| popPK | Quizzini_2026 | irrelevant | 0 | 0 | The paper is a clinical trial protocol for exercise intervention in depression, where IL-10 is measured only as a secondary biomarker, not as a pharmacokinetic subject drug. |
| popPK | Rachmawati_2004 | relevant | 9 | 2 | The study reports a two-compartment PK model for IL-10 in rats, but the specific numeric parameter values (CL, Vss, etc.) are not present in the provided text, only qualitative descriptions. |
| popPK | Rakhit_1999 | irrelevant | 1 | 0 | The study focuses on the pharmacokinetics of interleukin-12, while interleukin-10 is only mentioned as a measured response biomarker (secondary cytokine) without specific PK parameters. |
| popPK | Rantanen_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for methylprednisolone, not interleukin_10 (which is only mentioned as a biomarker modulated by the drug). |
| popPK | Ratke_2025 | irrelevant | 0 | 0 | The study measures cytokine concentrations in response to antipsychotic treatment and does not report pharmacokinetic parameters (e.g., clearance, volume) for interleukin-10. |
| popPK | Ren_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Huang Lian Jie Du Decoction (a Chinese medicine formula) and its components, with interleukin-10 measured only as a pharmacodynamic biomarker, not as the subject drug for PK parameter extraction. |
| popPK | Ribeiro_2025 | irrelevant | 0 | 0 | The paper is a study of antileishmanial drug candidates and mentions IL-10 only as a cytokine whose concentration decreased, not as the subject of pharmacokinetic analysis. |
| popPK | Rivera_2002 | irrelevant | 0 | 0 | The study reports pharmacodynamic effects (EC50 for Gardos channel activation) of IL-10 on erythrocytes, not pharmacokinetic disposition parameters (CL, Vd, etc.). |
| popPK | Rodrigues_2021 | irrelevant | 0 | 0 | The paper investigates the antileishmanial activity of cordiaquinone E and mentions IL-10 only as a cytokine marker affected by the treatment, not as the subject drug for pharmacokinetic analysis. |
| popPK | Rodrigues_2025 | irrelevant | 0 | 0 | The study investigates the antileishmanial activity of compound SB-83 and mentions IL-10 only as a cytokine whose levels were reduced, not as a subject drug for pharmacokinetic analysis. |
| popPK | Rosa_2022 | irrelevant | 0 | 0 | The study is a behavioral and mechanistic investigation of cocaine-induced conditioned place preference in mice that measures cytokine concentrations (including IL-10) in brain tissue, rather than reporting quantitative pharmacokinetic parameters (CL, V, ka, etc.) for interleukin-10 as a subject drug. |
| popPK | Salinas-Sánchez_2017 | irrelevant | 0 | 0 | The study evaluates anti-inflammatory activity of plant extracts and reports cytokine (IL-10) concentrations in tissue, but it does not perform pharmacokinetic analysis or report disposition parameters (CL, V, t1/2) for interleukin_10. |
| popPK | Salmon_2001 | irrelevant | 0 | 0 | The paper is a mechanistic immunology study investigating the role of p38 MAPK in cytokine production, not a pharmacokinetic study of interleukin-10. |
| popPK | Sam_2011 | irrelevant | 0 | 0 | The study investigates the pharmacogenetics of sirolimus, using IL-10 polymorphisms as a covariate rather than measuring the pharmacokinetics of interleukin-10 itself. |
| popPK | Sam_2012 | irrelevant | 0 | 0 | The study investigates the association between IL-10 genetic polymorphisms and sirolimus-induced dyslipidemia, not the pharmacokinetics of interleukin-10 as a drug. |
| popPK | Santana_2022 | irrelevant | 0 | 0 | The study analyzes inflammatory marker concentrations (including IL-10) in a clinical trial but does not report pharmacokinetic parameters such as clearance, volume of distribution, or half-life for IL-10 as a drug. |
| popPK | Sauer_2025 | irrelevant | 0 | 0 | The paper investigates therapeutic plasma exchange in septic shock and measures cytokine levels (including IL-10) as biomarkers, but does not report pharmacokinetic parameters for interleukin-10. |
| popPK | Scheetz_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of vancomycin, not interleukin-10. |
| popPK | Schippers_2005 | irrelevant | 0 | 0 | The study examines IL-10 production capacity and polymorphisms in response to endotoxin (immunopharmacology) rather than describing the pharmacokinetic disposition parameters (CL, V, etc.) of administered IL-10 as a drug. |
| popPK | Schulz_2024 | irrelevant | 0 | 0 | This is a clinical biomarker study analyzing cytokine levels (including IL-10) in synovial fluid, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Seldon_1998 | irrelevant | 0 | 0 | The paper investigates the mechanism of action of cAMP-elevating drugs on cytokine generation in human monocytes, not the pharmacokinetics (disposition parameters) of Interleukin-10. |
| popPK | Shi_2024 | irrelevant | 0 | 0 | The study focuses on fucoidans as an antiviral agent, and IL-10 is only mentioned as a cytokine measured in an inflammation assay, not as the subject of pharmacokinetic analysis. |
| popPK | Siew_2026 | irrelevant | 0 | 0 | The paper investigates the association between breast milk IL-10 concentrations and infant growth, not the pharmacokinetic disposition parameters (clearance, volume, half-life) of interleukin-10 as a drug. |
| popPK | Smart_2019 | irrelevant | 0 | 0 | The paper is a clinical trial comparing fluid therapies in sepsis, measuring interleukin-10 only as an inflammatory biomarker, not as a subject drug for pharmacokinetic analysis. |
| popPK | Solomon_2017 | irrelevant | 0 | 0 | The paper is a statistical methodology study using interleukin-10 as a biomarker for mortality risk, not a pharmacokinetic study of the drug's disposition parameters. |
| popPK | Sousa_2023 | irrelevant | 0 | 0 | The study evaluates the in vitro antileishmanial and cytotoxic effects of the monoterpene β-ocimene, not the pharmacokinetics of interleukin-10. |
| popPK | Storgaard_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for gentamicin, not interleukin-10. |
| popPK | Suarez-Roca_2024 | irrelevant | 0 | 0 | The study investigates baroreflex sensitivity and postoperative pain, using IL-10 only as a measured biomarker, and does not report pharmacokinetic parameters for interleukin_10. |
| popPK | Sun_2026 | irrelevant | 0 | 0 | The study investigates thrombocytopenia and mortality in cardiac arrest patients, using IL-10 only as a measured inflammatory biomarker, not as a subject drug for pharmacokinetic analysis. |
| popPK | Takechi_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for nemolizumab (an anti-IL-31 receptor A antibody), not for interleukin_10. |
| popPK | Tang_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for vixarelimab, not for interleukin_10. |
| popPK | Thakre_2026 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for glecaprevir and pibrentasvir, not interleukin_10. |
| popPK | Thiex_2009 | irrelevant | 0 | 0 | The study is an in-vitro tissue culture experiment measuring cytokine release (IL-10) in response to LPS, not a pharmacokinetic study of interleukin_10 as a drug. |
| popPK | Tornatore_2001 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of ganciclovir, and interleukin-10 is only measured as a cytokine biomarker, not as the subject drug for PK modeling. |
| popPK | Trudeau_2025 | irrelevant | 0 | 0 | The study investigates cytokines as biomarkers for cognitive impairment and does not report pharmacokinetic parameters for interleukin-10. |
| popPK | Ughetto_2026 | irrelevant | 0 | 0 | The study measures interleukin-10 as an inflammatory biomarker in a heart transplantation model, not as the subject of a pharmacokinetic study. |
| popPK | Uhl_2004 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of SD-208 in glioma models, with interleukin-10 mentioned only as a cytokine whose release is modulated, not as a subject drug with PK parameters. |
| popPK | Ujas_2024 | irrelevant | 0 | 0 | The study profiles immune responses and cytokine levels (including IL-10) in aSAH patients but does not report pharmacokinetic parameters (CL, V, etc.) for interleukin-10 as a dosed drug. |
| popPK | Visser_2026 | irrelevant | 0 | 0 | The study measures interleukin-10 levels as a biomarker of inflammation in traumatic brain injury patients, not its pharmacokinetic disposition parameters. |
| popPK | Wang_2018 | irrelevant | 0 | 0 | The study investigates the antibacterial activity of plectasin derivatives (MP1102/NZ2114) and mentions interleukin-10 only as a cytokine regulated by the treatment, not as a subject drug for pharmacokinetic analysis. |
| popPK | Wang_2021 | irrelevant | 0 | 0 | The paper is a pharmacodynamic study of antiviral compounds where IL-10 is only mentioned as an inflammatory marker measured in vivo, not as the subject drug for pharmacokinetic modeling. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for polymyxin B, not interleukin_10. |
| popPK | Wang_2026_2 | irrelevant | 0 | 0 | The study reports population pharmacokinetics for firsekibart (an anti-IL-1β antibody), not interleukin_10. |
| popPK | Wang_2026_3 | irrelevant | 0 | 0 | The study is an immunological case-control study measuring IL-10 levels as a marker, not a pharmacokinetic study of IL-10 as a drug. |
| popPK | Welf_2026 | irrelevant | 0 | 0 | The study models the pharmacokinetics of odronextamab and the pharmacodynamics of IL-6 release, but does not measure or report PK parameters for interleukin-10 (IL-10), which is only mentioned as a mechanism of desensitization. |
| popPK | Werry_2011 | irrelevant | 0 | 0 | The study investigates the in-vitro modulation of cytokine release (mechanistic/cellular biology) rather than pharmacokinetic parameters like clearance or volume of distribution. |
| popPK | Witteveen_2017 | irrelevant | 0 | 0 | The study measures interleukin-10 as a diagnostic biomarker for systemic inflammation in ICU patients, not as a pharmacokinetic subject drug for which disposition parameters are reported. |
| popPK | Wu_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for bosutinib, not interleukin_10. |
| popPK | Xu_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of double-negative T cells (DNTs), and while IL-10 is measured as a cytokine, no quantitative PK parameters (CL, V, etc.) for IL-10 itself are reported. |
| popPK | Xu_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for sarilumab (an IL-6 receptor inhibitor), not interleukin-10. |
| popPK | Yang_2022_2 | relevant | 10 | 3 | The study reports population PK/TMDD models for IL-10 Fc fusions in mice with qualitative clearance comparisons (200-fold slower) and AUC ratios, but specific numeric parameter values (CL, V, Q) are not present in the provided text. |
| popPK | Yang_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of voriconazole, not interleukin-10. |
| popPK | Yeom_2026 | irrelevant | 0 | 0 | The study is a clinical trial on mindfulness therapy for spinal cord injury that measures IL-10 as a biomarker, not a pharmacokinetic study of interleukin_10 as a drug. |
| popPK | Yu_2025 | irrelevant | 0 | 0 | The paper is a study protocol for electroacupuncture where IL-10 is measured as a serum biomarker for efficacy, not for pharmacokinetic parameters. |
| popPK | Zaga-Clavellina_2014 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of IL-10 secretion profiles in tissue culture, not a pharmacokinetic study of IL-10 as a drug. |
| popPK | Zemse_2008 | irrelevant | 0 | 0 | The study is a mechanistic in vitro investigation of endothelial function using aortic rings, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Zemse_2010 | irrelevant | 0 | 0 | The study is a mechanistic functional assay measuring endothelial relaxation and protein expression, not a pharmacokinetic study reporting quantitative disposition parameters for interleukin-10. |
| popPK | Zhao_2017 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of alkaloids from Alstonia scholaris, not interleukin-10 (which is only measured as a biological marker in broncho-alveolar lavage fluid). |
| popPK | da_2023 | irrelevant | 0 | 0 | The study evaluates the anti-inflammatory effects of a plant extract and mentions increased IL-10 levels as a biomarker, but does not report pharmacokinetic parameters for interleukin-10. |
| popPK | da_2026 | irrelevant | 0 | 0 | The study measures IL-10 as an inflammatory biomarker in a nutritional trial, not as a pharmacokinetic subject drug. |
| popPK | de_2014 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of the radiotracer 18F-FDG in sheep, with interleukin_10 (IL-10) mentioned only as a cytokine whose expression correlates with FDC uptake, not as the subject drug being dosed. |
| popPK | de_2021 | irrelevant | 0 | 0 | The study is a clinical biomarker analysis of COVID-19 outcomes, not a pharmacokinetic study of interleukin-10, and it does not report PK parameters like clearance or volume. |
| popPK | de_2026 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of octyl gallate's trypanocidal activity and immunomodulation, not a pharmacokinetic study of interleukin-10. |
| popPK | van_2015 | irrelevant | 0 | 0 | The study investigates adiponectin and macrophage polarization in mice, and IL-10 is only mentioned as a cytokine response marker, not as the subject of a pharmacokinetic analysis. |
| popPK | Çetin_2026 | irrelevant | 0 | 0 | The study evaluates synthetic nitrogen-sulfur heterocycles, not the pharmacokinetics of interleukin-10, which is only mentioned as a gene whose expression was increased. |
| popPK | Špirić_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for amikacin, not interleukin-10, which is only measured as a biological marker. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Binterleukin_10%5D&amp;body=Drug%3A%20interleukin_10%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_interleukin_10%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-13 16:43 UTC</sub>
