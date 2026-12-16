<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Monophosphoryl lipid A&quot;}]"></div>

# Monophosphoryl lipid A

- **generic name:** Monophosphoryl lipid A
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB19290](https://go.drugbank.com/drugs/DB19290) · **PubChem:** none

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Michelet_2021_reference](drugs/drug_monophosphoryl_lipid_a/MonophosphorylLipidA_Michelet2021_reference.md) | — | 1-compartment (no model) | 0 | Michelet R et al., The Use of Translational Modelling and…, Pharmaceutics (2021) | [10.3390/pharmaceutics13050601](https://doi.org/10.3390/pharmaceutics13050601) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span> | [Franck_2021_Bacteria_lung](drugs/drug_monophosphoryl_lipid_a/pd_Franck_2021_Bacteria_lung.md) | bacterial numbers in lung ← monophosphoryl lipid A · disease-progression model | — | Franck S et al., A Model-Based Pharmacokinetic/Pharmacod…, Pharmaceutics (2021) | [10.3390/pharmaceutics13040469](https://doi.org/10.3390/pharmaceutics13040469) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span> | [Franck_2021_Bacteria_spleen](drugs/drug_monophosphoryl_lipid_a/pd_Franck_2021_Bacteria_spleen.md) | bacterial numbers in spleen ← monophosphoryl lipid A · disease-progression model | — | Franck S et al., A Model-Based Pharmacokinetic/Pharmacod…, Pharmaceutics (2021) | [10.3390/pharmaceutics13040469](https://doi.org/10.3390/pharmaceutics13040469) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Rellstab_1989_O2_H2O2](drugs/drug_monophosphoryl_lipid_a/pd_Rellstab_1989_O2_H2O2.md) | amount of O2- and H2O2 secreted ← monophosphoryl_lipid_a · inhibition effect | — | Rellstab P et al., Endotoxin suppresses the generation of…, Journal of immunology (Balt… (1989) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span> | [Franck_2021_TTE](drugs/drug_monophosphoryl_lipid_a/pd_Franck_2021_TTE.md) | survival ← monophosphoryl lipid A · time-to-event model | — | Franck S et al., A Model-Based Pharmacokinetic/Pharmacod…, Pharmaceutics (2021) | [10.3390/pharmaceutics13040469](https://doi.org/10.3390/pharmaceutics13040469) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 12:33 | 10:19 | 0/1/0 | 4/0/0 | 0/0/0 | 498,073/25,604 | einfracz / qwen3.8-27b | 11 | 11/0 | 11/0 | 0 |

## Coverage

- **PubMed hits:** 153 matched, 130 returned
- **screened:** 11  ·  **relevant:** 0
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Rellstab_1989.pdf` | Rellstab P et al., Endotoxin suppresses the generation of…, Journal of immunology (Balt… (1989) | pd | 5 |  | [2539412](https://www.ncbi.nlm.nih.gov/pubmed/2539412) | metadata signals extractable PD data (EC50) |
| `Inglefield_2022.pdf` | Inglefield J et al., Use of protective antigen of Bacillus a…, Vaccine (2022) | pd | 4 | [10.1016/j.vaccine.2022.06.017](https://doi.org/10.1016/j.vaccine.2022.06.017) | [35773119](https://www.ncbi.nlm.nih.gov/pubmed/35773119) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-12 12:31 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdulgayoom_2026 | irrelevant | 0 | 0 | The paper is a systematic review of hematologic malignancies and does not involve monophosphoryl lipid A or any pharmacokinetic modeling. |
| popPK | Acevedo_2020 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics and pathway dynamics of methylprednisolone (MPL) in rats, not monophosphoryl lipid A (MPLA). |
| popPK | Ahmad_2025 | irrelevant | 0 | 0 | The study investigates the immunomodulatory efficacy of MPLA in chicks, not its pharmacokinetic parameters. |
| popPK | Albanis_2009 | irrelevant | 0 | 0 | The paper is a clinical study on shock wave lithotripsy for kidney stones and contains no pharmacokinetic data for monophosphoryl lipid A. |
| popPK | Andrès_2026 | irrelevant | 0 | 0 | The paper is a review of thrombopoietin receptor agonists (romiplostim, eltrombopag, avatrombopag) for immune thrombocytopenia and does not mention or provide pharmacokinetic data for monophosphoryl lipid A. |
| popPK | Ather_2004 | irrelevant | 0 | 0 | The study concerns renal stone clearance after lithotripsy and does not involve monophosphoryl lipid A pharmacokinetics. |
| PGx | Atmar_2011 | not_relevant | 0 | 0 | The paper reports on the clinical efficacy and safety of a norovirus vaccine, not the pharmacokinetics or pharmacodynamics of monophosphoryl lipid A, nor does it involve pharmacogenomics. |
| PGx | Atmar_2015 | not_relevant | 0 | 0 | The paper investigates immune correlates of protection for a norovirus vaccine and does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of monophosphoryl lipid A. |
| popPK | Ayyar_2017 | irrelevant | 0 | 0 | The study focuses on methylprednisolone pharmacokinetics and GILZ gene expression, with no data regarding monophosphoryl lipid A. |
| popPK | Ayyar_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of methylprednisolone, not monophosphoryl lipid A. |
| popPK | Ayyar_2019_2 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of corticosteroids (dexamethasone and methylprednisolone) in rats, not monophosphoryl lipid A. |
| popPK | Ayyar_2019_3 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and pharmacodynamics of methylprednisolone (a corticosteroid) in rats, not monophosphoryl lipid A. |
| popPK | Baiu_2026 | irrelevant | 0 | 0 | The paper is an immunology study focusing on T-cell and dendritic cell interactions, where monophosphoryl lipid A is used only as a synthetic adjuvant comparator, with no pharmacokinetic data. |
| popPK | Bakaletz_1999 | irrelevant | 0 | 0 | The paper is an immunological study on otitis media prevention where monophosphoryl lipid A is used solely as an adjuvant, not as the subject drug for pharmacokinetic analysis. |
| popPK | Bellanné-Chantelot_2017 | irrelevant | 0 | 0 | The paper discusses a genetic mutation (MPL) related to thrombocytosis and does not contain any pharmacokinetic data for monophosphoryl lipid A. |
| popPK | Bernstein_2020 | irrelevant | 0 | 0 | The paper reports on the immunological efficacy of an HSV-2 vaccine in guinea pigs, using monophosphoryl lipid A (MPL) merely as an adjuvant, with no pharmacokinetic data provided for MPL. |
| popPK | Bohannon_2016 | irrelevant | 0 | 0 | The study investigates the immunological mechanism of monophosphoryl lipid A (G-CSF and neutrophil mobilization) and does not report pharmacokinetic parameters. |
| popPK | Brillatz_2025 | irrelevant | 0 | 0 | The study focuses on peanut allergy immunotherapy where monophosphoryl lipid A (MPLA) is used as an adjuvant, and the only pharmacokinetic analysis provided is for the peanut allergen ara h 2, not for MPLA itself. |
| popPK | Brink_1990 | irrelevant | 0 | 0 | The paper describes an in-vitro physical simulation of shock wave lithotripsy and cavitation bubbles, with no pharmacokinetic data or study of monophosphoryl_lipid_a. |
| popPK | Cerutti_1997 | irrelevant | 0 | 0 | The paper studies thrombopoietin (TPO) levels in patients with thrombocytosis and does not mention monophosphoryl lipid A or its pharmacokinetics. |
| popPK | Chanda_2026 | irrelevant | 0 | 0 | The paper focuses on the immunological efficacy of a vaccine formulation and does not report pharmacokinetic parameters for monophosphoryl lipid A (MPLA). |
| popPK | Chang_2025 | irrelevant | 0 | 0 | The paper focuses on nanomedicine formulation and antitumor immune efficacy in a preclinical model, without reporting quantitative pharmacokinetic parameters (CL, V, t1/2, etc.) for monophosphoryl lipid A. |
| popPK | Chen_2022 | irrelevant | 0 | 0 | The paper investigates photodynamic therapy for port wine stains and does not involve the drug monophosphoryl lipid A or any pharmacokinetic modeling. |
| popPK | Chodaczek_2008 | irrelevant | 0 | 0 | The study focuses on immunological efficacy (IgG/IgA levels, bacterial clearance) of an adjuvant complex in mice, not pharmacokinetic disposition parameters. |
| popPK | Chong_2005 | irrelevant | 0 | 0 | The study focuses on immunological responses (Th1, IFN-gamma) to an HBV vaccine, not the pharmacokinetic disposition of monophosphoryl lipid A. |
| popPK | Chung_2026 | irrelevant | 0 | 0 | The study focuses on the immunological efficacy of a nanovaccine containing monophosphoryl lipid A as an adjuvant in mice, rather than reporting pharmacokinetic parameters (CL, V, t1/2) for monophosphoryl lipid A itself. |
| popPK | Cleary_2004 | irrelevant | 0 | 0 | The study focuses on the immunological effects of an adjuvant, not the pharmacokinetics of monophosphoryl lipid A. |
| popPK | Cohen-Solal_1997 | irrelevant | 0 | 0 | The paper discusses the pharmacology of Thrombopoietin (TPO) and contains no data or parameters for monophosphoryl lipid A. |
| popPK | De_2000 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for pegylated megakaryocyte growth and development factor (PEG-rHuMGDF), not monophosphoryl lipid A. |
| popPK | Dollinger_2025 | irrelevant | 0 | 0 | The study focuses on the immunological mechanisms of MPLA as an adjuvant in mice, reporting no pharmacokinetic parameters for monophosphoryl lipid A. |
| popPK | Dowling_2013 | irrelevant | 0 | 0 | The study is an in-vitro immunological assessment of TLR agonists, and monophosphoryl lipid A (MPLA) is used only as a comparator/adjuvant without any pharmacokinetic analysis or disposition parameters reported. |
| popPK | Fensterheim_2018 | irrelevant | 0 | 0 | The paper is a mechanistic immunology study focusing on macrophage metabolic reprogramming and infection resistance, containing no pharmacokinetic parameters or disposition data for monophosphoryl lipid A. |
| popPK | Fielder_1997 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics/binding of thrombopoietin (TPO), not monophosphoryl lipid A. |
| popPK | Fifis_2004 | irrelevant | 0 | 0 | The paper focuses on immunogenicity and tumor protection in mice using nano-vaccines, with monophosphoryl lipid A serving only as a comparator adjuvant for immune response levels, not as the subject of pharmacokinetic analysis. |
| popPK | Franck_2021 | irrelevant | 0 | 0 | The study models the pharmacokinetics of amoxicillin (AMX) and the pharmacodynamic effects of monophosphoryl lipid A (MPLA) on bacterial clearance and survival, but does not report pharmacokinetic parameters for MPLA itself. |
| popPK | Gagelmann_2025 | irrelevant | 0 | 0 | The paper discusses the clearance of genetic mutations (JAK2, CALR, MPL) in myelofibrosis patients, not the pharmacokinetic clearance of the drug monophosphoryl lipid A. |
| popPK | Gonzalez-Alcocer_2026 | irrelevant | 0 | 0 | The paper is a surgical case report regarding liposarcoma reconstruction and contains no pharmacokinetic data for monophosphoryl_lipid_a. |
| popPK | Guerrero_2025 | irrelevant | 0 | 0 | The study focuses on the delivery of the antimicrobial peptide MP-L [I5R8], which is distinct from monophosphoryl lipid A (MPLA), and provides no pharmacokinetic parameters for MPLA. |
| popPK | Gustafson_1992 | irrelevant | 2 | 0 | The study focuses on immunological mechanisms and qualitative clearance observations rather than reporting quantitative pharmacokinetic parameters (CL, V, ka, half-life) for monophosphoryl lipid A. |
| popPK | Hao_2026 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic immunology study focusing on metabolic adaptations in macrophages, not a pharmacokinetic study with disposition parameters. |
| popPK | Harker_1996 | irrelevant | 0 | 0 | The study focuses on the pharmacology and pharmacokinetics of recombinant human megakaryocyte growth and development factor (rHu-MGDF) in baboons, not monophosphoryl lipid A. |
| popPK | Hashemzaei_2024 | irrelevant | 0 | 0 | The paper is a review of Romiplostim production in E. coli and does not involve Monophosphoryl Lipid A or its pharmacokinetics. |
| popPK | Haughey_1991 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of methylprednisolone in rats, not monophosphoryl lipid A. |
| popPK | Hazra_2007 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of methylprednisolone, not monophosphoryl lipid A. |
| popPK | Hernandez_2019 | irrelevant | 0 | 0 | This is an immunological/pharmacodynamic study evaluating antimicrobial protection and leukocyte function, with no pharmacokinetic parameters (CL, V, t1/2) reported. |
| popPK | Hernández-Cano_2022 | irrelevant | 0 | 0 | The paper focuses on the role of the C3G protein in platelet biology, angiogenesis, and thrombopoietin clearance, and contains no pharmacokinetic data for monophosphoryl lipid A. |
| popPK | Hirano_2011 | irrelevant | 0 | 0 | The study is an immunological/infection model examining bacterial clearance and innate immune response, not a pharmacokinetic study of monophosphoryl lipid A. |
| popPK | Hong_2007 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of corticosteroids (hydrocortisone, dexamethasone, methylprednisolone, prednisolone) and does not involve monophosphoryl lipid A. |
| popPK | Inglefield_2022 | irrelevant | 0 | 0 | The study focuses on the immunogenicity of TLR agonists (including MPLA) in mice, not the pharmacokinetic disposition parameters of MPLA. |
| popPK | Jin_2003 | irrelevant | 0 | 0 | The study investigates the pharmacogenomics of methylprednisolone in rats, not the pharmacokinetics of monophosphoryl lipid A. |
| popPK | Jin_2009 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of methylprednisolone, not monophosphoryl lipid A. |
| popPK | Jin_2009_2 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and pharmacodynamics of methylprednisolone, not monophosphoryl lipid A. |
| popPK | Kesharwani_2018 | irrelevant | 0 | 0 | The study focuses on curcumin's PK and pharmacology, using monophosphoryl lipid A only as a stimulus for in vitro inflammation assays. |
| popPK | Khanlari_2022 | irrelevant | 0 | 0 | The paper discusses bone marrow morphology in myelofibrosis patients after transplantation and does not contain any pharmacokinetic data for monophosphoryl lipid A. |
| popPK | Koury_2003 | irrelevant | 0 | 0 | The paper discusses glycoengineering of cytokines (EPO, Thrombopoietin, Leptin) and does not mention monophosphoryl lipid A or provide any PK parameters for it. |
| popPK | Lee_2019 | irrelevant | 0 | 0 | The study focuses on immunological responses to an MPL-adjuvanted vaccine in mice, reporting no pharmacokinetic parameters (CL, V, etc.) for monophosphoryl lipid A. |
| popPK | Lee_2019_2 | irrelevant | 0 | 0 | The study focuses on the immunogenicity and efficacy of an RSV vaccine candidate, with monophosphoryl lipid A serving only as an adjuvant, and contains no pharmacokinetic data for the drug. |
| popPK | Li_1999 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of thrombopoietin (TPO), not monophosphoryl lipid A. |
| popPK | Li_2000 | irrelevant | 0 | 0 | The paper investigates thrombopoietin receptor pharmacology in essential thrombocythaemia and does not report pharmacokinetic parameters for monophosphoryl lipid A. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The paper is an immunology/mechanistic study on OX40 immunotherapy and tumor microenvironment; it mentions MPLA (monophosphoryl lipid A) only as a component of a combination therapy strategy, without reporting any pharmacokinetic parameters or quantitative disposition data. |
| popPK | Lomanto_1996 | irrelevant | 0 | 0 | The paper describes the use of extracorporeal shock wave lithotripsy for treating bile duct stones and contains no pharmacokinetic data for monophosphoryl lipid A. |
| popPK | Majumder_2023 | irrelevant | 0 | 0 | The paper is a preclinical immunology study focusing on vaccine efficacy and immune response in mice, containing no pharmacokinetic data or quantitative disposition parameters for monophosphoryl lipid A. |
| popPK | Majumder_2024 | irrelevant | 0 | 0 | The paper describes a vaccine efficacy study in mice and does not report any pharmacokinetic parameters (CL, V, etc.) for monophosphoryl lipid A. |
| popPK | Malet_1993 | irrelevant | 0 | 0 | The paper describes a clinical trial for extracorporeal shock wave lithotripsy for gallstones and contains no pharmacokinetic data for monophosphoryl lipid A. |
| popPK | Malt_1989 | irrelevant | 0 | 0 | The paper describes shock-wave lithotripsy for gallstones and contains no pharmacokinetic data for monophosphoryl lipid A. |
| popPK | McBride_2024 | irrelevant | 0 | 0 | The paper investigates the immunological effects of monophosphoryl lipid A on innate immune memory, not its pharmacokinetics. |
| popPK | McBride_2025 | irrelevant | 0 | 0 | The study focuses on innate immune mechanisms and metabolic reprogramming (e.g., itaconate accumulation) rather than pharmacokinetic parameters like clearance or volume for monophosphoryl lipid A. |
| popPK | Metkar_2012 | irrelevant | 0 | 0 | The study focuses on immunology and neutrophil trafficking mechanisms involving MPLA, not on pharmacokinetic parameter estimation. |
| popPK | Meyenberger_1996 | irrelevant | 0 | 0 | The paper is a clinical study on extracorporeal shock-wave lithotripsy for bile duct stones and contains no pharmacokinetic data for monophosphoryl lipid A. |
| popPK | Mishina_1996 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of methylprednisolone (L-MPL/MPL) in rats, not monophosphoryl lipid A. |
| popPK | Mouthon_2001 | irrelevant | 0 | 0 | The study investigates the effect of thrombopoietin in irradiated mice and does not report pharmacokinetic parameters for monophosphoryl lipid A. |
| popPK | Naarding_2011 | irrelevant | 0 | 0 | The study is an immunology paper evaluating adjuvant efficacy in mice, with no pharmacokinetic parameter reporting for monophosphoryl lipid A. |
| popPK | Naito_1995 | irrelevant | 0 | 0 | The study investigates the effects of extracorporeal shock wave lithotripsy (ESWL) on renal hemodynamics using 99mTc-DTPA, not the pharmacokinetics of monophosphoryl lipid A. |
| popPK | Nakayama_2005 | irrelevant | 0 | 0 | The paper investigates thrombocytosis and thrombopoietin levels in preterm infants and does not contain any pharmacokinetic data for monophosphoryl lipid A. |
| popPK | Nascimento_2020 | irrelevant | 0 | 0 | The study focuses on the clinical efficacy of allopurinol and a vaccine in dogs, with no pharmacokinetic parameters for monophosphoryl lipid A reported. |
| popPK | Neelis_1998 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of thrombopoietin in mice, not the pharmacokinetics of monophosphoryl lipid A. |
| popPK | Ng_2008 | irrelevant | 0 | 0 | The paper studies the prediction of stone clearance rates using extracorporeal shockwave lithotripsy and contains no pharmacokinetic data for monophosphoryl lipid A. |
| popPK | Nomoto_2018 | irrelevant | 0 | 0 | The study investigates avatrombopag, a thrombopoietin receptor agonist, which is a different drug from the target subject monophosphoryl lipid A (MPLA). |
| popPK | Orosz_1994 | irrelevant | 0 | 0 | The paper describes a clinical study on extracorporeal shock wave lithotripsy for gallbladder stones and does not contain any pharmacokinetic data for monophosphoryl lipid A. |
| popPK | Park_2018 | irrelevant | 0 | 0 | The study is an immunology/vaccination efficacy study in mice using monophosphoryl lipid A as an adjuvant, and it does not report pharmacokinetic disposition parameters. |
| popPK | Parrot_2026 | irrelevant | 0 | 0 | The paper is a review of nanoparticle pharmacokinetics and does not report specific quantitative PK parameters for monophosphoryl lipid A; it only mentions MPLA as an excipient in a table. |
| popPK | Plo_2017 | irrelevant | 0 | 0 | The paper is a review on megakaryopoiesis and the TPO/MPL/JAK2 axis, with no pharmacokinetic data or mention of monophosphoryl_lipid_a. |
| popPK | Pourbadie_2018 | irrelevant | 0 | 0 | The study focuses on the immunological and behavioral effects of monophosphoryl lipid A in a rat Alzheimer's model, not its pharmacokinetic parameters. |
| popPK | Ravindranath_1994 | irrelevant | 0 | 0 | The paper studies the immunological effect of monophosphoryl lipid A as an adjuvant and does not report any pharmacokinetic parameters. |
| popPK | Rellstab_1989 | irrelevant | 0 | 0 | The study investigates the immunological effects of monophosphoryl lipid A on macrophage reactive oxygen species generation, reporting no pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Roe_2025 | irrelevant | 0 | 0 | The paper is an immunological study of a gonococcal vaccine in mice and does not report pharmacokinetic parameters for monophosphoryl lipid A. |
| popPK | Roe_2026 | irrelevant | 0 | 0 | The study evaluates the immunogenicity of vaccine candidates in mice, with no pharmacokinetic data for monophosphoryl lipid A reported. |
| popPK | Romero_2011 | irrelevant | 0 | 0 | The study investigates the immunological effects of MPLA on bacterial clearance in mice, not the pharmacokinetic disposition parameters (CL, V, t1/2) of the drug. |
| popPK | Ruchaud-Sparagano_2014 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of neutrophil function and does not report pharmacokinetic parameters. |
| popPK | Sagawa_2000 | irrelevant | 0 | 0 | The paper focuses on renal sulfate transport and glucocorticoid effects in rats, with no mention of monophosphoryl lipid A (MPLA) or its pharmacokinetics. |
| popPK | Schreiber_2026 | irrelevant | 0 | 0 | The paper describes the formulation of MPLA into silica nanoparticles and in-vitro TLR4 activation assays, reporting no pharmacokinetic disposition parameters. |
| popPK | Son_2019 | irrelevant | 0 | 0 | The paper describes a case of acquired amegakaryocytic thrombocytopenia treated with immunosuppressants and does not mention monophosphoryl lipid A or provide any pharmacokinetic data. |
| popPK | Swobodnik_1992 | irrelevant | 0 | 0 | The paper reports on clinical outcomes of extracorporeal shock wave lithotripsy for gallstones and does not involve the drug monophosphoryl lipid A or any pharmacokinetic modeling. |
| popPK | Talenti_1994 | irrelevant | 0 | 0 | The paper reports on anticardiolipin antibody clearance, not monophosphoryl lipid A pharmacokinetics. |
| popPK | Tekin_1998 | irrelevant | 0 | 0 | The paper reports on the clinical efficacy of extracorporeal shock wave lithotripsy (ESWL) for kidney stones in children and contains no pharmacokinetic data for monophosphoryl lipid A. |
| popPK | Tiu_2008 | irrelevant | 0 | 0 | The paper is a review of AMG-531 (Romiplostim) and does not contain any pharmacokinetic data for monophosphoryl lipid A. |
| popPK | Vainchenker_2013 | irrelevant | 0 | 0 | The paper discusses megakaryopoiesis and thrombopoietin biology, and contains no information about monophosphoryl lipid A or its pharmacokinetics. |
| popPK | Venezia_2017 | irrelevant | 0 | 0 | The study focuses on the neuroprotective efficacy and mechanism of MPLA in a mouse model of MSA, not on its pharmacokinetic disposition parameters. |
| popPK | Wagemaker_1998 | irrelevant | 0 | 0 | The paper studies recombinant thrombopoietin (TPO) in mice and monkeys, not monophosphoryl lipid A. |
| popPK | Walpita_2015 | irrelevant | 0 | 0 | The paper is an immunology/vaccine study using monophosphoryl lipid A as an adjuvant, not a pharmacokinetic study of monophosphoryl lipid A. |
| popPK | Wang_2013 | irrelevant | 0 | 0 | The paper is a review focused on the therapeutic mechanisms of monophosphoryl lipid A in Alzheimer's disease, containing no pharmacokinetic data or quantitative disposition parameters. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The paper is a review on immune thrombocytopenia and thrombopoietin pathways, with no mention of monophosphoryl lipid A or its pharmacokinetics. |
| popPK | Wolschke_2017 | irrelevant | 0 | 0 | The paper is a clinical study on molecular residual disease in myelofibrosis patients and contains no pharmacokinetic data for monophosphoryl_lipid_a. |
| popPK | Xu_2018 | irrelevant | 0 | 0 | The study investigates hematology and platelet biology regarding thrombopoietin generation, not the pharmacokinetics of monophosphoryl lipid A. |
| popPK | Xu_2025 | irrelevant | 0 | 0 | The paper studies thrombopoietin (TPO) mimetic peptides, not monophosphoryl lipid A. |
| popPK | Yang_1999 | irrelevant | 0 | 0 | The paper studies thrombopoietin (TPO) pharmacokinetics and platelet biology in rats, not monophosphoryl lipid A. |
| popPK | Yu_2025 | irrelevant | 0 | 0 | The paper studies methylprednisolone, not monophosphoryl lipid A. |
| popPK | Yu_2025_2 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of methylprednisolone, not monophosphoryl lipid A. |
| popPK | Yu_2025_3 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of methylprednisolone in horses, not monophosphoryl lipid A. |
| popPK | Zhang_2025 | irrelevant | 0 | 0 | The study focuses on nanoparticle formulation and immunological efficacy (tumor vaccination) rather than the pharmacokinetic disposition of monophosphoryl lipid A. |
| popPK | Zielen_2019 | irrelevant | 0 | 0 | The paper is a clinical efficacy study of an allergen immunotherapy product containing MPL, and does not report pharmacokinetic parameters (CL, V, etc.) for monophosphoryl_lipid_a. |
| popPK | von_2020 | irrelevant | 1 | 0 | The paper studies the PK of piperaquine and primaquine as part of a vaccine trial; MPL (monophosphoryl lipid A) is only mentioned as a vaccine adjuvant component without specific PK parameter analysis. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmonophosphoryl_lipid_a%5D&amp;body=Drug%3A%20monophosphoryl_lipid_a%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_monophosphoryl_lipid_a%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-12 12:25 UTC</sub>
