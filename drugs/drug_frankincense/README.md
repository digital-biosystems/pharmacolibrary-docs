<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Frankincense&quot;}]"></div>

# Frankincense

- **generic name:** Frankincense
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16592](https://go.drugbank.com/drugs/DB16592) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Frankincense">Wikipedia</a></small></p>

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
| 2026-12-13 08:27 | 23:00 | 0/0/0 | 0/0/0 | 0/0/0 | 610,743/16,820 | einfracz / qwen3.8-27b | 26 | 15/10 | 26/0 | 0 |

## Coverage

- **PubMed hits:** 87 matched, 84 returned
- **screened:** 26  ·  **relevant:** 6
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_8 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Pan_2015.pdf` | Pan YN et al., Comparative studies of pharmacokinetics…, Journal of ethnopharmacology (2015) | popPK | 10 | [10.1016/j.jep.2015.06.029](https://doi.org/10.1016/j.jep.2015.06.029) | [26117531](https://pubmed.ncbi.nlm.nih.gov/26117531) | The study reports quantitative PK parameters for frankincense components in rats, but the specific numeric values are not present in the provided text. |
| `Schmiech_2024.pdf` | Schmiech M et al., Single-dose comparative pharmacokinetic…, Phytomedicine : internation… (2024) | popPK | 9 | [10.1016/j.phymed.2024.155863](https://doi.org/10.1016/j.phymed.2024.155863) | [39033725](https://pubmed.ncbi.nlm.nih.gov/39033725) | The paper is a clinical PK/PD study for Boswellia serrata (frankincense) reporting Cmax, AUC, Tmax, and relative bioavailability, though specific clearance or volume parameters are not explicitly listed in the text provided. |
| `Ding_2016.pdf` | Ding Y et al., Enhanced Neuroprotection of Acetyl-11-K…, Molecular neurobiology (2016) | popPK | 8 | [10.1007/s12035-015-9333-9](https://doi.org/10.1007/s12035-015-9333-9) | [26162321](https://pubmed.ncbi.nlm.nih.gov/26162321) | The paper describes a pharmacokinetic study for frankincense constituent AKBA (nanoparticle formulation vs free drug) in animals, mentioning increased AUC and prolonged half-life, but specific numeric values are not provided in the text. |
| `Fan_2023.pdf` | Fan RY et al., Comparative Analysis of Pharmacokinetic…, Current drug metabolism (2023) | popPK | 8 | [10.2174/1389200224666230808090614](https://doi.org/10.2174/1389200224666230808090614) | [37559536](https://pubmed.ncbi.nlm.nih.gov/37559536) | The study reports PK parameters (AUC, t1/2, CL) for frankincense components in rats, but specific numeric values are not present in the extracted text, likely residing in figures or tables not included. |
| `Sharma_2004.pdf` | Sharma S et al., Pharmacokinetic study of 11-Keto beta-B…, Phytomedicine : internation… (2004) | popPK | 8 | [10.1078/0944-7113-00290](https://doi.org/10.1078/0944-7113-00290) | [15070181](https://pubmed.ncbi.nlm.nih.gov/15070181) | The study reports quantitative PK parameters (t1/2, Vd, CL, AUC) for 11-Keto beta-Boswellic acid, a major component/metabolite of Boswellia serrata extract (frankincense), in humans. |
| `Kulkarni_2021.pdf` | Kulkarni PD et al., Pharmacokinetics of solid lipid Boswell…, Drug metabolism and persona… (2021) | popPK | 7 | [10.1515/dmpt-2020-0176](https://doi.org/10.1515/dmpt-2020-0176) | [34412175](https://pubmed.ncbi.nlm.nih.gov/34412175) | The study reports quantitative PK parameters (Cmax, AUC, t1/2) for frankincense constituents (boswellic acids) in humans, but specific disposition parameters like clearance (CL) and volume of distribution (V) are not explicitly listed in the text. |
| `Zhang_2021.pdf` | Zhang Y et al., Development and validation of a sensiti…, Journal of chromatography.… (2021) | popPK | 5 | [10.1016/j.jchromb.2021.122566](https://doi.org/10.1016/j.jchromb.2021.122566) | [33578281](https://pubmed.ncbi.nlm.nih.gov/33578281) | The study is pharmacokinetic in nature (reports half-life/distribution), but no quantitative PK parameter values (CL, V, ka, etc.) are present in the provided evidence. |
| `Henkel_2015.pdf` | Henkel A et al., Boswellic acids target the human immune…, Pharmacological research (2015) | pd | 4 | [10.1016/j.phrs.2015.09.002](https://doi.org/10.1016/j.phrs.2015.09.002) | [26361729](https://www.ncbi.nlm.nih.gov/pubmed/26361729) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-13 08:26 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Alghamdi_2025 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of CYP450 gene expression and molecular docking, reporting no quantitative population pharmacokinetic parameters such as clearance or volume for frankincense. |
| PGx | Alghamdi_2025 | not_relevant | 0 | 1 | The study investigates the effect of frankincense extract on CYP enzyme expression in a cell line, not the effect of human genetic variants on the pharmacokinetics or pharmacodynamics of frankincense. |
| popPK | Ammon_2016 | irrelevant | 2 | 0 | This is a review article discussing the pharmacology and qualitative pharmacokinetics of boswellic acids (components of frankincense) without providing any specific quantitative disposition parameters (e.g., CL, V, Ka, t1/2). |
| popPK | Bairwa_2016 | irrelevant | 0 | 0 | The study focuses on 11-keto-β-boswellic acid (KBA), a boswellic acid, not frankincense (which typically refers to the resin or boswellic acid glycosides), and provides no quantitative PK parameters. |
| popPK | Biswas_2026 | irrelevant | 0 | 0 | The paper is a review discussing the general pharmacokinetic challenges of phytochemicals (specifically mentioning boswellic acids/terpenoids rather than frankincense explicitly as a subject) and lacks any quantitative PK parameter values. |
| popPK | Börner_2021 | irrelevant | 0 | 0 | The paper focuses on in-vitro pharmacological assays and compositional analysis of boswellic acids, not on the determination of quantitative population pharmacokinetic parameters for frankincense. |
| popPK | Choudhary_2023 | irrelevant | 0 | 0 | The study reports pharmacokinetics for BA-25 (an analog), not frankincense or frankincense-specific compounds like frankincense essential oil or boswellic acids as the primary subject drug of interest for this specific screening task. |
| popPK | Chrubasik-Hausmann_2026 | irrelevant | 0 | 0 | This is a narrative review discussing curcumin and Boswellia (frankincense resin) regarding immune mechanisms and clinical evidence, but it does not report quantitative pharmacokinetic parameter values (CL, V, etc.) for the drug frankincense itself. |
| popPK | Cometa_2023 | irrelevant | 0 | 0 | The paper describes the synthesis and characterization of frankincense extract (BSE) loaded into clay composites, focusing on in vitro antimicrobial and anti-inflammatory activity, with no pharmacokinetic data reported. |
| popPK | Ding_2016 | relevant | 8 | 2 | The paper describes a pharmacokinetic study for frankincense constituent AKBA (nanoparticle formulation vs free drug) in animals, mentioning increased AUC and prolonged half-life, but specific numeric values are not provided in the text. |
| popPK | Etinosa_2026 | irrelevant | 0 | 0 | The paper is a review of functional biomaterials for cancer drug delivery and does not report pharmacokinetic parameters for frankincense. |
| popPK | Fan_2023 | relevant | 8 | 2 | The study reports PK parameters (AUC, t1/2, CL) for frankincense components in rats, but specific numeric values are not present in the extracted text, likely residing in figures or tables not included. |
| popPK | Fatima_2025 | irrelevant | 0 | 0 | The paper is a general review of nutraceuticals and chronic disease management that does not focus on frankincense or report any specific pharmacokinetic parameters for it. |
| popPK | Fatima_2026 | irrelevant | 1 | 0 | The paper is a review of boswellic acids (constituents of frankincense) focusing on anticancer effects and SAR, with no original quantitative pharmacokinetic parameter values reported in the provided evidence. |
| popPK | Ginting_2023 | irrelevant | 0 | 0 | The paper is a bibliometric analysis of essential oils and COVID-19 research trends, containing no pharmacokinetic data for frankincense or any specific drug. |
| popPK | Henkel_2015 | irrelevant | 0 | 0 | The study investigates the interaction between boswellic acids (components of frankincense) and the peptide LL-37, reporting IC50/EC50 values for binding/inhibition but providing no pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Huang_2022 | irrelevant | 2 | 0 | The paper is a review of Boswellia carterii (a species of frankincense) but the evidence provided contains no original quantitative pharmacokinetic parameter values (CL, V, etc.). |
| popPK | Kalita_2026 | irrelevant | 0 | 0 | The paper is a review of phytochemicals (including boswellic acids/frankincense) for arthritis, but it does not report original quantitative PK parameter values (CL, V, etc.) for frankincense. |
| popPK | Ketabchi_2026 | irrelevant | 5 | 6 | The study reports pharmacokinetic parameters for 3-acetyl-11-keto-β-boswellic acid (AKBA), a specific boswellic acid metabolite/constituent of Boswellia resin (frankincense), rather than frankincense itself as a bulk drug or defined mixture, and the PK data are for AKBA specifically. |
| popPK | Khaafi_2023 | irrelevant | 0 | 0 | This is a systematic review of neuroprotective mechanisms (neurodegenerative diseases) with no report of quantitative pharmacokinetic parameters (CL, V, half-life, etc.) for frankincense or its constituent boswellic acid. |
| popPK | Kosolapov_2025 | irrelevant | 0 | 0 | The paper is a review of separation methods for analyzing boswellic acids (frankincense constituents) and does not contain original pharmacokinetic data or numeric disposition parameters. |
| popPK | Koyama_2026 | irrelevant | 0 | 0 | The paper is a review of phytochemicals in dementia and does not report quantitative pharmacokinetic parameters for frankincense. |
| popPK | Lupi_2009 | irrelevant | 0 | 0 | The paper reports results of an Ames test for mutagenicity, which is a toxicology study, not a pharmacokinetic study. |
| popPK | Lv_2024 | irrelevant | 0 | 0 | The paper is an epidemiological study on the association between brominated flame retardants and Parkinson's disease, containing no pharmacokinetic data for frankincense. |
| popPK | Lv_2025 | irrelevant | 0 | 0 | The paper is a bibliometric analysis of research trends and does not report original quantitative pharmacokinetic parameters or disposition data for boswellic acid (a component of frankincense). |
| popPK | Pan_2015 | relevant | 10 | 0 | The study reports quantitative PK parameters for frankincense components in rats, but the specific numeric values are not present in the provided text. |
| popPK | Peng_2025 | irrelevant | 0 | 0 | The paper is a review of boswellic acids (components of frankincense) focusing on anti-inflammatory mechanisms and delivery systems, without reporting original quantitative pharmacokinetic parameters (CL, V, ka) for frankincense. |
| popPK | Priya_2026 | irrelevant | 2 | 0 | The study focuses on a specific boswellic acid metabolite (AKBA) and only provides relative comparisons of PK metrics (Cmax, AUC) without reporting absolute quantitative disposition parameters (CL, V, Ka). |
| popPK | Qayum_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of PMBA (2-pyridin-4-yl methylene β-boswellic acid) and 5-FU, not frankincense, which is not the subject drug. |
| popPK | Ragab_2024 | irrelevant | 2 | 0 | The paper is a narrative review discussing the chemistry and biological activity of boswellic acids (frankincense) and mentions pharmacokinetic properties qualitatively, but it does not report original quantitative PK parameters (CL, V, etc.) or provide numeric values for extraction. |
| popPK | Roy_2019 | irrelevant | 0 | 0 | The paper is a narrative review discussing the pharmacological potential and general pharmacokinetic challenges of Boswellic acids, but it does not provide original quantitative disposition parameters (CL, V, ka, etc.) for frankincense. |
| popPK | Sethi_2022 | irrelevant | 1 | 0 | The paper is a narrative review focusing on curcumin and boswellic acids (frankincense) for osteoarthritis, but the provided text contains no specific quantitative PK parameter values (CL, V, t1/2) for frankincense. |
| popPK | Sharma_2010 | irrelevant | 4 | 0 | The study uses an ex-vivo intestine model and reports qualitative improvements in absorption rather than specific in-vivo quantitative pharmacokinetic parameters (CL, V, t1/2) for frankincense (boswellic acid). |
| popPK | Song_2023 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of a multi-herb formula (Xiaojin Pills) rather than frankincense as the sole subject drug. |
| popPK | Sun_2026 | irrelevant | 0 | 0 | This is a review article that summarizes traditional uses and general pharmacology but does not report original quantitative population-pharmacokinetic parameters (CL, V, etc.) for frankincense. |
| popPK | Talath_2026 | irrelevant | 0 | 0 | The paper is a review of natural supplements in breast cancer that mentions frankincense (boswellic acid) only in the context of anticancer mechanisms and nanoformulations, without providing any quantitative pharmacokinetic parameters (CL, V, t1/2) for frankincense. |
| popPK | Ullah_2024 | irrelevant | 0 | 0 | The study focuses on in-silico screening and in-vitro inhibition of SARS-CoV-2 spike protein by boswellic acid derivatives, not the quantitative pharmacokinetic parameters of frankincense. |
| popPK | Ullah_2026 | irrelevant | 0 | 0 | The study is a virtual screening and in vitro biochemical validation of SARS-CoV-2 spike protein inhibitors, not a pharmacokinetic study reporting disposition parameters for frankincense. |
| popPK | Vang_2026 | irrelevant | 0 | 0 | The study is a mechanistic in vitro investigation of antimicrobial effects and host-pathogen interactions, containing no pharmacokinetic parameters. |
| popPK | Wang_2014 | irrelevant | 2 | 0 | The study focuses on boswellic acids (compounds from *Boswellia serrata*) rather than frankincense oil/resin specifically, and no numeric PK parameter values are present in the provided text. |
| popPK | Wang_2021 | irrelevant | 2 | 0 | The study analyzes a multi-herb formula (XiaoJin Capsule) where frankincense-derived components (AKBA/BBA) are not the sole subject drug, and no numeric PK parameters (CL, V, etc.) are provided in the evidence. |
| popPK | Weber_2006 | irrelevant | 0 | 0 | The study focuses on in vitro P-glycoprotein modulation by boswellic acids and does not report quantitative pharmacokinetic disposition parameters (CL, V, etc.) for frankincense or its components. |
| popPK | Xia_2017 | irrelevant | 0 | 0 | The paper is a case report on cancer chemoprevention effects and does not provide quantitative pharmacokinetic parameters for frankincense. |
| popPK | Xie_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of Xihuang Formula components (AKBA and beta-BA from Frankincense/Myrrh), but frankincense itself is not the subject drug, and no specific PK parameters for frankincense alone are reported. |
| popPK | Yang_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for afatinib (AFT), not frankincense (Boswellia carteri is merely an ingredient in the co-administered herbal mixture HAD-B1). |
| popPK | Zhang_2021 | irrelevant | 5 | 0 | The study is pharmacokinetic in nature (reports half-life/distribution), but no quantitative PK parameter values (CL, V, ka, etc.) are present in the provided evidence. |
| popPK | Zhao_2026 | irrelevant | 0 | 0 | The study focuses on the formulation and efficacy of a microneedle patch containing alpha-boswellic acid for treating oral ulcers in rats, reporting no systemic pharmacokinetic parameters (CL, V, ka) for frankincense or its components. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfrankincense%5D&amp;body=Drug%3A%20frankincense%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_frankincense%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
