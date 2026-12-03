<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;B05X&quot;,&quot;href&quot;:&quot;atc/B05X.md&quot;},{&quot;label&quot;:&quot;alanyl glutamine&quot;}]"></div>

# alanyl glutamine

- **generic name:** alanyl glutamine
- **ATC codes:** `B05XB02`
- **DrugBank:** [DB11876](https://go.drugbank.com/drugs/DB11876) · **PubChem:** [CID 123935](https://pubchem.ncbi.nlm.nih.gov/compound/123935)
- **molar mass:** 217.225 g/mol (C8H15N3O4) — DrugBank
- **groups:** investigational

## About

Alanyl glutamine is a dipeptide amino acid additive used in parenteral nutrition and dietary supplementation. It is administered intravenously as a solution or concentrate. The drug is currently considered investigational.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q27144111](https://www.wikidata.org/wiki/Q27144111), [Wikipedia](https://en.wikipedia.org/wiki/Alanyl-glutamine?oldid=1328869076) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Albers_1988_reference](drugs/drug_alanyl_glutamine/AlanylGlutamine_Albers1988_reference.md) | — | 1-compartment (no model) | 0 | Albers S et al., Availability of amino acids supplied in…, Clinical science (London, E… (1988) | [10.1042/cs0750463](https://doi.org/10.1042/cs0750463) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated (param-derived)</span></td><td>A model built from values the paper reported (a non-compartmental analysis, a review's typical values), not one it fitted: it runs and no check contradicts it, but it is not the paper's model. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-05 23:42 | 2:26 | 0/1/0 | 0/0/0 | 0/0/0 | 90,816/2,500 | ollama / qwen3.8:27b-mtp-q8_0 | 20 | 1/19 | 16/4 | 0 |

## Coverage

- **PubMed hits:** 29 matched, 27 returned
- **screened:** 7  ·  **relevant:** 7
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_7 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Albers_1988.pdf` | Albers S et al., Availability of amino acids supplied in…, Clinical science (London, E… (1988) | popPK | 9 | [10.1042/cs0750463](https://doi.org/10.1042/cs0750463) | [3254762](https://pubmed.ncbi.nlm.nih.gov/3254762) | The study reports quantitative PK parameters (half-life and volume of distribution) for alanyl-glutamine in humans, with specific numeric values provided in the abstract. |
| `Albers_1989.pdf` | Albers S et al., Availability of amino acids supplied by…, Clinical science (London, E… (1989) | popPK | 9 | [10.1042/cs0760643](https://doi.org/10.1042/cs0760643) | [2736882](https://pubmed.ncbi.nlm.nih.gov/2736882) | The study reports quantitative metabolic clearance rates and total body plasma clearances for alanyl-glutamine in humans. |
| `Berg_2005.pdf` | Berg A et al., Elimination kinetics of L-alanyl-L-glut…, Amino acids (2005) | popPK | 9 | [10.1007/s00726-005-0230-9](https://doi.org/10.1007/s00726-005-0230-9) | [16049639](https://pubmed.ncbi.nlm.nih.gov/16049639) | The study reports quantitative PK parameters (half-life and distribution volume) for alanyl-glutamine in humans. |
| `Hübl_1989.pdf` | Hübl W et al., Influence of molecular structure and pl…, Metabolism: clinical and ex… (1989) | popPK | 9 | [10.1016/0026-0495(89)90143-1](https://doi.org/10.1016/0026-0495(89)90143-1) | [2761422](https://pubmed.ncbi.nlm.nih.gov/2761422) | The study reports quantitative pharmacokinetic parameters (clearance and half-life) for alanyl-glutamine in humans. |
| `Hübl_1994.pdf` | Hübl W et al., Importance of liver and kidney for the…, Metabolism: clinical and ex… (1994) | popPK | 9 | [10.1016/0026-0495(94)90051-5](https://doi.org/10.1016/0026-0495(94)90051-5) | [8084285](https://pubmed.ncbi.nlm.nih.gov/8084285) | The study reports quantitative clearance values for alanyl-glutamine in humans, with specific numeric data provided in the abstract. |
| `Klassen_2000.pdf` | Klassen P et al., The pharmacokinetic responses of humans…, The Journal of nutrition (2000) | popPK | 8 | [10.1093/jn/130.2.177](https://doi.org/10.1093/jn/130.2.177) | [10720166](https://pubmed.ncbi.nlm.nih.gov/10720166) | The study reports quantitative pharmacokinetic parameters (peak plasma concentrations and AUC) for the metabolites (glutamine and alanine) resulting from the administration of alanyl-glutamine in humans. |
| `Lochs_1990.pdf` | Lochs H et al., Splanchnic, renal, and muscle clearance…, Metabolism: clinical and ex… (1990) | popPK | 8 | [10.1016/0026-0495(90)90128-y](https://doi.org/10.1016/0026-0495(90)90128-y) | [2377079](https://pubmed.ncbi.nlm.nih.gov/2377079) | The study reports quantitative organ-specific clearance values (kidney, splanchnic, muscle) for alanylglutamine in humans. |

<sub>queue written 2026-10-05 23:41 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abumrad_1989 | irrelevant | 2 | 0 | The study is a metabolic balance study in dogs that reports organ uptake and urinary excretion percentages, but does not provide quantitative pharmacokinetic parameters (CL, V, ka, t1/2) for alanyl-glutamine. |
| popPK | Adibi_1977 | irrelevant | 0 | 0 | The study investigates glycyl-leucine, glycylglycine, and glycylsarcosine, not alanyl-glutamine. |
| popPK | Arakawa_2014 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of L-phenylalanyl-Ψ[CS-N]-L-alanine (Phe-Ψ-Ala), not alanyl_glutamine. |
| popPK | Beffinger_2025 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of IL-12Fc fusion proteins in mice, not alanyl_glutamine. |
| PD | Beffinger_2025 | not_relevant | 0 | 0 | The paper focuses on the pharmacokinetics (PK) and efficacy of an IL-12Fc fusion protein, not alanyl glutamine, and does not report any pharmacodynamic (PD) parameters for alanyl glutamine. |
| popPK | Bolleddula_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and catabolism of the antibody-drug conjugate TAK-164, not alanyl_glutamine. |
| popPK | Boyko_2007 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of GB-115 (N-phenylhexanoylglycyltryptophan), not alanyl_glutamine. |
| popPK | Cheadle_1986 | irrelevant | 0 | 0 | The paper studies muramyl dipeptide and lead acetate in mice, not alanyl_glutamine, and reports no pharmacokinetic parameters for the target drug. |
| popPK | Cheng_2026 | irrelevant | 0 | 0 | The paper is a mechanistic study on ER remodeling and bacterial infection, unrelated to the pharmacokinetics of alanyl_glutamine. |
| popPK | Chua_2022 | irrelevant | 0 | 0 | The paper is a review on autophagy and ALS pathogenesis and does not contain any pharmacokinetic data or parameters for alanyl_glutamine. |
| popPK | Cornely_2021 | irrelevant | 0 | 0 | no_text gate: only 181 chars of text extracted (&lt; 400) |
| PD | Cornely_2021 | not_relevant | 0 | 0 | The text is a conference program header and contains no pharmacodynamic data, models, or parameters for alanyl glutamine. |
| popPK | DAngelo_1994 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of pidotimod, not alanyl_glutamine. |
| popPK | Duverne_1992 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of cefixime and D-xylose, not alanyl_glutamine. |
| popPK | Ferrari_2026 | irrelevant | 0 | 0 | The paper investigates VCP modulation in C9orf72 ALS/FTD models and does not involve the drug alanyl_glutamine or report any pharmacokinetic parameters. |
| popPK | Fogler_1985 | irrelevant | 0 | 0 | The study investigates muramyl dipeptide and muramyl tripeptide phosphatidylethanolamine, not alanyl_glutamine. |
| popPK | Geißen_2025 | irrelevant | 0 | 0 | The paper describes an in-vitro enzyme-prodrug system for AMS and doxorubicin, not a pharmacokinetic study of alanyl_glutamine. |
| popPK | Gupta_2016 | irrelevant | 0 | 0 | The paper is a bioinformatics study on predicting proinflammatory epitopes and contains no pharmacokinetic data for alanyl_glutamine. |
| popPK | Hou_2013 | irrelevant | 0 | 0 | The study is an immunological investigation of alanyl-glutamine's effect on lung injury resolution in mice and does not report any pharmacokinetic parameters. |
| popPK | Katkar_2025 | irrelevant | 0 | 0 | The paper is an immunology study on macrophages and NOD2 signaling in colitis, with no pharmacokinetic data for alanyl_glutamine. |
| popPK | Kaur_2026 | irrelevant | 0 | 0 | The paper is a review of ALS pathogenesis and does not contain any pharmacokinetic data for alanyl_glutamine. |
| popPK | Kee_1994 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of various dipeptides (including AlaGln) in rats, but does not study alanyl_glutamine (AlaGln is a different dipeptide). |
| popPK | Lall_2021 | irrelevant | 0 | 0 | The paper is a neurobiology study on C9orf72 deficiency and microglial function, unrelated to the pharmacokinetics of alanyl_glutamine. |
| popPK | Lee_2000 | irrelevant | 0 | 0 | The paper is a review of membrane transporters (specifically PepT1) and does not report pharmacokinetic parameters for alanyl_glutamine. |
| popPK | Li_2025 | irrelevant | 0 | 0 | The paper investigates the molecular mechanisms of poly(GR) clearance in ALS/FTD and does not involve the drug alanyl_glutamine or report any pharmacokinetic parameters. |
| popPK | Long_2025 | irrelevant | 0 | 0 | The study focuses on antibody-drug conjugates (ADCs) with MMAE payloads, not alanyl_glutamine. |
| popPK | Lu_2019 | irrelevant | 0 | 0 | The paper investigates protein quality control mechanisms in ALS/FTD models and does not involve the drug alanyl_glutamine or report any pharmacokinetic parameters for it. |
| popPK | MacDougall_2004 | irrelevant | 0 | 0 | The paper discusses the pharmacokinetics of valaciclovir, not alanyl_glutamine. |
| popPK | Maddur_2020 | irrelevant | 0 | 0 | The paper investigates the structural biology and binding affinity of staphylocoagulase to prothrombin, which is unrelated to the pharmacokinetics of alanyl_glutamine. |
| popPK | Matilla_2000 | irrelevant | 0 | 0 | The study investigates the effects of alanyl glutamine on liver antioxidant and detoxication systems (mechanistic/toxicology) rather than reporting pharmacokinetic disposition parameters like clearance or volume of distribution. |
| popPK | Mohammad_2019 | irrelevant | 2 | 0 | The study focuses on the mechanism of citrulline generation (a metabolite/product) rather than the pharmacokinetic disposition parameters (CL, V, ka) of alanyl-glutamine itself, and no specific PK values for the parent drug are provided. |
| popPK | Momin_2022 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of IL-2 fusion proteins in mice, not alanyl_glutamine. |
| popPK | Moore_2020 | irrelevant | 0 | 0 | The paper is a clinical trial assessing the efficacy of alanyl-glutamine on gut integrity and growth, not a pharmacokinetic study, and contains no PK parameters. |
| popPK | Naglah_2021 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on the synthesis and biological activity of novel peptide derivatives, not a pharmacokinetic study of alanyl_glutamine. |
| popPK | Nahata_1995 | irrelevant | 0 | 0 | no_text gate: only 119 chars of text extracted (&lt; 400) |
| PD | Nahata_1995 | not_relevant | 0 | 0 | The provided text is a generic description of a conference abstract collection and does not contain specific data, models, or parameters for alanyl glutamine. |
| popPK | Obrador_2026 | irrelevant | 0 | 0 | The paper is a review of radiomitigators for radiation injury and does not contain any pharmacokinetic data for alanyl_glutamine. |
| PD | Obrador_2026 | not_relevant | 0 | 0 | The text is a general review of radiomitigators and does not contain any specific pharmacodynamic or exposure-response data for alanyl glutamine. |
| popPK | Ortiz_2004 | irrelevant | 0 | 0 | The study assesses the effects of alanyl-glutamine supplementation on antioxidant systems and hepatic detoxification (antipyrine clearance) in rats, but does not report pharmacokinetic parameters (CL, V, ka, etc.) for alanyl-glutamine itself. |
| popPK | Papadopoulou_2025 | irrelevant | 0 | 0 | The paper is a review on marine bioactives for cosmetics and does not contain any pharmacokinetic data for alanyl_glutamine. |
| PD | Papadopoulou_2025 | not_relevant | 0 | 0 | The paper is a review on marine bioactives for cosmetics and does not contain any pharmacodynamic or exposure-response data for alanyl glutamine. |
| popPK | Perazzo_2016 | irrelevant | 0 | 0 | The paper is a review of the endogenous dipeptide kyotorphin and its derivatives, and does not contain any pharmacokinetic data for alanyl_glutamine. |
| popPK | Rathmacher_1998 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of 3-methylhistidine (a marker for muscle protein breakdown), not alanyl_glutamine. |
| popPK | Raza_2022 | irrelevant | 0 | 0 | The study investigates a glutathione analogue (psi-GSH) and its dipeptide precursor, not alanyl_glutamine, and does not report PK parameters for the target drug. |
| popPK | Sahoo_2026 | irrelevant | 0 | 0 | The paper is a mechanistic study on RNA aggregation and neurodegeneration, not a pharmacokinetic study of alanyl_glutamine. |
| popPK | Sakuma_1984 | irrelevant | 0 | 0 | The paper studies the immunological effects of muramyl dipeptide (MDP), not the pharmacokinetics of alanyl_glutamine. |
| popPK | Schmelter_2023 | irrelevant | 0 | 0 | The paper is a proteomic study on glaucoma neuroprotection using a CDR1 peptide and does not report pharmacokinetic parameters for alanyl glutamine, which is only mentioned as a component of the culture medium. |
| popPK | Schuette_1994 | irrelevant | 0 | 0 | The study investigates the bioavailability of magnesium diglycinate and magnesium oxide, not alanyl_glutamine. |
| popPK | Shi_2008 | irrelevant | 0 | 0 | The paper studies a radiolabeled bombesin analog for imaging, not the pharmacokinetics of alanyl_glutamine. |
| popPK | Shi_2018 | irrelevant | 0 | 0 | The paper is a mechanistic study on C9ORF72 in ALS/FTD and does not report pharmacokinetic parameters for alanyl_glutamine. |
| popPK | Shu_2023 | irrelevant | 0 | 0 | The paper is a mechanistic study on neurodegeneration (ALS/FTD) and does not involve the drug alanyl_glutamine or pharmacokinetic parameters. |
| popPK | Steinmetz_1998 | irrelevant | 0 | 0 | The paper describes the molecular cloning and characterization of apolipoprotein AIV in chickens and contains no pharmacokinetic data for alanyl_glutamine. |
| popPK | Stellato_1988 | irrelevant | 0 | 0 | The study investigates muramyl dipeptide (MDP) and bacterial clearance in rats, not the pharmacokinetics of alanyl_glutamine. |
| popPK | Teitelbaum_2026 | irrelevant | 0 | 0 | The paper is a review of peritoneal membrane physiology and preservation strategies, mentioning alanyl-glutamine only as a potential additive without reporting any pharmacokinetic parameters. |
| popPK | Walder_1991 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of adamantylamide dipeptide (AdDP) in mice, not alanyl_glutamine. |
| popPK | Wang_2012 | irrelevant | 0 | 0 | The study focuses on saquinavir prodrugs and does not involve alanyl_glutamine. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of disitamab vedotin and MMAE, not alanyl_glutamine. |
| popPK | Webster_2025 | irrelevant | 0 | 0 | The paper investigates RuvBL1/2 and C9orf72-related dipeptide repeat proteins in ALS/FTD models and does not study the pharmacokinetics of alanyl_glutamine. |
| PGx | Wei_2026 | not_relevant | 0 | 0 | The paper describes the enzymatic synthesis and optimization of alanyl-glutamine production, not the pharmacokinetics or pharmacodynamics of the compound in humans or animals. |
| popPK | Weryński_2006 | irrelevant | 0 | 0 | The study investigates peritoneal dialysis solutions containing various amino acids and dipeptides, but does not report pharmacokinetic parameters for the specific drug alanyl_glutamine. |
| popPK | Weston_2024 | irrelevant | 0 | 0 | The study investigates mammary amino acid metabolism in dairy cows using individual amino acids (Ala, Gln, Gly) rather than the dipeptide alanyl-glutamine, and does not report pharmacokinetic parameters. |
| popPK | Williams_1994 | irrelevant | 0 | 0 | The paper studies an oxytocin antagonist (L-368,899), not alanyl_glutamine. |
| popPK | Wu_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of a CAQK peptide-PEG conjugate in a mouse model of TBI, not the drug alanyl_glutamine. |
| popPK | Xu_2013 | irrelevant | 0 | 0 | The study focuses on entecavir as the subject drug and JBP485 as a co-administered agent, not alanyl_glutamine. |
| popPK | Yip_2021 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of polatuzumab vedotin and MMAE, not alanyl_glutamine. |
| popPK | Yuan_2023 | irrelevant | 0 | 0 | The paper studies the topical delivery of curcumin using nanostructured lipid carriers and does not involve alanyl_glutamine or report any pharmacokinetic parameters for it. |
| popPK | Zhu_2020 | irrelevant | 0 | 0 | The paper describes the metabolic engineering of E. coli for the biosynthesis of alanyl-glutamine, not a pharmacokinetic study of the drug. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Balanyl_glutamine%5D&amp;body=Drug%3A%20alanyl_glutamine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_alanyl_glutamine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-05 23:41 UTC</sub>
