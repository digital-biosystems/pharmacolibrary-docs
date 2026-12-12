<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;1,2-Distearoyllecithin&quot;}]"></div>

# 1,2-Distearoyllecithin

- **generic name:** 1,2-Distearoyllecithin
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14099](https://go.drugbank.com/drugs/DB14099) · **PubChem:** none
- **molar mass:** 790.161 g/mol (C44H88NO8P) — DrugBank
- **groups:** approved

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
| 2026-12-12 01:21 | 4:19 | 0/0/0 | 0/0/0 | 0/0/0 | 167,756/12,198 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 29 matched, 77 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Gross_1988.pdf` | Gross NJ et al., Recycling of surfactant in black and be…, Journal of applied physiolo… (1988) | popPK | 10 | [10.1152/jappl.1988.64.5.2017](https://doi.org/10.1152/jappl.1988.64.5.2017) | [3391900](https://pubmed.ncbi.nlm.nih.gov/3391900) | The paper reports quantitative pharmacokinetic parameters (half-life, turnover time, recycling rate) for DSPC (12-distearoyl lecithin) in a compartmental model. |

<sub>queue written 2026-12-12 01:21 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ahmed_2026 | irrelevant | 0 | 0 | The study focuses on doxorubicin and bufalin nanococktails for cancer treatment and does not report pharmacokinetic parameters for 12-distearoyllecithin. |
| popPK | Al-Jamal_2009 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of quantum dot-liposome hybrids in mice, not the drug 12-distearoyllecithin. |
| popPK | Anderson_2003 | irrelevant | 2 | 0 | The study describes the pharmacokinetics of liposomes labeled with cholesteryl ether, not 12_distearoyllecithin, which is not mentioned or characterized as the subject drug. |
| popPK | Ankrom_2016 | irrelevant | 0 | 0 | The study focuses on pharmacokinetics/pharmacodynamics of a factor IXa inhibitor (CPD1) and apixaban, not the drug 12_distearoyllecithin. |
| popPK | Ansell_1999 | irrelevant | 0 | 0 | The paper focuses on the synthesis and evaluation of ATTAn lipid conjugates as PEG alternatives in liposomes, and does not report pharmacokinetic parameters for 12_distearoyllecithin (DSPE) itself. |
| popPK | Aparicio-Lopez_2024 | irrelevant | 0 | 0 | The paper studies gemcitabine delivery using liposomes and does not report pharmacokinetic parameters for 12_distearoyllecithin. |
| popPK | Arregui_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of daptomycin, not 12-distearoyllecithin (DSPC), which is used here as a formulation excipient. |
| popPK | Bahrami_2023 | irrelevant | 0 | 0 | The paper focuses on the formulation and in vitro cytotoxicity of cisplatin and doxorubicin liposomes, not the pharmacokinetics of 12-distearoyllecithin. |
| popPK | Bao_2003 | irrelevant | 0 | 0 | The paper reports biodistribution data (blood clearance rate qualitatively described as "slow") for a radiolabeled liposome formulation used as an imaging agent, not quantitative PK parameters for 12-distearoyllecithin as a therapeutic drug. |
| popPK | Bayraktar_2020 | irrelevant | 0 | 0 | The paper investigates the gene C12orf49 and its role in cholesterol metabolism, not the pharmacokinetics of the drug 12-distearoyllecithin. |
| popPK | Begum_2012 | irrelevant | 0 | 0 | The paper studies flurbiprofen, not 12-distearoyllecithin (which is likely the lipid component of the liposomes, not the subject drug). |
| popPK | Binici_2025 | irrelevant | 0 | 0 | The study focuses on LNP formulation design and mRNA expression potency, not the pharmacokinetic parameters of 12-distearoyllecithin (DSPC) itself. |
| popPK | Boetti_2026 | irrelevant | 0 | 0 | The study focuses on the formulation and *in vitro* release of Fraisinib liposomes, not the pharmacokinetics of 12_distearoyllecithin (DSPC is a component, not the subject drug). |
| popPK | Chen_2021 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of flavopiridol, not 12-distearoyllecithin (which is only a lipid component of the liposome formulation used). |
| popPK | Cogo_2011 | irrelevant | 2 | 0 | The study measures the pharmacokinetics of surfactant DSPC in preterm infants, not 12_distearoyllecithin, and the species is human (infants), not an animal model for the specific drug 12_distearoyllecithin. |
| popPK | Dadashzadeh_2008 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of topotecan, not 12_distearoyllecithin. |
| popPK | Dahlman_2017 | irrelevant | 0 | 0 | The paper describes a high-throughput method for nanoparticle biodistribution using barcoded nucleic acids and does not report pharmacokinetic parameters for 12_distearoyllecithin. |
| popPK | Dos_2007 | irrelevant | 0 | 0 | The paper studies liposomes containing 12_distearoyllecithin (DSPC) as a formulation component to measure PEG-lipid effects, rather than dosing 12_distearoyllecithin itself to determine its own pharmacokinetic parameters. |
| popPK | Embree_1997 | irrelevant | 0 | 0 | The paper is a method validation study for vincristine sulfate (VINC), not 12_distearoyllecithin, which is merely mentioned as a lipid component of the liposome formulation. |
| popPK | Fragogeorgi_2014 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of 99mTc-labeled liposomes, not the drug 12_distearoyllecithin. |
| popPK | Gonzalez-Fernandez_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics/pharmacodynamics of lorecivivint (LOR), not 12-distearoyllecithin (which is not mentioned or identified as a subject drug in the provided text). |
| popPK | Gotfredsen_1983 | irrelevant | 0 | 0 | The study investigates liposomes containing bovine serum albumin, not 12-distearoyl lecithin (DSPC) alone or as the primary subject of PK parameter extraction for that specific drug molecule. |
| popPK | Guo_2021 | irrelevant | 0 | 0 | The paper is a review of general pharmaceutical strategies for pulmonary drugs and does not report specific PK parameters for 12_distearoyllecithin. |
| popPK | Hashiba_2024 | irrelevant | 0 | 0 | The paper studies mRNA-lipid nanoparticles for gene delivery and immunity, not the pharmacokinetics of 12_distearoyllecithin (DSPC) as a subject drug. |
| popPK | Hervella_2018 | irrelevant | 0 | 0 | The study focuses on the formulation and biodistribution of cobalt-labeled nanoparticles, not the pharmacokinetic parameters of 12-distearoyllecithin. |
| popPK | Hong_2001 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of doxorubicin encapsulated in liposomes containing DSPC, not the pharmacokinetics of distearoyl lecithin (DSPC) itself as the drug. |
| popPK | Immordino_2004 | irrelevant | 0 | 0 | The study focuses on gemcitabine prodrugs and liposomes, and does not investigate 12-distearoyllecithin (DSPC) as the subject drug for pharmacokinetic parameters. |
| popPK | Katz_2023 | irrelevant | 0 | 0 | The paper studies blood-brain barrier opening dynamics and Evans blue leakage, not the pharmacokinetics of 12_distearoyllecithin. |
| popPK | Kheoane_2023 | irrelevant | 0 | 0 | The paper focuses on formulation and in vitro characterization of liposomes containing anti-HIV and antimalarial drugs; 12_distearoyllecithin is not the subject drug and no PK parameters are reported. |
| popPK | Kimoto_2000 | irrelevant | 0 | 0 | The study evaluates the pharmacodynamic effects of YM-40461 on mucociliary transport in guinea pigs and does not report pharmacokinetic parameters for 12-distearoyllecithin. |
| popPK | Kimura_1984 | irrelevant | 0 | 0 | The study focuses on liposomes as drug delivery vehicles using fluorescein-labeled dextran as a probe, not the pharmacokinetics of distearoyllecithin (DSPC) itself. |
| popPK | Kontogiannopoulos_2014 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of shikonin loaded in liposomes, not 12-distearoyllecithin (DSPC) as the subject drug. |
| popPK | Kraft_2018 | irrelevant | 0 | 0 | The paper investigates pharmacokinetics of antiretrovirals (lopinavir, ritonavir, tenofovir) in a nanoparticle formulation, not 12_distearoyllecithin. |
| popPK | Krishna_1997 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of doxorubicin (free and liposomal) in the presence of PSC 833, not 12-distearoyllecithin itself as the subject drug. |
| popPK | Krishna_1999 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of doxorubicin; 1,2-distearoyl-sn-glycero-3-phosphocholine is merely a liposomal formulation component, not the subject drug. |
| popPK | Krishna_2001 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of vincristine; 12-distearoyllecithin (DPPC) is merely a component of the liposomal formulation and not the subject drug. |
| popPK | Lawrence_2021 | irrelevant | 0 | 0 | The study investigates cerebral perfusion using Lumason (ultrasound contrast) in fetal lambs and does not report pharmacokinetic parameters for 12_distearoyllecithin. |
| popPK | Li_2025 | irrelevant | 0 | 0 | The study focuses on a liposomal formulation containing HSPC (1,2-distearoyl-sn-glycero-3-phosphocholine) as a delivery vehicle for cytarabine and daunorubicin, not as a drug subject for PK parameter estimation. |
| popPK | Liu_2012 | irrelevant | 0 | 0 | The paper is an in-vitro study on human macrophages examining the immunomodulating effects of pegylated liposomal doxorubicin, not a pharmacokinetic study for 12-distearoyllecithin. |
| popPK | Martin-Alonso_2024 | irrelevant | 0 | 0 | The study investigates priming agents for liquid biopsies in mice and does not involve 12_distearoyllecithin. |
| popPK | Mordon_1996 | irrelevant | 0 | 0 | The study focuses on temperature monitoring using DSPC liposomes in rat livers and does not report population-pharmacokinetic parameters for 12_distearoyllecithin. |
| popPK | Mougin-Degraef_2007 | irrelevant | 0 | 0 | The study focuses on radiolabeled liposomes for radioimmunotherapy and does not report pharmacokinetic parameters for 12-distearoyllecithin. |
| popPK | Nekkanti_2016 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the drug tacrolimus, while 12-distearoyllecithin (DSPC) is used only as an excipient in the formulation. |
| popPK | Nekkanti_2016_2 | irrelevant | 0 | 0 | The study focuses on valsartan pharmacokinetics; 12-distearoyllecithin (DSPC) is only an excipient in the formulation, not the subject drug. |
| popPK | Perazzolo_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of lopinavir, ritonavir, and tenofovir in a formulation (TLC-ART 101) and does not report data for 12_distearoyllecithin. |
| popPK | Sarkar_2023 | irrelevant | 0 | 0 | The paper is a review of nanoparticulate formulations for chemotherapeutics like paclitaxel and doxorubicin, and does not contain pharmacokinetic data for 12_distearoyllecithin. |
| popPK | Simon_2026 | irrelevant | 0 | 0 | The paper is a mechanistic study on PEG-liposomes and ultrasound-triggered release, focusing on structural changes and sonoporation mechanisms rather than the pharmacokinetics of 12-distearoyllecithin. |
| popPK | Singh_2023 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of exemestane (Exe), not 12-distearoyllecithin (which is a different lipid, whereas the paper uses DSPC). |
| popPK | Song_2024 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of dexamethasone, not 12_distearoyllecithin. |
| popPK | Sridharan_2021 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics (wash-out) of the contrast agent Lumason (sulfoxaflate), not 12_distearoyllecithin. |
| popPK | Tarpey_1983 | irrelevant | 0 | 0 | The study investigates the removal of surfactant lipids (specifically DSPC/palmitate) in sheep lungs using radiolabels, rather than the population pharmacokinetics of the specific drug 12_distearoyllecithin. |
| popPK | Teshima_2006 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of palmitoyl prednisolone in liposomes, not 12-distearoyllecithin (DSPC) itself as the subject drug. |
| popPK | Thomas_2011 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of 5-fluorouracil encapsulated in liposomes, not the lipid component 12_distearoyllecithin (DSPC). |
| popPK | Torresin_2000 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of dipalmitoylphosphatidylcholine (DSPC), not 12-distearoyllecithin (DStPC), which is a distinct phospholipid. |
| popPK | Triantafyllopoulou_2023 | irrelevant | 0 | 0 | The paper is a biophysical study on protein-liposome interactions and does not report pharmacokinetic parameters for 12_distearoyllecithin. |
| popPK | Tucci_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of gemcitabine in liposomes, not 12_distearoyllecithin (DSPC). |
| popPK | Ueda_2004 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of menatetrenone, using 12-distearoyllecithin (DSPC) only as a formulation excipient/carrier, not as the subject drug for PK parameter extraction. |
| popPK | Webb_1998 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of ciprofloxacin encapsulated in liposomes, not 12_distearoyllecithin. |
| popPK | Wehbe_2017 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of carboplatin (CBDCA) encapsulated in liposomes, not the pharmacokinetics of 12-distearoyllecithin (DSPC) itself. |
| popPK | Wei_2026 | irrelevant | 0 | 0 | The study focuses on molecular dynamics simulations of lipid nanoparticle structure and does not report pharmacokinetic parameters for 12-distearoyllecithin. |
| popPK | Wolff_1984 | irrelevant | 0 | 0 | The study investigates liposome targeting and cellular binding in mice, not the pharmacokinetic disposition parameters (CL, V, etc.) of 12-distearoyllecithin as a drug. |
| popPK | Wu_2011 | irrelevant | 0 | 0 | The study investigates the therapeutic effects of terbutaline on lung lavage in rats and does not report pharmacokinetic parameters for 12-distearoyllecithin. |
| popPK | Wu_2012 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of S-CKD602 (a topoisomerase I inhibitor in liposomal form), not 12_distearoyllecithin. |
| popPK | Yang_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of mitoxantrone-amino acid conjugates (L/LMet-MAC), not 12-distearoyllecithin (DSPC is used as a liposomal component here). |
| popPK | Yum_2026 | irrelevant | 0 | 0 | The paper focuses on immunotherapy and tumor responses to DNA-LNPs, not the pharmacokinetics of 12_distearoyllecithin. |
| popPK | Zalutsky_1986 | irrelevant | 0 | 0 | The paper studies liposomes containing pertechnetate, not the pharmacokinetics of 12-distearoyllecithin as a drug subject. |
| popPK | Zalutsky_1987 | irrelevant | 1 | 1 | The study measures liposome permeability and clearance of radiolabeled contrast agents (diatrizoate/iotrol) to track liposome distribution, rather than reporting PK parameters for 12_distearoyllecithin (a distinct surfactant molecule) itself. |
| popPK | Zalutsky_1988 | irrelevant | 0 | 0 | The study reports the pharmacokinetics (clearance/half-life) of radiolabeled liposomes (carriers) and the marker radionuclides (99mTc, 111In), not the pharmacokinetic parameters of the lipid component 12-distearoyllecithin (DSPC) itself. |
| popPK | Zhang_2020 | irrelevant | 0 | 0 | The study reports the pharmacokinetics of the drug curcumin, using 12_distearoyllecithin (DSPC) only as an emulsifier/formulation excipient. |
| popPK | Zhang_2021 | irrelevant | 0 | 0 | The paper studies 1,2-distearoyl-sn-glycero-3-phosphocholine (DSPC) as a component of lipid nanoparticles, not 12-distearoyllecithin (dipalmitoylphosphatidylcholine/DPPC) as a drug subject, and focuses on biodistribution/ApoE binding rather than PK parameters. |
| popPK | Zhang_2025 | irrelevant | 0 | 0 | The paper is a systematic review of mRNA-LNP pharmacometrics and does not study the drug 12_distearoyllecithin or report PK parameters for it. |
| popPK | Zhao_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cisplatin (CDDP/ACP) formulations, not 12_distearoyllecithin. |
| popPK | Zhou_2021 | irrelevant | 0 | 0 | The paper focuses on the liposomal formulation and pharmacokinetics of Cabazitaxel, not 12_distearoyllecithin, and does not report PK parameters for the requested drug. |
| popPK | Zolnik_2008 | irrelevant | 0 | 0 | The study focuses on C6-ceramide and uses distearylphosphatidylcholine (DSPC) as a liposome tracer, not 12-distearoyllecithin as the subject drug. |
| popPK | unknown_2021 | irrelevant | 0 | 0 | no_text gate: only 24 chars of text extracted (&lt; 400) |
| popPK | van_1993 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of 5-fluoro-2'-deoxyuridine (FUdR) and its derivative, not 12-distearoyllecithin, which is only mentioned as a lipid component of the liposomes. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5B12_distearoyllecithin%5D&amp;body=Drug%3A%2012_distearoyllecithin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_12_distearoyllecithin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
