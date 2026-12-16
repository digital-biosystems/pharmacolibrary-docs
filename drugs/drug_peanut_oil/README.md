<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Peanut oil&quot;}]"></div>

# Peanut oil

- **generic name:** Peanut oil
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB13964](https://go.drugbank.com/drugs/DB13964) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Peanut_oil">Wikipedia</a></small></p>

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
| 2026-12-12 20:41 | 7:55 | 0/0/0 | 0/0/0 | 0/0/0 | 494,695/15,407 | einfracz / qwen3.8-27b | 13 | 13/0 | 13/0 | 0 |

## Coverage

- **PubMed hits:** 130 matched, 121 returned
- **screened:** 12  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_4 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Duan_2004.pdf` | Duan J et al., A novel oral vehicle for poorly soluble…, Pharmaceutical research (2004) | pd | 5 | [10.1023/b:pham.0000048200.98837.6f](https://doi.org/10.1023/b:pham.0000048200.98837.6f) | [15587931](https://www.ncbi.nlm.nih.gov/pubmed/15587931) | metadata signals extractable PD data (PK/PD) |
| `Minto_1997.pdf` | Minto CF et al., Pharmacokinetics and pharmacodynamics o…, The Journal of pharmacology… (1997) | pd | 5 |  | [9103484](https://www.ncbi.nlm.nih.gov/pubmed/9103484) | metadata signals extractable PD data (indirectresponse) |
| `Alzahrani_2021.pdf` | Alzahrani NH et al., Enhancement of undecylprodigiosin produ…, Journal of applied genetics (2021) | pd | 4 | [10.1007/s13353-020-00597-x](https://doi.org/10.1007/s13353-020-00597-x) | [33415709](https://www.ncbi.nlm.nih.gov/pubmed/33415709) | metadata signals extractable PD data (IC50) |
| `Piazza_2022.pdf` | Piazza CE et al., Effects of 4-n-nonylphenol in liver of…, Chemosphere (2022) | pgx | 7 | [10.1016/j.chemosphere.2022.136565](https://doi.org/10.1016/j.chemosphere.2022.136565) | [36152831](https://www.ncbi.nlm.nih.gov/pubmed/36152831) | metadata signals extractable PGX data (CYP1A, PK/PD-context) |

<sub>queue written 2026-12-12 20:40 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdulkader_1988 | irrelevant | 0 | 0 | Peanut oil is mentioned only as the vehicle for administering the angiotensin II antagonist, not as the subject drug for which pharmacokinetic parameters are being measured. |
| popPK | Ahmed_2012 | irrelevant | 0 | 0 | Peanut oil is listed only as a co-solvent in the formulation of haloperidol, which is the subject drug, not the drug itself. |
| popPK | Al_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of cycloheximide, using peanut oil only as a vehicle/co-administered agent to measure lymph flow, not as the subject of PK analysis. |
| popPK | Al_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of colchicine, using peanut oil only as a vehicle for lipid absorption assessment, not as the subject drug. |
| popPK | Alessandri_2003 | irrelevant | 0 | 0 | The study investigates the incorporation of docosahexaenoic acid (DHA) into phospholipids and does not report any pharmacokinetic parameters for peanut oil. |
| popPK | Andrade_2006 | irrelevant | 0 | 0 | The study is a toxicology assessment of DEHP where peanut oil is used solely as a vehicle control, with no pharmacokinetic parameters reported for peanut oil. |
| popPK | Andrade_2006_2 | irrelevant | 0 | 0 | The paper investigates the toxicological effects of DEHP on aromatase activity, using peanut oil only as a vehicle control rather than a subject drug for pharmacokinetic analysis. |
| popPK | Andrade_2006_3 | irrelevant | 0 | 0 | The paper is a toxicological study on di-(2-ethylhexyl) phthalate (DEHP) where peanut oil is only the vehicle, and no pharmacokinetic parameters are reported. |
| popPK | Anil_1992 | irrelevant | 0 | 0 | The study investigates the effect of sardine oil (fish oil) on lipoprotein metabolism, using groundnut (peanut) oil only as a dietary control/comparator, and does not report pharmacokinetic parameters for peanut oil. |
| popPK | BRYNER_1948 | irrelevant | 0 | 0 | no_text gate: only 102 chars of text extracted (&lt; 400) |
| PGx | Baireddy_2011 | not_relevant | 0 | 0 | The paper studies the drug chlorpyrifos (an insecticide), not peanut_oil (which is only used as the vehicle). |
| popPK | Bito_1987 | irrelevant | 0 | 0 | Peanut oil is only the vehicle for topical application of PGF2alpha esters, not the subject drug being modeled for pharmacokinetics. |
| popPK | Blomhoff_1982 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of retinyl ester (vitamin A) where peanut oil (groundnut oil) is used solely as a vehicle for administration. |
| popPK | Bobzean_2014 | irrelevant | 0 | 0 | Peanut oil is used only as a vehicle control for estradiol in a behavioral cocaine study, with no pharmacokinetic parameters reported. |
| popPK | Brocks_2002 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the drug halofantrine, using peanut oil only as a co-administered lipid to assess food effects/interactions, not as the subject drug. |
| popPK | Brocks_2006 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cyclosporine A, using peanut oil only as a vehicle/comparator for a high-fat meal, not as the subject drug. |
| popPK | Bush_2000 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of 7-nitroindazole, with peanut oil serving only as a vehicle. |
| popPK | Bush_2001 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of 7-nitroindazole, not peanut oil, which is used only as the vehicle for administration. |
| popPK | Cabral_1990 | irrelevant | 0 | 0 | The study focuses on the carcinogenicity of the pesticide deltamethrin, with peanut oil (arachis oil) used only as a vehicle, and no pharmacokinetic parameters are reported. |
| popPK | Charalabidis_2019 | irrelevant | 0 | 0 | The paper is a review of classification systems where peanut oil is mentioned only as a nutritional liquid for dissolution studies, not as the subject drug with PK parameters. |
| popPK | Coleman_1985 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of pyrimethamine, where peanut oil is merely a solvent vehicle, not the subject drug. |
| popPK | Dighe_1998 | irrelevant | 0 | 0 | The paper describes the characterization of a novel bacterium and its qualitative lipolytic activity, containing no pharmacokinetic data for peanut oil. |
| popPK | Dohil_2016 | irrelevant | 0 | 0 | The study evaluates the clinical efficacy and safety of a 5-fluorouracil cream formulation where peanut oil is an excipient, and does not report any pharmacokinetic parameters for peanut oil. |
| popPK | Duan_2004 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the HSV-helicase inhibitor BILS 45 BS, with peanut oil serving only as an excipient in the oral vehicle. |
| popPK | EFSA_2020 | irrelevant | 0 | 0 | The paper is a risk assessment for aflatoxins in food and does not report pharmacokinetic parameters for peanut_oil. |
| popPK | EFSA_2024 | irrelevant | 0 | 0 | The paper is a risk assessment of polybrominated diphenyl ethers (PBDEs) in food and does not contain pharmacokinetic data for peanut oil. |
| popPK | EFSA_2026 | irrelevant | 0 | 0 | The paper is a toxicological re-evaluation of sucralose (a food additive), not a pharmacokinetic study of the subject drug peanut_oil. |
| popPK | Ellison_2011 | irrelevant | 0 | 0 | The study reports pharmacokinetics for chlorpyrifos, not peanut oil, which was used only as the vehicle for subcutaneous administration. |
| popPK | Gershkovich_2007 | irrelevant | 0 | 0 | The study investigates the effect of peanut oil on the pharmacokinetics of DDT and diazepam, rather than reporting the pharmacokinetic parameters of peanut oil itself. |
| popPK | Gershkovich_2010 | irrelevant | 0 | 0 | Peanut oil is used only as a vehicle to induce hypertriglyceridemia; the pharmacokinetic parameters reported are for clozapine and norclozapine, not for peanut oil itself. |
| popPK | Grande_2006 | irrelevant | 0 | 0 | The study focuses on the developmental toxicology of di(2-ethylhexyl)phthalate (DEHP), with peanut oil used only as a vehicle control; no pharmacokinetic parameters for peanut oil are reported. |
| popPK | Grande_2007 | irrelevant | 0 | 0 | The study evaluates the reproductive toxicology of DEHP, using peanut oil only as the vehicle control rather than the subject of pharmacokinetic analysis. |
| popPK | Habiyakare_2014 | irrelevant | 0 | 0 | The study is a pharmacodynamics/mechanistic investigation of vasoactivity in rabbits where peanut oil is used as a dietary component to induce atherosclerosis, not as a subject drug for PK parameter analysis. |
| popPK | Harris_2008 | irrelevant | 0 | 0 | The subject drug is fluoranthene (a polycyclic aromatic hydrocarbon), and peanut oil is only used as a delivery vehicle, not as the pharmacokinetic subject. |
| popPK | Hodgkiss_1995 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of NITP, using peanut oil only as a vehicle, and does not report disposition parameters for peanut oil itself. |
| popPK | Hopcroft_2023 | irrelevant | 0 | 0 | The paper is a pharmacodynamics/oncology study regarding capivasertib and fulvestrant in breast cancer cell lines and does not contain pharmacokinetic data for peanut oil. |
| popPK | Howe_1997 | irrelevant | 0 | 0 | The study focuses on steroid pharmacology (nandrolone and testosterone) using filter paper, with peanut oil (arachis oil) only mentioned as an inert vehicle for nandrolone injection, not as the subject drug for PK analysis. |
| popPK | Hsu_2006 | irrelevant | 0 | 0 | The paper is a study on atherosclerosis and calcium supplementation in rabbits, where peanut oil is merely a dietary component, not a pharmacokinetic subject. |
| popPK | Hunag_2004 | irrelevant | 0 | 0 | Peanut oil is used only as a vehicle control for para-nonylphenol in a uterotrophic assay, with no pharmacokinetic parameters reported. |
| popPK | Husain_1985 | irrelevant | 0 | 0 | The study is a behavioral toxicology experiment in rats where peanut oil (groundnut oil) is used solely as the vehicle for styrene administration, not as the subject drug for pharmacokinetic analysis. |
| popPK | Jie_2017 | irrelevant | 0 | 0 | The study investigates the neurotoxicity of nonylphenol in rats, using peanut oil (groundnut oil) only as a vehicle control, with no pharmacokinetic data reported. |
| popPK | Jonassen_2000 | irrelevant | 0 | 0 | The study examines the pharmacodynamics (natriuretic efficiency) of furosemide in rats, using peanut oil (groundnut oil) only as a vehicle/solvent, not as the subject drug. |
| popPK | Juhel_2000 | irrelevant | 1 | 0 | The study measures postprandial lipid absorption (AUC) in rabbits fed peanut oil but does not report pharmacokinetic parameters (CL, V, ka) for peanut oil as a drug. |
| popPK | Kapron-Brás_1984 | irrelevant | 0 | 0 | The study investigates the teratogenic effects of retinoic acid on mouse embryos, with peanut oil used only as the vehicle, not as the subject of pharmacokinetic analysis. |
| popPK | Karanth_2004 | irrelevant | 0 | 0 | The study investigates the toxicology of organophosphorus insecticides (chlorpyrifos and methyl parathion) where peanut oil is used solely as a vehicle, not as the subject drug. |
| popPK | Ladosky_1984 | irrelevant | 0 | 0 | Peanut oil is used solely as a vehicle for hormone administration in an in-vitro pharmacodynamic study of uterine contraction in marsupials, with no pharmacokinetic data reported. |
| popPK | Lee_1985 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of vitamin A, with peanut oil serving only as the solvent/vehicle. |
| popPK | Li_2004 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of artemotil (beta-arteether), not peanut_oil; peanut oil is mentioned only as a vehicle/comparator context for a different drug. |
| popPK | Lima_2020 | irrelevant | 0 | 0 | Peanut oil is used only as an intramuscular vehicle (excipient) for the active drug nandrolone decanoate, and no pharmacokinetic parameters are reported for peanut oil itself. |
| popPK | Martín_2026 | irrelevant | 0 | 0 | The paper studies peanut protein hydrolysates (a food ingredient) for antioxidant and functional properties, not the pharmacokinetics of peanut oil as a drug. |
| popPK | McCormack_1978 | irrelevant | 0 | 0 | The study investigates the toxicological effects of polybrominated biphenyls (PBBs) on renal function and enzyme activity, using peanut oil only as a vehicle/comparator, not as the subject drug for PK analysis. |
| popPK | Meyer_1998 | irrelevant | 0 | 0 | Peanut oil is used solely as a vehicle/control agent for intraperitoneal injections, not as the subject drug for pharmacokinetic analysis. |
| popPK | Miah_2026 | irrelevant | 0 | 0 | The paper is a scoping review on dietary modifications of antihypertensive drugs, does not report pharmacokinetic parameters for peanut_oil, and explicitly excludes studies reporting only PK outcomes. |
| popPK | Michalek_1975 | irrelevant | 0 | 0 | The study investigates the effect of rapeseed oil on hexobarbital metabolism, with peanut oil serving only as a control diet, and does not report pharmacokinetic parameters for peanut oil itself. |
| popPK | Minto_1997 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of nandrolone esters, where peanut oil (arachis oil) is used merely as a vehicle/comparator for injection volume and site, not as the subject drug. |
| popPK | Narula_1995 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and imaging of a radiolabeled antibody fragment, not the pharmacokinetics of peanut oil, which is only used as a dietary component to induce atherosclerosis. |
| popPK | Nguyen_2025 | irrelevant | 0 | 0 | The study focuses on the bioproduction of prodigiosin using groundnut oil cake as a medium component and discusses the PK of prodigiosin, not peanut_oil. |
| popPK | Nippe_2013 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the drug drospirenone (DRSP) or ZK28, where peanut oil is used only as a formulation vehicle, not as the subject drug. |
| popPK | Oriowo_1980 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of estradiol esters (cypionate, valerate, benzoate), with peanut oil (arachis oil) serving only as the vehicle/comparator, not the subject drug. |
| popPK | Parilli-Moser_2022 | irrelevant | 0 | 0 | The study is a nutritional clinical trial evaluating cardiometabolic health outcomes of peanut/peanut butter consumption, not a pharmacokinetic study of peanut oil disposition. |
| PGx | Piazza_2022 | not_relevant | 0 | 0 | The paper investigates toxicology in fish and does not involve human pharmacogenomics, peanut oil as a drug, or PK/PD parameters. |
| popPK | Pickar_2015 | irrelevant | 0 | 0 | The study investigates 17β-estradiol and progesterone, where peanut oil is only mentioned as a formulation excipient that was omitted, not as the subject drug. |
| popPK | Putz_2001 | irrelevant | 0 | 0 | Peanut oil is used only as a vehicle for administering estradiol benzoate, not as the subject drug for pharmacokinetic analysis. |
| popPK | Redgrave_1977 | irrelevant | 0 | 0 | Peanut oil is used only as a dietary component in a rat model to induce hypercholesterolemia, not as the subject drug for pharmacokinetic parameter estimation. |
| popPK | Schultze_1976 | irrelevant | 0 | 0 | The study evaluates the therapeutic efficacy of a penicillin/novobiocin formulation where peanut oil is only the excipient vehicle, not the subject drug, and no PK parameters are reported. |
| popPK | Shayeganpour_2005 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of amiodarone in rats, where peanut oil is used only as a vehicle/comparator for cholesterol administration, not as the subject drug. |
| popPK | Shayeganpour_2008 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of amiodarone and its metabolite desethylamiodarone, using peanut oil only as a vehicle for cholesterol pretreatment, not as the subject drug. |
| popPK | Sheril_2009 | irrelevant | 0 | 0 | The study investigates cholesterol metabolism and lipid levels in rats fed diets containing groundnut oil, rather than the pharmacokinetic disposition of peanut oil as a drug. |
| popPK | Singh_2019 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the antibody-drug conjugate Trastuzumab-vc-MMAE, while peanut oil is mentioned only as a vehicle for estradiol administration in mice. |
| popPK | Singh_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of an antibody-drug conjugate (Trastuzumab-vc-MMAE) in mice, not peanut_oil. |
| popPK | Slevin_1984 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cytosine arabinoside (araC), with peanut oil (arachis oil) used only as a formulation vehicle/comparator, not as the subject drug. |
| popPK | Sridharan_2021 | irrelevant | 0 | 0 | The study is a network meta-analysis of clinical effectiveness for earwax removal, not a pharmacokinetic study, and does not report disposition parameters for peanut oil. |
| popPK | Stroehlein_2021 | irrelevant | 0 | 0 | The paper is a systematic review of vitamin D supplementation for COVID-19 and does not contain pharmacokinetic data for peanut oil. |
| popPK | Turner_2026 | irrelevant | 0 | 0 | Peanut oil is used as an inert vehicle/control for drug administration in a neurochemical study of dopamine release, not as the subject drug for PK analysis. |
| popPK | Vanhecke_2024 | irrelevant | 0 | 0 | The study focuses on the administration of tamoxifen in mice and does not investigate the pharmacokinetics of peanut oil. |
| popPK | Webster_2002 | irrelevant | 0 | 0 | The study examines the pharmacokinetics of platinum anticancer agents (Pt103, Pt109), where peanut oil is used only as an excipient/vehicle for administration. |
| popPK | Wei_2013 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of curcumin didecanoate using peanut oil merely as a formulation vehicle, not as the subject drug. |
| popPK | Zaidenberg_2009 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for trifluralin, which was administered in peanut oil as a vehicle, but peanut oil itself is not the subject of the PK modeling. |
| popPK | Zhang_1998 | irrelevant | 0 | 0 | This is an epidemiological case-control study investigating risk factors for cancer, not a pharmacokinetic study. |
| PGx | Zhu_2019 | not_relevant | 0 | 0 | The paper investigates the effect of Vitamin D3 on CYP3A11 activity and Midazolam pharmacokinetics in rats, not the pharmacogenomics of peanut oil (which is only mentioned as a vehicle for the control group). |
| popPK | de_2008 | irrelevant | 0 | 0 | The study evaluates the estrogenic potency of soy extracts using peanut oil (arachis oil) only as a vehicle, not as the subject of pharmacokinetic analysis. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpeanut_oil%5D&amp;body=Drug%3A%20peanut_oil%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_peanut_oil%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
