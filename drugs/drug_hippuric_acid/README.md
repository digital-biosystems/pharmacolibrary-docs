<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Hippuric acid&quot;}]"></div>

# Hippuric acid

- **generic name:** Hippuric acid
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16842](https://go.drugbank.com/drugs/DB16842) · **PubChem:** none
- **molar mass:** 179.1727 g/mol (C9H9NO3) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Hippuric_acid">Wikipedia</a></small></p>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="dog" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (dog), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">dog</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Russell_1989_reference](drugs/drug_hippuric_acid/HippuricAcid_Russell1989_reference.md) | — | general linear (no model) | 0 | Russell FG et al., Renal clearance of substituted hippurat…, The Journal of pharmacology… (1989) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Jankowski_2001_Ca2_ATPase](drugs/drug_hippuric_acid/pd_Jankowski_2001_Ca2_ATPase.md) | Ca2+-ATPase activity ← p-hydroxy-hippuric acid · inhibition effect | — | Jankowski J et al., Characterization of p-hydroxy-hippuric…, Kidney international. Suppl… (2001) | [10.1046/j.1523-1755.2001.59780084.x](https://doi.org/10.1046/j.1523-1755.2001.59780084.x) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-17 08:38 | 20:48 | 0/1/0 | 1/0/0 | 0/0/0 | 901,071/39,871 | einfracz / qwen4.0-35b | 22 | 15/7 | 22/0 | 0 |

## Coverage

- **PubMed hits:** 33581 matched, 121 returned
- **screened:** 22  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Russell_1989.pdf` | Russell FG et al., Renal clearance of substituted hippurat…, The Journal of pharmacology… (1989) | popPK | 6 |  | [2913286](https://pubmed.ncbi.nlm.nih.gov/2913286) | Hippuric acid (benzoylglycine) is the subject drug in dogs with quantitative PK parameters (TM, KT, TM/KT) reported in the abstract, but full compartmental PK parameters (CL, V, half-life) may require the full paper beyond the truncated abstract. |
| `Kubota_1991.pdf` | Kubota K et al., Dose-dependent pharmacokinetics of benz…, European journal of clinica… (1991) | popPK | 5 | [10.1007/BF00314969](https://doi.org/10.1007/BF00314969) | [1804654](https://pubmed.ncbi.nlm.nih.gov/1804654) | Hippuric acid PK is modeled (one-compartment, first-order elimination) as a metabolite of benzoic acid, but only Vmax of the conversion (17.2–28.8 mg/kg/h) is given numerically; hippuric acid CL/V/half-life values are not present in the provided evidence. |
| `van_2009.pdf` | van Velzen EJ et al., Phenotyping tea consumers by nutrikinet…, Journal of proteome research (2009) | popPK | 5 | [10.1021/pr801071p](https://doi.org/10.1021/pr801071p) | [19374449](https://pubmed.ncbi.nlm.nih.gov/19374449) | Hippuric acid is modeled as a nutrikinetic biomarker with a one-compartment model, but no numeric parameter values (CL, V, ka, half-life) are present in the provided evidence. |

<sub>queue written 2026-12-17 08:33 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Al-Hadiya_2014 | irrelevant | 0 | 0 | This paper is about imatinib mesylate, a tyrosine kinase inhibitor, and has nothing to do with hippuric acid; no PK parameters for hippuric acid are present. |
| popPK | Avdeef_2008 | irrelevant | 0 | 0 | This is an in vitro PAMPA/solubility study of sparingly soluble model drugs; hippuric acid is not the subject drug and no pharmacokinetic parameters are reported. |
| popPK | Bisbee_2022 | irrelevant | 0 | 0 | This paper studies crenolanib pharmacokinetics in pediatric brain tumor patients; hippuric acid is not the study drug and no hippuric acid PK parameters are reported. |
| popPK | Cacek_2017 | irrelevant | 0 | 0 | The study reports population PK of oxymetazoline and its metabolite PBBA; hippuric acid is not studied or mentioned at all. |
| popPK | Chang_2017 | irrelevant | 0 | 0 | Hippuric acid is not studied in this paper; the study covers moxifloxacin, cycloserine, PAS, and kanamycin for MDR-TB. |
| popPK | Charbonneau_2021 | irrelevant | 0 | 0 | Hippuric acid is only mentioned as a urinary biomarker of SYNB1618 PAL activity; no PK parameters (CL, V, Q, ka, half-life) are reported for hippuric acid as a study drug. |
| popPK | Clarke_2018 | irrelevant | 0 | 0 | This is a medicinal chemistry paper about RARα agonists; hippuric acid is not the subject drug and no PK parameters for it are reported. |
| popPK | DeVito_2026 | irrelevant | 0 | 0 | This paper models gut microbiome-mediated TMA metabolism for trimethylaminuria treatment using engineered probiotics; hippuric acid is not studied or mentioned as a drug. |
| popPK | Dodin_2021 | irrelevant | 0 | 0 | The paper studies population pharmacokinetics of lamotrigine, not hippuric acid; hippuric acid is not the subject drug. |
| popPK | Ebihara_2019 | irrelevant | 0 | 0 | The study investigates TAK-272 (SCO-272), a renin inhibitor, in rats; hippuric acid is not the subject drug and no PK parameters for it are reported. |
| popPK | Emoto-Yamamoto_2015 | irrelevant | 0 | 0 | This paper is about erlotinib population pharmacokinetics in NSCLC patients; hippuric acid is not the study drug and no hippuric acid PK data are present. |
| popPK | Farhat_2023 | irrelevant | 0 | 0 | The paper studies 2-formylbenzoic acid as a cholinesterase reactivator against diazinon poisoning; hippuric acid is not the subject drug and no PK parameters are reported. |
| popPK | Fernandez-Teruel_2024 | irrelevant | 0 | 0 | This paper studies the population pharmacokinetics of capivasertib, not hippuric acid; hippuric acid is not mentioned as the study drug. |
| popPK | Forrest_1982 | irrelevant | 0 | 0 | This is a review of paracetamol (acetaminophen) pharmacokinetics; hippuric acid is not the subject drug and no PK parameters for it are reported. |
| popPK | Gourni_2011 | irrelevant | 0 | 0 | This paper is about a 68Ga-labeled CXCR4-targeted PET imaging probe; hippuric acid is not studied and no PK parameters for it are reported. |
| popPK | Grassin-Delyle_2013 | irrelevant | 0 | 0 | This paper studies the population pharmacokinetics of tranexamic acid, not hippuric acid; hippuric acid is not the subject drug. |
| popPK | Grassin-Delyle_2019 | irrelevant | 0 | 0 | The paper is about tranexamic acid pharmacokinetics, not hippuric acid; no hippuric acid PK data are present. |
| popPK | Green_1984 | irrelevant | 0 | 0 | Hippuric acid is not the study drug; the paper examines cimetidine, theophylline, and methylprednisolone interactions with no PK parameters for hippuric acid. |
| popPK | Gregus_1993 | irrelevant | 0 | 0 | The study focuses on benzoic acid/benzoylglycine conjugation, not hippuric acid pharmacokinetics; no quantitative PK parameters for hippuric acid are reported. |
| popPK | Gregus_1996 | irrelevant | 0 | 0 | The study concerns benzoic acid and hippuric acid is not the subject drug; no quantitative PK parameters for hippuric acid are reported. |
| popPK | Guedes_2018 | irrelevant | 0 | 0 | The study reports pharmacokinetics of t-TUCB (a soluble epoxide hydrolase inhibitor) in horses, not hippuric acid; hippuric acid is not mentioned at all. |
| popPK | He_2026 | irrelevant | 1 | 0 | Hippuric acid is merely one of many metabolites detected by metabolomics profiling in a T-DM1 xenograft study; no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported for hippuric acid. |
| popPK | Inui_2018 | irrelevant | 0 | 0 | This paper studies daidzein's effects on ciliary beating in nasal epithelial cells; hippuric acid is not studied and no pharmacokinetic parameters are reported. |
| popPK | Jankowski_2001 | irrelevant | 0 | 0 | This is an in-vitro mechanistic study of p-hydroxy-hippuric acid as a Ca2+-ATPase inhibitor in uremia, not a pharmacokinetic study; no disposition parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Jiang_2024 | irrelevant | 0 | 0 | This paper is about a gold-based immunochromatographic sensor for detecting imatinib in human serum; hippuric acid is not studied and no PK parameters are reported. |
| popPK | Kimura_2017 | irrelevant | 0 | 0 | Hippuric acid (p-aminohippuric acid) is only mentioned as a comparator substrate for OATs; the study is about PFOA uptake in Caco-2 cells with no PK parameters for hippuric acid. |
| popPK | Koloskoff_2024 | irrelevant | 0 | 0 | The study is about mycophenolic acid (mycophenolate mofetil) pharmacokinetics in lupus nephritis patients; hippuric acid is not the subject drug and no hippuric acid PK parameters are reported. |
| popPK | Králová_2026 | irrelevant | 0 | 0 | Hippuric acid (para-aminohippuric acid) is only used as a promoiety for designing creatine prodrugs; no PK disposition parameters for hippuric acid itself are reported. |
| popPK | Kubota_1991 | relevant | 5 | 3 | Hippuric acid PK is modeled (one-compartment, first-order elimination) as a metabolite of benzoic acid, but only Vmax of the conversion (17.2–28.8 mg/kg/h) is given numerically; hippuric acid CL/V/half-life values are not present in the provided evidence. |
| popPK | Lallier_2025 | irrelevant | 0 | 0 | This paper is about novel biarylacetamide autophagy inhibitors and their effects on lipid metabolism; hippuric acid is not studied as a drug and no pharmacokinetic parameters are reported. |
| popPK | Lee_2009 | irrelevant | 0 | 0 | The paper studies 2'-benzoyloxycinnamaldehyde and its metabolites (HCA, o-coumaric acid); hippuric acid is not the subject drug and no PK parameters for it are reported. |
| popPK | Lee_2017 | irrelevant | 0 | 0 | The paper studies malaxinic acid and its aglycone, not hippuric acid; no PK parameters for hippuric acid are reported. |
| popPK | Lee_2022 | irrelevant | 0 | 0 | The study focuses on heptanoate (metabolite of triheptanoin), not hippuric acid; no PK parameters for hippuric acid are reported. |
| popPK | Li_2009 | irrelevant | 0 | 0 | The study focuses on amoxicillin and cefaclor pharmacokinetics with cranberry juice; hippuric acid is not the subject drug and no PK parameters for it are reported. |
| popPK | Li_2021 | irrelevant | 0 | 0 | This paper studies tranexamic acid pharmacokinetics, not hippuric acid; hippuric acid is not mentioned at all. |
| popPK | Lin_2014 | irrelevant | 0 | 0 | The paper is about dipfluzine-benzoic acid co-crystals; hippuric acid is not the subject drug and no PK parameters for it are reported. |
| popPK | Lin_2022 | irrelevant | 0 | 0 | This paper studies sodium benzoate pharmacokinetics, not hippuric acid; hippuric acid is not the subject drug and no PK parameters for it are reported. |
| popPK | Longo_2021 | irrelevant | 1 | 0 | Hippuric acid is mentioned only as the conjugation product of sodium benzoate (a comparator nitrogen scavenger); the study is about glycerol phenylbutyrate PK (PBA, PAA, PAGN) and no quantitative PK parameters for hippuric acid are reported. |
| popPK | Maeda_2026 | irrelevant | 0 | 0 | This is an epidemiological/occupational health study examining associations between climatic factors and urinary hippuric acid concentrations as a biomarker of toluene exposure; no pharmacokinetic parameters (CL, V, Q, ka, half-life, compartmental model) are reported. |
| popPK | Marsot_2017 | irrelevant | 0 | 0 | The study focuses on rifampicin population pharmacokinetics, not hippuric acid; hippuric acid is not the subject drug. |
| popPK | McGuire_2010 | irrelevant | 0 | 0 | The paper studies glycerol phenylbutyrate/phenylbutyric acid pharmacology and safety; hippuric acid is not the subject drug and no quantitative PK parameters for it are reported. |
| popPK | McPhillips_2007 | irrelevant | 0 | 0 | This paper is about TNF-alpha and macrophage clearance of apoptotic cells; hippuric acid is not studied and no pharmacokinetic parameters are reported. |
| popPK | Methaneethorn_2017 | irrelevant | 0 | 0 | The paper is about population pharmacokinetics of valproic acid, not hippuric acid; hippuric acid is not studied here. |
| popPK | Minamijima_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetics of tranexamic acid in horses, not hippuric acid; hippuric acid is not the subject drug. |
| popPK | Miskolczi_1984 | irrelevant | 0 | 0 | The paper studies vinpocetine and its metabolite apovincaminic acid; hippuric acid is not the subject drug and no PK parameters for it are reported. |
| popPK | Miyauchi_2022 | irrelevant | 0 | 0 | The paper studies e-cigarette aerosol absorption across buccal epithelium models; hippuric acid is not the subject drug and no PK parameters are reported. |
| popPK | Mohammadpour_2011 | irrelevant | 0 | 0 | This paper studies valproic acid pharmacokinetics, not hippuric acid; hippuric acid is not mentioned at all. |
| popPK | Mould_2005 | irrelevant | 0 | 0 | This paper studies population pharmacokinetics of enfuvirtide, not hippuric acid; hippuric acid is not mentioned at all. |
| popPK | Nanbo_1982 | irrelevant | 0 | 0 | The extracted evidence contains only GROBID software metadata with no actual paper content, no pharmacokinetic parameters, and no readable text about hippuric acid. |
| popPK | Newell_1986 | irrelevant | 0 | 0 | The study concerns CB3717 (N10-propargyl-5,8-dideazafolic acid), not hippuric acid; no PK parameters for hippuric acid are reported. |
| popPK | Nise_1992 | irrelevant | 2 | 1 | Hippuric acid is measured only as a biomarker of toluene exposure, not as the dosed drug; no PK parameters (CL, V, etc.) for hippuric acid as a drug are reported. |
| popPK | Partridge_2017 | irrelevant | 0 | 0 | This paper is about mPGES-1 inhibitors ([(cyclopentyl)ethyl]benzoic acid derivatives), not about hippuric acid pharmacokinetics; hippuric acid is not the subject drug and no PK parameters for it are reported. |
| popPK | Payen_2005 | irrelevant | 0 | 0 | The study is about mycophenolic acid (MPA) pharmacokinetics, not hippuric acid; hippuric acid is not the subject drug. |
| popPK | Plakas_1990 | irrelevant | 1 | 0 | The paper studies benzoic acid pharmacokinetics in channel catfish; hippuric acid is only mentioned as the mammalian metabolite of benzoic acid, not studied as a drug itself. |
| popPK | Richter_2009 | irrelevant | 0 | 0 | The paper is about Bacillus anthracis capsule anchoring and a CapD inhibitor (capsidin); hippuric acid is not studied and no pharmacokinetic parameters are reported. |
| popPK | Robeyns_2024 | irrelevant | 0 | 0 | This is an untargeted metabolomics study of torin1 effects on mouse embryonic fibroblast cells; hippuric acid appears only as an internal standard, with no pharmacokinetic parameters reported. |
| popPK | Rong_2019 | irrelevant | 0 | 0 | This paper studies mycophenolic acid pharmacokinetics, not hippuric acid; hippuric acid is not the subject drug. |
| popPK | Rouaz_2021 | irrelevant | 0 | 0 | This is a theoretical review of excipients in paediatric formulations; hippuric acid is not studied and no pharmacokinetic parameters are reported. |
| popPK | Routledge_1994 | irrelevant | 0 | 0 | This is a narrative review of pharmacokinetics in children with no quantitative PK parameters for hippuric acid. |
| popPK | Saruwatari_2010 | irrelevant | 0 | 0 | This is a review on genetic polymorphisms of drug-metabolizing enzymes in antiepileptic drug therapy; hippuric acid is not the subject drug and no quantitative PK parameters are reported. |
| popPK | Sass_1995 | irrelevant | 0 | 0 | The study concerns a synthetic retinoid (CD394), not hippuric acid; no PK parameters for hippuric acid are reported. |
| popPK | Scott_1994 | irrelevant | 0 | 0 | This paper is about sumatriptan pharmacokinetics, not hippuric acid; no hippuric acid PK data are present. |
| popPK | Sekijima_2003 | irrelevant | 0 | 0 | This paper is about transthyretin (TTR) amyloidosis variants and has nothing to do with hippuric acid pharmacokinetics. |
| popPK | Staatz_2005 | irrelevant | 0 | 0 | The paper studies population pharmacokinetics of mycophenolic acid (MPA), not hippuric acid; hippuric acid is not the subject drug. |
| popPK | Stricker_2015 | irrelevant | 0 | 0 | This paper studies the pharmacokinetics of ε-aminocaproic acid (EACA), not hippuric acid; hippuric acid is not the subject drug. |
| popPK | Takayama_1992 | irrelevant | 3 | 2 | Benzoic acid is the dosed drug; hippuric acid is only a metabolite of benzoic acid, and no quantitative PK parameter values (CL, V, Q, ka) are reported in the evidence. |
| popPK | Tirona_1998 | irrelevant | 2 | 0 | Hippuric acid is only one of two probe substrates used to compare liver perfusion models; no quantitative PK parameters (CL, V, Q, ka) for hippuric acid are reported in the evidence. |
| popPK | Turk_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetics of tolfenamic acid in goats, not hippuric acid; hippuric acid is not the subject drug. |
| popPK | Ulu_2012 | irrelevant | 0 | 0 | The paper studies soluble epoxide hydrolase inhibitors (TPPU, TPAU) in cynomolgus monkeys; hippuric acid is not the subject drug and no PK parameters for it are reported. |
| popPK | Veličković-Radovanović_2015 | irrelevant | 0 | 0 | The study is about mycophenolic acid (MPA) pharmacokinetics in renal transplant recipients; hippuric acid is not the subject drug and no PK parameters for it are reported. |
| popPK | Vishwakarma_2024 | irrelevant | 0 | 0 | This paper is about synthesis and antitubercular activity of ursolic acid derivatives; hippuric acid is not studied and no pharmacokinetic parameters are reported. |
| popPK | Wang_2014 | irrelevant | 0 | 0 | The study is about triflusal and its metabolite HTB (2-(hydroxyl)-4-(trifluoromethyl)-benzoic acid), not hippuric acid; no PK parameters for hippuric acid are reported. |
| popPK | Wang_2015 | irrelevant | 0 | 0 | The study focuses on mycophenolic acid (MPA) pharmacokinetics in lung transplant recipients, not hippuric acid; no hippuric acid PK data are present. |
| popPK | Wei_2022 | irrelevant | 0 | 0 | This paper studies mycophenolate mofetil/mycophenolic acid pharmacokinetics, not hippuric acid; hippuric acid is not the subject drug. |
| popPK | Wolkowski-Tyl_1982 | irrelevant | 0 | 0 | The paper studies terephthalic acid (TPA), not hippuric acid; hippuric acid is not the subject drug and no PK parameters for it are reported. |
| popPK | Xie_2014 | irrelevant | 1 | 0 | Hippuric acid is merely a urinary byproduct measured during benfotiamine metabolism; no quantitative PK parameters (CL, V, Q, ka) for hippuric acid are reported. |
| popPK | Xu_2018 | irrelevant | 0 | 0 | This paper studies valproic acid pharmacokinetics, not hippuric acid; hippuric acid is not the subject drug. |
| popPK | Yu_2017 | irrelevant | 0 | 0 | The study is about mycophenolic acid (from mycophenolate mofetil), not hippuric acid; hippuric acid is not the subject drug. |
| popPK | Zang_2022 | irrelevant | 0 | 0 | The paper is about valproic acid population pharmacokinetics, not hippuric acid; hippuric acid is not the study drug or its metabolite here. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | This is a metabolomics/transcriptomics meta-analysis of AKI-to-CKD transition in mouse kidney; hippuric acid is not studied and no pharmacokinetic parameters are reported. |
| popPK | Zhu_2021 | irrelevant | 0 | 0 | Hippuric acid is only used as a comparator uremic toxin in an in vitro HepaRG cell toxicity study; no pharmacokinetic parameters are reported for it. |
| popPK | Zou_2026 | irrelevant | 1 | 1 | Hippuric acid is measured only as an endogenous uremic toxin biomarker to assess dialysis removal efficiency; no pharmacokinetic disposition parameters (CL, V, Q, ka, half-life, compartmental model) for hippuric acid as a drug are reported. |
| popPK | de_2004 | irrelevant | 0 | 0 | This is a review of MDMA pharmacology and metabolism; hippuric acid is not the subject drug and no quantitative PK parameters are reported. |
| popPK | de_2016 | irrelevant | 0 | 0 | The study is about amoxicillin pharmacokinetics, not hippuric acid; hippuric acid is not the subject drug. |
| popPK | van_2009 | relevant | 5 | 1 | Hippuric acid is modeled as a nutrikinetic biomarker with a one-compartment model, but no numeric parameter values (CL, V, ka, half-life) are present in the provided evidence. |
| popPK | van_2022 | irrelevant | 0 | 0 | The study is about para-aminosalicylic acid (PAS) pharmacokinetics in children with RR-TB; hippuric acid is not the subject drug and no PK parameters for it are reported. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bhippuric_acid%5D&amp;body=Drug%3A%20hippuric_acid%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_hippuric_acid%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-17 08:33 UTC</sub>
