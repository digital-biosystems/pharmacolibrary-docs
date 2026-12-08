<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Isoxaflutole&quot;}]"></div>

# Isoxaflutole

- **generic name:** Isoxaflutole
- **T3DB:** [T3D3868](http://www.t3db.ca/toxins/T3D3868) · **PubChem:** [CID 84098](https://pubchem.ncbi.nlm.nih.gov/compound/84098)
- **groups:** approved, withdrawn

## About

Isoxaflutole is an isoxazole herbicide that is approved for use on field corn. It demonstrates developmental toxicity and has been classified as a Group B2 carcinogen (probable human carcinogen).

- **Category:** Synthetic Toxin, Pesticide
- **Sources and uses:** This is a man-made compound that is used as a pesticide.
- **Carcinogenicity:** Not listed by IARC.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3868">T3DB T3D3868</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 141112-29-0</small></p>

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
| 2026-12-07 14:29 | 27:05 | 0/0/0 | 0/0/0 | 0/0/0 | 579,894/13,899 | einfracz / qwen3.8-27b | 24 | 5/19 | 24/0 | 0 |

## Coverage

- **PubMed hits:** 103 matched, 86 returned
- **screened:** 16  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_4 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Bovenzi_1999.pdf` | Bovenzi M, [The hand-arm vibration syndrome: (I) t…, La Medicina del lavoro (1999) | pd | 5 |  | [10522106](https://www.ncbi.nlm.nih.gov/pubmed/10522106) | metadata signals extractable PD data (exposure-response) |
| `Chambers_2010.pdf` | Chambers DB, Thoron and decay products, beyond UNSCE…, Radiation protection dosime… (2010) | pd | 5 | [10.1093/rpd/ncq224](https://doi.org/10.1093/rpd/ncq224) | [20966204](https://www.ncbi.nlm.nih.gov/pubmed/20966204) | metadata signals extractable PD data (exposure-response) |
| `Gemne_1994.pdf` | Gemne G, Where is the research frontier for hand…, Scandinavian journal of wor… (1994) | pd | 5 |  | [7846497](https://www.ncbi.nlm.nih.gov/pubmed/7846497) | metadata signals extractable PD data (exposure-response) |
| `Hackert_2012.pdf` | Hackert VH et al., Q fever: single-point source outbreak w…, Clinical infectious disease… (2012) | pd | 5 | [10.1093/cid/cis734](https://doi.org/10.1093/cid/cis734) | [22918992](https://www.ncbi.nlm.nih.gov/pubmed/22918992) | metadata signals extractable PD data (exposure-response) |

<sub>queue written 2026-12-07 14:28 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abutaha_2015 | irrelevant | 0 | 0 | The paper studies the antiproliferative activity of Withania somnifera and contains no data, parameters, or mention of isoxaflutole. |
| PGx | Adewuyi_2021 | not_relevant | 0 | 0 | The paper investigates the genetic links between endometriosis and depression using GWAS and does not mention the herbicide isoxaflutole or any pharmacokinetic/pharmacodynamic parameters. |
| popPK | Aguilar_2017 | irrelevant | 0 | 0 | The paper concerns the carcinogenicity of sucralose in mice and does not contain any data for isoxaflutole. |
| popPK | Alcala_2020 | irrelevant | 0 | 0 | The paper is a legal/trade review of WTO SPS measures and contains no toxicokinetic data for isoxaflutole. |
| popPK | Andreassen_2026 | irrelevant | 0 | 0 | The paper is an EFSA opinion on dietary exposure to the food additive glycolipids (E 246) and does not contain any toxicokinetic parameters for isoxaflutole. |
| popPK | Bourbour_2019 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Bovenzi_1998 | irrelevant | 0 | 0 | The paper is an epidemiological review of hand-arm vibration syndrome and contains no information regarding the substance isoxaflutole or its toxicokinetics. |
| popPK | Bovenzi_1999 | irrelevant | 0 | 0 | The paper is an epidemiological review of hand-arm vibration syndrome and contains no toxicokinetic parameters for isoxaflutole. |
| popPK | Brambilla_2015 | irrelevant | 0 | 0 | The paper focuses on PFOS contamination and risk assessment, not on the toxicokinetics of isoxaflutole. |
| popPK | Cao_2023 | irrelevant | 0 | 0 | The paper is a food safety study analyzing pesticide residues in corn and assessing dietary risk; it does not report any toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for isoxaflutole in humans or animals. |
| PGx | Casals-Sendra_2026 | not_relevant | 0 | 0 | The paper discusses the treatment of Neurofibromatosis type 2 (NF2) using antisense gene therapy and does not mention isoxaflutole or any pharmacokinetic/pharmacodynamic data. |
| popPK | Castle_2025 | irrelevant | 0 | 0 | The paper is an EFSA opinion on the safety of sorbitan monostearate (E 491) and does not contain any toxicokinetic data for isoxaflutole. |
| popPK | Chambers_2010 | irrelevant | 0 | 0 | The paper discusses thoron and radon radioactivity and is unrelated to the toxicokinetics of isoxaflutole. |
| popPK | Chen_2020 | irrelevant | 0 | 0 | The paper focuses on virus inactivation by polysorbate 80 and makes no mention of isoxaflutole or its toxicokinetic parameters. |
| popPK | Chew_2022 | irrelevant | 0 | 0 | The paper is a clinical study on atrial fibrillation burden and cardiovascular outcomes, containing no toxicokinetic data for isoxaflutole. |
| PGx | Choudhury_2023 | not_relevant | 0 | 0 | The paper discusses DNA methylation subgroups in meningiomas and has no relation to isoxaflutole pharmacokinetics or pharmacodynamics. |
| popPK | Chung_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for the novel drug candidate PRG-N-01, not for the substance isoxaflutole. |
| popPK | Ciffroy_2016 | irrelevant | 0 | 0 | The paper describes a general exposure modelling tool (MERLIN-Expo) and does not report quantitative toxicokinetic parameters specific to isoxaflutole. |
| popPK | Edyvane_2004 | irrelevant | 0 | 0 | The paper is a study on marine litter monitoring in Australia and does not contain any toxicokinetic data or parameters for isoxaflutole. |
| popPK | English_2012 | irrelevant | 0 | 0 | The paper focuses on the risk assessment of o-toluidine, not isoxaflutole, and provides no toxicokinetic parameters for the target substance. |
| popPK | Eriksson_2024 | irrelevant | 0 | 0 | The paper investigates the toxicokinetics of Benzotriazole Ultraviolet Stabilizer 327 (UV-327) in rainbow trout, not isoxaflutole. |
| popPK | Femi-Oloye_2023 | irrelevant | 0 | 0 | The paper focuses on the sorption and toxicity of cyprosulfamide, with isoxaflutole mentioned only as a co-exposure context, and contains no kinetic parameters for isoxaflutole. |
| popPK | Fierens_2016 | irrelevant | 0 | 0 | The paper focuses on lead (Pb) exposure modeling and biomonitoring in children, with no mention or data for isoxaflutole. |
| popPK | Garcia-Alonso_2006 | irrelevant | 0 | 0 | The paper is a review of risk assessment methodologies for genetically modified plants and contains no toxicokinetic parameters or quantitative data for isoxaflutole. |
| popPK | Gemne_1994 | irrelevant | 0 | 0 | The paper is a review on hand-arm vibration research and does not contain any data or parameters for isoxaflutole. |
| popPK | Gemne_1996 | irrelevant | 0 | 0 | The paper discusses vibration-induced white finger risk prediction models and does not mention isoxaflutole or any toxicokinetic parameters. |
| popPK | Giubilato_2016 | irrelevant | 0 | 0 | no_text gate: only 141 chars of text extracted (&lt; 400) |
| popPK | Giubilato_2025 | irrelevant | 0 | 0 | The paper focuses on lead (Pb) exposure modeling in children and does not contain any data for isoxaflutole. |
| popPK | Giulivo_2018 | irrelevant | 0 | 0 | The paper focuses on PBDEs (specifically BDE-47) in the Adige River and contains no data for isoxaflutole. |
| popPK | Göen_2011 | irrelevant | 0 | 0 | The paper focuses on phthalate exposure in humans and does not mention isoxaflutole or provide kinetic parameters for it. |
| popPK | Hackert_2012 | irrelevant | 0 | 0 | The paper reports on a Q fever outbreak and serological attack rates, containing no toxicokinetic parameters for isoxaflutole. |
| popPK | Harris_2004 | irrelevant | 0 | 0 | The paper focuses on dietary exposure assessment for glyphosate and does not report any toxicokinetic parameters for isoxaflutole. |
| PGx | Kingsbury_2027 | not_relevant | 0 | 0 | The paper focuses on Campylobacter control in poultry sheds and has no relation to isoxaflutole or pharmacogenomics. |
| popPK | Klaschka_2009 | irrelevant | 0 | 0 | The paper is a review on test systems for the infochemical effect in aquatic organisms and does not report any toxicokinetic parameters for isoxaflutole. |
| popPK | Knacker_1995 | irrelevant | 0 | 0 | The paper is an ecological toxicity study focusing on aquatic endpoints (fish, Daphnia, algae) and does not report toxicokinetic parameters for isoxaflutole. |
| popPK | Kramer_2019 | irrelevant | 0 | 0 | The paper is a review of food additive safety evaluations and adverse outcome pathways; isoxaflutole is not mentioned, and no kinetic parameters for it are reported. |
| popPK | Lechat_2015 | irrelevant | 0 | 0 | The paper describes the structure of the Summary of Product Characteristics (SPC) for medicines and does not contain data on isoxaflutole. |
| popPK | Lee_2004 | irrelevant | 0 | 0 | The paper focuses on protein-protein interactions (MAP and merlin) and cell biology, containing no toxicokinetic parameters for isoxaflutole. |
| popPK | Lee_2024 | irrelevant | 0 | 0 | The paper reports on cardiac differentiation mechanisms in human stem cells and does not mention isoxaflutole. |
| popPK | Leng_2024 | irrelevant | 0 | 0 | The paper reports the discovery of new herbicides via virtual screening and in vivo herbicidal activity comparisons, but contains no quantitative toxicokinetic parameters (half-life, clearance, etc.) for isoxaflutole. |
| popPK | Liao_2023 | irrelevant | 0 | 0 | The paper is a review of chlorinated paraffins and contains no data for isoxaflutole. |
| popPK | Lin_2026 | irrelevant | 0 | 0 | The paper reports static residue concentrations in pangolin scales as a biomonitoring matrix, without providing any toxicokinetic parameters such as half-life, clearance, or rate constants for isoxaflutole. |
| popPK | Lu_2020 | irrelevant | 2 | 1 | The paper reports dose-response resistance factors and metabolism speed-up ratios in plants, but lacks quantitative kinetic parameters (e.g., half-life, clearance) for animals or humans. |
| PGx | Lu_2020 | not_relevant | 0 | 0 | The paper discusses herbicide resistance in wild radish weeds, not a human pharmacogenomic effect on the PK/PD of isoxaflutole. |
| popPK | Maitra_2006 | irrelevant | 0 | 0 | The paper discusses Drosophila cell signaling and tumor suppressors, with no mention of the substance isoxaflutole or any toxicokinetic parameters. |
| popPK | Mak_2019 | irrelevant | 0 | 0 | The paper reports pharmacokinetic data for GSK2256098 and trametinib, not isoxaflutole. |
| PGx | Manetti_2012 | not_relevant | 0 | 0 | The paper focuses on protein structure (merlin) and cellular localization, unrelated to the pharmacology of isoxaflutole. |
| popPK | Massanella_2021 | irrelevant | 0 | 0 | The paper reports kinetic parameters for HIV reservoir decay in humans, not for the substance isoxaflutole. |
| popPK | Mesnage_2018 | irrelevant | 1 | 0 | The paper is an in vitro transcriptomics study reporting gene expression changes and pathway enrichment, containing no quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients for isoxaflutole. |
| popPK | Mortensen_2017 | irrelevant | 0 | 0 | The paper is an EFSA safety assessment of food additive specifications for ethylene glycol and diethylene glycol impurities in PVA-PEG graft co-polymer and contains no kinetic data for isoxaflutole. |
| PGx | Nigim_2016 | not_relevant | 0 | 0 | The paper investigates an oncolytic virus for meningioma and does not mention isoxaflutole or any pharmacogenomic effects on its PK/PD. |
| PGx | Ning_2026 | not_relevant | 0 | 0 | The paper investigates MDM2 inhibitors in mesothelioma, not the drug isoxaflutole. |
| popPK | Parente_2004 | irrelevant | 0 | 0 | The paper is a review of Annexin 1's anti-inflammatory properties and contains no kinetic parameters for isoxaflutole. |
| popPK | Pirow_2024 | irrelevant | 0 | 0 | The paper focuses on di-n-hexyl phthalate (DnHexP) and its metabolite, not isoxaflutole. |
| popPK | Radomyski_2016 | irrelevant | 0 | 0 | The paper models exposure to PCB 126 and 2,3,7,8-TCDD, not isoxaflutole. |
| popPK | SMITH_1962 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | San_1989 | irrelevant | 0 | 0 | The paper is a clinical staging study for multiple myeloma and contains no toxicokinetic parameters for isoxaflutole. |
| popPK | Seirafian_2014 | irrelevant | 0 | 0 | The paper investigates human cytomegalovirus infection and apoptosis mechanisms, containing no data or mention of the substance isoxaflutole. |
| popPK | Silano_2020 | irrelevant | 0 | 0 | The paper is a regulatory review and priority setting exercise for food contact materials and does not report any toxicokinetic parameters for isoxaflutole or any other specific substance. |
| popPK | Sonne_2023 | irrelevant | 0 | 0 | The paper is a policy opinion on PFAS regulation and does not report any toxicokinetic parameters for isoxaflutole. |
| popPK | Soria_2016 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of GSK2256098, a focal adhesion kinase inhibitor, and does not contain any data or parameters for isoxaflutole. |
| popPK | Tang_2021 | irrelevant | 0 | 0 | The paper concerns TEAD inhibitors for mesothelioma and does not involve isoxaflutole. |
| popPK | Tard_2017 | irrelevant | 0 | 0 | The paper is an exposure assessment for annatto (bixin/norbixin) and does not contain any kinetic parameters for isoxaflutole. |
| popPK | Teicher_1984 | irrelevant | 0 | 0 | The paper studies perfluorochemical emulsions in mice and does not report any data for isoxaflutole. |
| popPK | Tranfo_2018 | irrelevant | 0 | 0 | The paper investigates urinary phthalate metabolites in humans and does not mention or report data for isoxaflutole. |
| popPK | Tsai_2009 | irrelevant | 0 | 0 | The paper focuses on perfluoro-n-alkanes and their environmental hazards, with no mention or data regarding isoxaflutole. |
| popPK | Vaidya_2010 | irrelevant | 0 | 0 | The paper studies Von Willebrand Factor polymorphisms and does not mention isoxaflutole. |
| popPK | Van_2016 | irrelevant | 0 | 0 | The paper focuses on inorganic arsenic exposure modeling and does not contain data for isoxaflutole. |
| popPK | Vergaray_2022 | irrelevant | 0 | 0 | The paper reports toxicological potency (LD50) for isoxaflutole but does not provide any quantitative toxicokinetic parameters such as half-life, clearance, or absorption rates. |
| popPK | Verhaar_1994 | irrelevant | 0 | 0 | The paper focuses on QSARs for aquatic toxicity and risk management of existing chemicals, with no specific kinetic data or parameters reported for isoxaflutole. |
| PGx | Vitte_2026 | not_relevant | 0 | 0 | The paper discusses a mouse model for neurofibromatosis type 2 and merlin restoration; it does not mention isoxaflutole or its pharmacokinetics/pharmacodynamics. |
| popPK | Walsh_2011 | irrelevant | 0 | 0 | The paper focuses on radiation epidemiology and leukaemia risk models in A-bomb survivors, containing no data or parameters for isoxaflutole. |
| popPK | Weiler_2022 | irrelevant | 0 | 0 | The paper concerns herpes simplex virus biology and does not contain any toxicokinetic data for isoxaflutole. |
| popPK | Wollin_2023 | irrelevant | 0 | 0 | The paper is a review on PFASs and does not mention isoxaflutole, a herbicide, nor does it provide kinetic parameters for it. |
| popPK | Xie_2016 | irrelevant | 0 | 0 | The paper focuses on noise-induced hearing loss and contains no mention or data for isoxaflutole. |
| popPK | Younes_2018 | irrelevant | 0 | 0 | The paper reports toxicokinetic parameters for propane-1,2-diol, not isoxaflutole. |
| popPK | Younes_2018_2 | irrelevant | 0 | 0 | The paper concerns the exposure assessment of rosemary extract (E 392) and contains no data for isoxaflutole. |
| popPK | Younes_2019 | irrelevant | 0 | 0 | The paper concerns the toxicokinetics and safety assessment of benzyl alcohol, not isoxaflutole. |
| popPK | Younes_2020 | irrelevant | 0 | 0 | The paper evaluates hydrogenated poly-1-decene (E 907), not isoxaflutole, and contains no data for the target substance. |
| popPK | unknown_2015 | irrelevant | 0 | 0 | The paper focuses on the exposure assessment of Quinoline Yellow (E 104), not isoxaflutole, and contains no toxicokinetic parameters. |
| popPK | van_2022 | irrelevant | 0 | 0 | The paper focuses on software development for IVDR compliance and mentions tacrolimus pharmacokinetics as a use case, but contains no data or parameters for isoxaflutole. |
| PGx | van_2022 | not_relevant | 0 | 0 | The paper discusses IVDR software compliance guidelines and does not report any pharmacogenomic effects on isoxaflutole pharmacokinetics or pharmacodynamics. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bisoxaflutole%5D&amp;body=Drug%3A%20isoxaflutole%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_isoxaflutole%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
