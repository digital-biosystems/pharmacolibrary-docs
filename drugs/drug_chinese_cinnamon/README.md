<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Chinese cinnamon&quot;}]"></div>

# Chinese cinnamon

- **generic name:** Chinese cinnamon
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16593](https://go.drugbank.com/drugs/DB16593) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Cinnamomum_cassia">Wikipedia</a></small></p>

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
| 2026-12-13 09:31 | 12:46 | 0/0/0 | 0/0/0 | 0/0/0 | 212,259/11,887 | einfracz / qwen3.8-27b | 8 | 0/8 | 8/0 | 0 |

## Coverage

- **PubMed hits:** 28 matched, 75 returned
- **screened:** 4  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_6 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Huang_2023.pdf` | Huang Y et al., Characterization and Pharmacokinetic Pr…, Molecular nutrition & food… (2023) | popPK | 9 | [10.1002/mnfr.202200785](https://doi.org/10.1002/mnfr.202200785) | [37310415](https://pubmed.ncbi.nlm.nih.gov/37310415) | The study reports PK of cinnamon (including chinese_cinnamon/cinnamon) phytochemicals in humans, but specific numeric disposition parameters (CL, V, etc.) are not present in the provided evidence text. |
| `Li_2008.pdf` | Li WL et al., [Comparision study pharmacokinetics of…, Zhongguo Zhong yao za zhi =… (2008) | popPK | 5 |  | [18720875](https://pubmed.ncbi.nlm.nih.gov/18720875) | The study reports that cinnamon acid (a component, not the whole drug "chinese cinnamon") in rabbits fits a two-compartment model, but the actual numeric parameter values (CL, V, etc.) are not provided in the evidence. |
| `Li_2021.pdf` | Li J et al., An LC-MS/MS method for simultaneous qua…, Journal of separation scien… (2021) | popPK | 5 | [10.1002/jssc.202100132](https://doi.org/10.1002/jssc.202100132) | [34185967](https://pubmed.ncbi.nlm.nih.gov/34185967) | The paper studies a multi-herb formula where cinnamon is a component, but no specific quantitative pharmacokinetic parameters for cinnamon are reported in the evidence. |
| `Goswami_2014.pdf` | Goswami SK et al., Effect of Cinnamomum cassia methanol ex…, The journal of sexual medic… (2014) | pd | 4 | [10.1111/jsm.12535](https://doi.org/10.1111/jsm.12535) | [24758372](https://www.ncbi.nlm.nih.gov/pubmed/24758372) | metadata signals extractable PD data (IC50) |
| `Koyu_2024.pdf` | Koyu H et al., Cinnamon extracts, trans-cinnamaldehyde…, Food & function (2024) | pd | 4 | [10.1039/d4fo02764g](https://doi.org/10.1039/d4fo02764g) | [39145543](https://www.ncbi.nlm.nih.gov/pubmed/39145543) | metadata signals extractable PD data (IC50) |
| `da_2024.pdf` | da Silva ASR et al., Antileishmanial and Antifungal Activiti…, Chemistry & biodiversity (2024) | pd | 4 | [10.1002/cbdv.202401076](https://doi.org/10.1002/cbdv.202401076) | [38899851](https://www.ncbi.nlm.nih.gov/pubmed/38899851) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-13 09:31 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abu_2018 | irrelevant | 0 | 0 | The paper is a systematic review of anti-gout potential and explicitly states that pharmacokinetics remain to be elucidated, containing no PK parameters. |
| popPK | Achar_2020 | irrelevant | 0 | 0 | The paper is a study on the antifungal and anti-aflatoxigenic properties of cinnamon essential oil in peanuts, not a pharmacokinetic study of a drug called "chinese_cinnamon" in a biological system. |
| popPK | Akshaya_2023 | irrelevant | 0 | 0 | This is an in vitro microbiology and immunology study focusing on antimicrobial and immune modulation effects, not a pharmacokinetic study with quantitative disposition parameters. |
| popPK | Bahde_2012 | irrelevant | 0 | 0 | The study is a molecular imaging (PET) investigation of the radiotracer 64Cu-histidine in a rat model of Wilson disease, not a pharmacokinetic study of the drug Chinese cinnamon. |
| popPK | Balusamy_2026 | irrelevant | 0 | 0 | The paper is an in vitro antibacterial study of anthraquinones from Cassia tora and does not report pharmacokinetic parameters for chinese_cinnamon. |
| PGx | Bourdakou_2026 | not_relevant | 0 | 0 | The paper reports in vitro CYP inhibition data for compounds found in Chinese cinnamon, not pharmacogenomic effects of gene variants on PK/PD parameters for the plant itself. |
| popPK | Cao_2024 | irrelevant | 3 | 0 | The study reports PK parameters for Aconitum alkaloids (BHA/BMA) from a multi-herb formulation where Cinnamon is a minor component, and no specific numeric PK values for Cinnamon are provided in the evidence. |
| popPK | Chanda_2011 | irrelevant | 0 | 0 | The study focuses on cinnamon-coated gold nanoparticles as imaging agents, not on the pharmacokinetics of the drug Chinese Cinnamon itself. |
| popPK | Chen_2013 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for berberine, not chinese_cinnamon (Cinnamomum cassia is a co-administered ingredient). |
| popPK | Chen_2023 | irrelevant | 1 | 0 | The paper is a comprehensive review of botany, phytochemistry, and pharmacology, and explicitly states that pharmacokinetic research is a future direction rather than reporting original quantitative PK parameters. |
| popPK | Chen_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of fenofibrate and its herbal interactions (Crataegus and Cassia), not the subject drug chinese_cinnamon. |
| popPK | Clapp_2019 | irrelevant | 0 | 0 | This is an in-vitro mechanistic study on cellular ciliary motility and mitochondrial function, not a pharmacokinetic study, and does not report quantitative disposition parameters (CL, V, ka, etc.) for the compound. |
| popPK | Dai_2004 | irrelevant | 0 | 0 | The study investigates the pharmacological compatibility and anti-inflammatory effects of a traditional Chinese medicine formula, not the pharmacokinetic parameters of chinese_cinnamon. |
| popPK | Dong_2020 | irrelevant | 0 | 0 | The paper is a review of aloe-emodin, a different compound from the target drug chinese_cinnamon. |
| popPK | Elango_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of metformin in the presence of Cassia auriculata, not the pharmacokinetics of Chinese cinnamon (Cinnamomum cassia). |
| popPK | Ganapathy_2026 | irrelevant | 0 | 0 | The study focuses on in vitro PDE5 inhibition and molecular docking of compounds from Cassia auriculata, not the pharmacokinetics of chinese_cinnamon. |
| popPK | Ginsburg_2012 | irrelevant | 0 | 0 | The study investigates the antioxidant capacity of polyphenols in saliva and their retention in the oral cavity, not systemic pharmacokinetic parameters (CL, V, etc.) for Chinese cinnamon. |
| popPK | Griesel_2026 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics and efficacy of the HIV-1 capsid inhibitor VH-499, not the drug Chinese cinnamon (Cinnamomum cassia/cassia). |
| popPK | Guo_2017 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of Semen Cassiae (anthraquinones), not chinese_cinnamon. |
| popPK | Gupta_2024 | irrelevant | 0 | 0 | The study focuses on the anti-diabetic effects of Berberine, and Chinese cinnamon is only mentioned in the introduction as a general background example of a natural compound, not as the subject of investigation. |
| popPK | Han_2024 | irrelevant | 2 | 0 | The paper is a review that summarizes PK findings from other studies (e.g., in rats) but does not report original quantitative PK parameter values (CL, V, t1/2) in the text. |
| popPK | Huang_2011 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of berberine, with cinnamon acting as a co-administered herbal component affecting absorption, not as the subject drug. |
| popPK | Huang_2023 | relevant | 9 | 2 | The study reports PK of cinnamon (including chinese_cinnamon/cinnamon) phytochemicals in humans, but specific numeric disposition parameters (CL, V, etc.) are not present in the provided evidence text. |
| popPK | Huang_2026 | relevant | 4 | 1 | The study focuses on the mechanism of action of a cinnamaldehyde nanomedicine rather than formal pharmacokinetic modeling, reporting only an apparent half-life (5.72 h) and citing free CMA half-life (~1.7 h) in rats, without providing the full disposition parameters (CL, V) required for PK extraction. |
| popPK | Husain_2025 | irrelevant | 0 | 0 | The study is an in-vitro metabolic stability and receptor interaction study (HLMs/S-9), not a pharmacokinetic study reporting disposition parameters (CL, V, ka) for the drug, and Chinese cinnamon is only mentioned as a different species from the tested C. verum oil. |
| popPK | Jacob_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of tadalafil, using cinnamon oil only as an excipient in the formulation. |
| popPK | Jiang_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ibuprofen, with cinnamon oil (Cinnamon oil) serving only as a penetration enhancer, not as the subject drug for PK modeling. |
| popPK | Kanari_1989 | irrelevant | 0 | 0 | The paper describes the chemical isolation and structural characterization of a polysaccharide (cinnaman AX) and its immune activity, containing no pharmacokinetic parameters for Chinese cinnamon. |
| popPK | Karimirad_2025 | irrelevant | 0 | 0 | The paper is a review article focusing on the biological functions and analytical methods of cinnamaldehyde and its derivatives, with no report of quantitative population pharmacokinetic parameters for Chinese cinnamon. |
| popPK | Khaafi_2024 | irrelevant | 1 | 0 | This is a systematic review of cinnamaldehyde (a constituent of Chinese cinnamon) that discusses pharmacokinetics only qualitatively without reporting original quantitative disposition parameters or numeric values. |
| popPK | Kim_2014 | irrelevant | 0 | 0 | The study is a mechanistic assessment of therapeutic efficacy in diabetic rats and does not report pharmacokinetic parameters for Chinese cinnamon. |
| popPK | Li_2008 | irrelevant | 5 | 0 | The study reports that cinnamon acid (a component, not the whole drug "chinese cinnamon") in rabbits fits a two-compartment model, but the actual numeric parameter values (CL, V, etc.) are not provided in the evidence. |
| popPK | Li_2021 | irrelevant | 5 | 0 | The paper studies a multi-herb formula where cinnamon is a component, but no specific quantitative pharmacokinetic parameters for cinnamon are reported in the evidence. |
| popPK | Liu_2021 | irrelevant | 0 | 0 | This is a general review of Cinnamomi cortex that mentions pharmacokinetics but provides no original quantitative PK parameters or compartmental models for chinese_cinnamon. |
| popPK | Makino_2006 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of nifedipine, with cinnamon bark only mentioned as a component of a traditional formula (Shoseiryuto) that did not alter nifedipine's PK. |
| popPK | Malhi_2002 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the diagnostic radiotracer Tc-99m mebrofenin in Long-Evans Cinnamon rats, not the drug chinese_cinnamon (Cinnamomum cassia/cinnamon), which is the target subject. |
| popPK | Mamindla_2017 | irrelevant | 0 | 0 | Cinnamon is used as a probe/interacting agent to study the pharmacokinetics of pioglitazone, not as the subject drug for PK parameter modeling. |
| popPK | Masunaga_1998 | irrelevant | 0 | 0 | The study focuses on the therapeutic effects of Hepatocyte Growth Factor (HGF) on liver injury in rats and mice, and does not involve pharmacokinetic analysis of chinese_cinnamon. |
| popPK | Nguyen_2026 | irrelevant | 0 | 0 | The study evaluates the drug-drug interaction of cinnamon on the pharmacokinetics of nicotine and letrozole (probe drugs), not the pharmacokinetic parameters of cinnamon itself. |
| popPK | Patel_2025 | irrelevant | 0 | 0 | The study focuses on apalutamide, with cinnamon oil only mentioned as an excipient/solubilizer, not as the subject drug. |
| popPK | Plitz_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of WTX101 (bis-choline tetrathiomolybdate) in rats, not chinese_cinnamon. |
| popPK | Puranik_2011 | irrelevant | 0 | 0 | The study focuses on the safety pharmacology and herb-drug interaction of Cassia auriculata (which is not the specified drug chinese_cinnamon, i.e., Cinnamomum cassia) affecting metformin, rather than reporting PK parameters for chinese_cinnamon. |
| popPK | Riyazuddin_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Cassia occidentalis (a different plant species), not chinese_cinnamon (Cinnamomum cassia). |
| popPK | Saifullah_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the drug cefixime, using cinnamon oil only as an excipient in the delivery system, not as the subject drug. |
| popPK | Shi_2025 | irrelevant | 0 | 0 | The paper investigates the antifungal mechanism of cinnamaldehyde (a component of cinnamon) in vitro, not its pharmacokinetic parameters. |
| popPK | Singh_2025 | irrelevant | 0 | 0 | The study is an in-silico molecular docking and ADMET analysis of phytoconstituents for antiviral potential, not a pharmacokinetic study measuring disposition parameters for Chinese cinnamon. |
| popPK | Taleuzzaman_2021 | irrelevant | 0 | 0 | This is a review article focused on the general properties and applications of eugenol, not a pharmacokinetic study with quantitative disposition parameters for chinese_cinnamon. |
| popPK | Wafik_2025 | irrelevant | 0 | 0 | The paper is a review of nanoformulations of cinnamic acid, not a pharmacokinetic study of chinese_cinnamon, and no specific PK parameter values are provided. |
| popPK | Wan_2019 | irrelevant | 1 | 0 | The study measures the pharmacokinetics of a specific constituent of C. cassia (cinnamic acid) within a multi-herb formula, but does not report quantitative PK parameters (CL, V, Ka) for the drug 'chinese_cinnamon' (C. cassia) itself as the primary subject, and no numeric values are provided in the evidence. |
| popPK | Wei_2014 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for ephedrine alkaloids derived from Mahuang, not for chinese_cinnamon (which is Cinnamomum cassia/Guizhi), and Guizhi is only a co-administered herb used to modify the PK of the ephedrine alkaloids. |
| popPK | Wiedagdo_2025 | irrelevant | 0 | 0 | The study investigates Cassia alata, not chinese_cinnamon, and focuses on drug delivery and in silico predictions rather than specific population PK parameters for the target drug. |
| popPK | Wu_2021 | irrelevant | 0 | 0 | The study focuses on transcriptomic and proteomic mechanisms of cinnamic acid and aldehyde in mice, reporting no pharmacokinetic parameters for chinese_cinnamon. |
| popPK | Xiao_2020 | irrelevant | 0 | 0 | The paper reports antimicrobial activity of essential oils in vitro and explicitly notes that pharmacokinetics studies are needed for future work. |
| popPK | Xu_2025 | irrelevant | 1 | 0 | The study reports pharmacokinetic parameters (Cmax, AUC, t1/2) for cinnamic acid (a metabolite of chinese_cinnamon) and puerarin in rats, but as a component of a combination decoction (CR-PLR) rather than the subject drug chinese_cinnamon itself, and crucially, does not report standard disposition parameters (CL, V, Q, ka) required for extraction. |
| popPK | Yan_2022 | irrelevant | 0 | 0 | The study is an in-vitro evaluation of the anti-obesity efficacy and flavor of a fermented herbal extract, containing no pharmacokinetic parameters or population-PK model for Chinese cinnamon. |
| popPK | Yang_2005 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of paeoniflorin, not chinese_cinnamon, and does not report PK parameters for the target drug. |
| popPK | Yang_2015 | irrelevant | 0 | 0 | The study investigates Semen Cassiae (Cassia obtusifolia) and its anthraquinones, not chinese_cinnamon (Cinnamomum cassia). |
| popPK | Yang_2024 | irrelevant | 1 | 0 | The study analyzes the pharmacokinetics of polydatin, resveratrol, and emodin (compounds from *Polygonum cuspidatum*), using Chinese cinnamon (*Ramulus Cinnamomi*) only as a co-administered herb to study herb-pair interactions, not as the subject drug. |
| popPK | Yezdimer_2013 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of a copper-binding imaging agent, not the drug "chinese_cinnamon" (which typically refers to the medicinal plant Cinnamomum cassia). |
| popPK | Yoo_2018 | irrelevant | 0 | 0 | The paper describes a cinnamaldehyde-based drug delivery system (nanoparticles) for anticancer therapy but does not report pharmacokinetic parameters (CL, V, ka) for the drug itself. |
| popPK | Zhu_2017 | irrelevant | 1 | 0 | This is a narrative review without original quantitative pharmacokinetic parameter values (CL, V, etc.) for cinnamaldehyde. |
| popPK | Zhu_2025 | irrelevant | 0 | 0 | The paper investigates the antimicrobial activity and antivirulence mechanisms of cinnamaldehyde against Streptococcus suis, not its pharmacokinetics (clearance, volume, etc.). |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bchinese_cinnamon%5D&amp;body=Drug%3A%20chinese_cinnamon%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_chinese_cinnamon%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
