<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Binetrakin&quot;}]"></div>

# Binetrakin

- **generic name:** Binetrakin
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12182](https://go.drugbank.com/drugs/DB12182) · **PubChem:** none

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
| 2026-12-14 16:15 | 45:04 | 0/0/0 | 0/0/0 | 0/0/0 | 1,154,292/72,474 | einfracz / qwen3.8-27b | 32 | 18/14 | 32/0 | 0 |

## Coverage

- **PubMed hits:** 3916 matched, 316 returned
- **screened:** 32  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_12 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Stoeckler_1996.pdf` | Stoeckler JD et al., 1alpha,25-Dihydroxyvitamin D3 modulates…, Journal of immunology (Balt… (1996) | pd | 5 |  | [8943395](https://www.ncbi.nlm.nih.gov/pubmed/8943395) | metadata signals extractable PD data (EC50) |
| `Bonecchi_1998.pdf` | Bonecchi R et al., Divergent effects of interleukin-4 and…, Blood (1998) | pd | 4 |  | [9763548](https://www.ncbi.nlm.nih.gov/pubmed/9763548) | metadata signals extractable PD data (EC50) |
| `Bonecchi_2000.pdf` | Bonecchi R et al., Induction of functional IL-8 receptors…, Journal of immunology (Balt… (2000) | pd | 4 | [10.4049/jimmunol.164.7.3862](https://doi.org/10.4049/jimmunol.164.7.3862) | [10725748](https://www.ncbi.nlm.nih.gov/pubmed/10725748) | metadata signals extractable PD data (EC50) |
| `Jiang_2011.pdf` | Jiang Y et al., Immunoregulatory and anti-HIV-1 enzyme…, Bioscience reports (2011) | pd | 4 | [10.1042/BSR20100062](https://doi.org/10.1042/BSR20100062) | [21114474](https://www.ncbi.nlm.nih.gov/pubmed/21114474) | metadata signals extractable PD data (IC50) |
| `Letzelter_1998.pdf` | Letzelter F et al., The interleukin-4 site-2 epitope determ…, European journal of biochem… (1998) | pd | 4 | [10.1046/j.1432-1327.1998.2570011.x](https://doi.org/10.1046/j.1432-1327.1998.2570011.x) | [9799097](https://www.ncbi.nlm.nih.gov/pubmed/9799097) | metadata signals extractable PD data (EC50) |
| `Michel_2015.pdf` | Michel AF et al., Evaluation of anti-inflammatory, antian…, Journal of ethnopharmacology (2015) | pd | 4 | [10.1016/j.jep.2015.02.011](https://doi.org/10.1016/j.jep.2015.02.011) | [25683298](https://www.ncbi.nlm.nih.gov/pubmed/25683298) | metadata signals extractable PD data (IC50) |
| `Taylan_2019.pdf` | Taylan O et al., Partial characterization of a levan typ…, International journal of bi… (2019) | pd | 4 | [10.1016/j.ijbiomac.2019.06.078](https://doi.org/10.1016/j.ijbiomac.2019.06.078) | [31201910](https://www.ncbi.nlm.nih.gov/pubmed/31201910) | metadata signals extractable PD data (EC50) |
| `Van_1992.pdf` | Van Oosterhout AJ et al., Effects of cytokines on beta-adrenocept…, The Journal of allergy and… (1992) | pd | 4 | [10.1016/s0091-6749(05)80013-2](https://doi.org/10.1016/s0091-6749(05)80013-2) | [1326572](https://www.ncbi.nlm.nih.gov/pubmed/1326572) | metadata signals extractable PD data (EC50) |
| `de_2017.pdf` | de Castro FA et al., Enantioselectivity in the Metabolism of…, Journal of clinical pharmac… (2017) | pgx | 8 | [10.1002/jcph.863](https://doi.org/10.1002/jcph.863) | [28083951](https://www.ncbi.nlm.nih.gov/pubmed/28083951) | metadata signals extractable PGX data (CYP2C9*2, PK/PD-context) |
| `Hussain_2014.pdf` | Hussain T et al., Induction of CYP1A1, CYP1A2, CYP1B1, in…, Molecular and cellular bioc… (2014) | pgx | 7 | [10.1007/s11010-014-1995-5](https://doi.org/10.1007/s11010-014-1995-5) | [24557852](https://www.ncbi.nlm.nih.gov/pubmed/24557852) | metadata signals extractable PGX data (CYP1A1, PK/PD-context) |
| `Hussain_2016.pdf` | Hussain T et al., Deleterious effects of incense smoke ex…, Inhalation toxicology (2016) | pgx | 7 | [10.1080/08958378.2016.1179372](https://doi.org/10.1080/08958378.2016.1179372) | [27180632](https://www.ncbi.nlm.nih.gov/pubmed/27180632) | metadata signals extractable PGX data (CYP1A1, PK/PD-context) |
| `Mizutani_2008.pdf` | Mizutani T et al., Genuine functions of P-glycoprotein (AB…, Current drug metabolism (2008) | pgx | 5 | [10.2174/138920008783571756](https://doi.org/10.2174/138920008783571756) | [18288958](https://www.ncbi.nlm.nih.gov/pubmed/18288958) | metadata signals extractable PGX data (ABCB1) |

<sub>queue written 2026-12-14 16:13 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Abdel-Razzak_1994 | not_relevant | 0 | 0 | The paper studies cytokine effects on CYP1A expression in hepatocytes and does not mention binetrakin or any specific gene variant affecting its PK/PD. |
| popPK | Abidi_2022 | irrelevant | 0 | 0 | The paper studies phytocannabinoids in human gingival fibroblasts and does not involve the drug binetrakin or any pharmacokinetic parameters. |
| popPK | Adamič_2022 | irrelevant | 0 | 0 | The paper is a clinical trial in horses evaluating mesenchymal stem cells for asthma and does not report pharmacokinetic parameters for binetrakin. |
| PGx | Al-Attas_2015 | not_relevant | 0 | 0 | The paper studies the effects of incense smoke on rat heart tissues and does not involve the drug binetrakin or any pharmacogenomic analysis. |
| popPK | Al-Dhmour_2026 | irrelevant | 0 | 0 | The paper studies dupilumab in pediatric asthma and contains no data for binetrakin. |
| popPK | Alabdulkarim_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for amikacin, not binetrakin. |
| popPK | Alen_2009 | irrelevant | 0 | 0 | The paper describes in vitro antiviral activity of carbohydrate-binding agents against Dengue virus and contains no pharmacokinetic data for binetrakin. |
| PGx | Ali_2014 | not_relevant | 0 | 0 | The paper studies the effect of host gene variants on the clearance of malaria parasites (P. falciparum), not on the pharmacokinetic or pharmacodynamic parameters of the drug binetrakin. |
| popPK | Ali_2015 | irrelevant | 0 | 0 | The paper is an immunology study in mice regarding septic arthritis and does not involve the drug binetrakin or any pharmacokinetic analysis. |
| popPK | Ali_2026 | irrelevant | 0 | 0 | The paper studies the antimalarial effects of curcumin, not the pharmacokinetics of binetrakin. |
| popPK | Alonso-Castro_2015 | irrelevant | 0 | 0 | The study investigates the pharmacological effects of kramecyne, not the pharmacokinetics of binetrakin. |
| popPK | Altamura_2001 | irrelevant | 0 | 0 | The paper is a review of immune responses to fungal infections and does not contain any pharmacokinetic data for binetrakin. |
| popPK | Autenrieth_1994 | irrelevant | 0 | 0 | The paper is an immunology study on Yersinia enterocolitica infection in mice and does not involve the drug binetrakin or any pharmacokinetic parameters. |
| PGx | Avila_2002 | not_relevant | 0 | 0 | The text discusses general pharmacological approaches for atopic disease and does not mention binetrakin or any pharmacogenomic effects. |
| popPK | Azcona-Olivera_1995 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and toxicology of vomitoxin (deoxynivalenol) in mice, not binetrakin. |
| popPK | Badirzadeh_2020 | irrelevant | 0 | 0 | The paper investigates the antileishmanial activity of Urtica dioica extract in mice and does not involve the drug binetrakin or any pharmacokinetic parameters. |
| popPK | Ballester_2026 | irrelevant | 0 | 0 | The paper is a clinical trial on ventilation strategies and inflammatory markers, containing no pharmacokinetic data for binetrakin. |
| PGx | Balsa_2010 | not_relevant | 0 | 0 | The paper discusses genetic polymorphisms in rheumatoid arthritis outcomes but does not mention the drug binetrakin or any pharmacokinetic/pharmacodynamic parameters. |
| popPK | Bardol_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of clonidine and midazolam, not binetrakin. |
| popPK | Barilla_2025 | irrelevant | 0 | 0 | The paper describes neuroimmune mechanisms in the enteric nervous system and does not involve the drug binetrakin or any pharmacokinetic analysis. |
| PGx | Battle_2007 | not_relevant | 0 | 0 | The paper investigates genetic associations with asthma phenotypes and lung function, not the pharmacokinetics or pharmacodynamics of the drug binetrakin. |
| PGx | Becker_2002 | not_relevant | 0 | 0 | The paper discusses in vivo imaging techniques for uveitis and does not mention binetrakin or any pharmacogenomic effects on PK/PD parameters. |
| popPK | Belschner_2026 | irrelevant | 0 | 0 | The paper investigates inflammatory protein signatures in response to electroconvulsive therapy and does not involve the drug binetrakin or any pharmacokinetic modeling. |
| popPK | Bender_2005 | irrelevant | 0 | 0 | The paper focuses on the molecular biology and catalytic properties of the PDE1B2 enzyme in immune cells and does not contain any pharmacokinetic data for binetrakin. |
| popPK | Blackman_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of methotrexate, not binetrakin. |
| PGx | Bochsler_1996 | not_relevant | 0 | 0 | The paper investigates nitric oxide generation in bovine macrophages and does not mention binetrakin or any pharmacogenomic effects. |
| popPK | Bonecchi_1998 | irrelevant | 0 | 0 | The paper investigates the immunological regulation of chemokine production in macrophages and does not contain any pharmacokinetic data for binetrakin. |
| popPK | Bonecchi_2000 | irrelevant | 0 | 0 | The paper is an immunology study on chemokine receptors in monocytes and does not involve the drug binetrakin or any pharmacokinetic parameters. |
| popPK | Boskabady_2014 | irrelevant | 0 | 0 | The study investigates the immunological effects of safranal in guinea pigs and does not involve binetrakin or any pharmacokinetic analysis. |
| popPK | Braune_2021 | irrelevant | 0 | 0 | The paper investigates the role of multinucleated giant cells in adipose tissue inflammation and does not report any pharmacokinetic parameters for binetrakin. |
| popPK | Bueter_2018 | irrelevant | 0 | 0 | The paper is an immunology study on fungal infection in mice and does not contain any pharmacokinetic data for binetrakin. |
| popPK | Candiano_2007 | irrelevant | 0 | 0 | The paper is a proteomic study of airway surface liquid proteins and does not report any pharmacokinetic parameters for binetrakin. |
| popPK | Cao_2026 | irrelevant | 0 | 0 | The paper is a transcriptomic study of fibroblasts in chronic rhinosinusitis and contains no pharmacokinetic data for binetrakin. |
| popPK | Cappi_2026 | irrelevant | 0 | 0 | The paper studies cytokine levels in OCD patients and does not involve the drug binetrakin or any pharmacokinetic parameters. |
| PGx | Cascella_2017 | not_relevant | 0 | 0 | The paper discusses genetic susceptibility to psoriatic arthritis and does not mention binetrakin or any pharmacokinetic/pharmacodynamic parameters. |
| popPK | Chen_2013 | irrelevant | 0 | 0 | The study investigates the immunotoxicity of atrazine in mice and does not involve binetrakin or any pharmacokinetic parameters. |
| popPK | Cherry_2015 | irrelevant | 0 | 0 | The paper is a neuroinflammation study in mice and does not involve the drug binetrakin or any pharmacokinetic analysis. |
| popPK | Cheung_2015 | irrelevant | 0 | 0 | The paper is a clinical cohort study on chemotherapy-associated cognitive impairment and cytokines, with no pharmacokinetic data for binetrakin. |
| PGx | Chi_2018 | not_relevant | 0 | 0 | The paper discusses the pathogenesis of autoimmune hepatitis and does not mention binetrakin or any pharmacogenomic effects on its PK/PD parameters. |
| popPK | Chidambaran_2024 | irrelevant | 0 | 0 | The paper investigates cytokine associations with postoperative pain and does not report pharmacokinetic parameters for binetrakin. |
| popPK | Chidambaran_2024_2 | irrelevant | 0 | 0 | The paper investigates cytokines and postsurgical pain in pediatric patients and does not mention binetrakin or any pharmacokinetic parameters. |
| popPK | Chirivi_2023 | irrelevant | 0 | 0 | The study is a clinical trial in dairy cows evaluating the treatment of ketosis with propylene glycol, niacin, and flunixin meglumine, and does not involve the drug binetrakin or report its pharmacokinetic parameters. |
| PGx | Chu_2023 | not_relevant | 0 | 0 | The paper investigates peripheral inflammation in frontotemporal dementia and does not mention binetrakin or any pharmacogenomic effects on its PK/PD parameters. |
| popPK | Cohen_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of dupilumab, not binetrakin. |
| popPK | Cosmi_2011 | irrelevant | 0 | 0 | The paper is a review on Th17 cells in asthma pathogenesis and contains no pharmacokinetic data for binetrakin. |
| popPK | Crosby_2011 | irrelevant | 0 | 0 | The paper studies praziquantel in mice and does not report pharmacokinetic parameters for binetrakin. |
| popPK | Csóka_2012 | irrelevant | 0 | 0 | The paper is an immunological study on adenosine receptors and macrophage activation, containing no pharmacokinetic data for binetrakin. |
| popPK | Dao_2024 | irrelevant | 0 | 0 | The paper discusses biologic therapies (dupilumab, tralokinumab) for atopic dermatitis and does not mention binetrakin or provide any pharmacokinetic data. |
| PGx | Davis_2018 | not_relevant | 0 | 0 | The paper evaluates the effect of dupilumab on the pharmacokinetics of CYP450 substrates, not the pharmacogenomic effect on binetrakin. |
| popPK | Dean_1998 | irrelevant | 0 | 0 | The paper studies cytokine responses in cats infected with FIV and does not involve the drug binetrakin or any pharmacokinetic parameters. |
| popPK | Diana_2009 | irrelevant | 0 | 0 | The paper is a review of NKT cells in viral infections and contains no pharmacokinetic data for binetrakin. |
| popPK | Dow_2025 | irrelevant | 0 | 0 | The paper discusses Bromo-Epi-Androsterone (BEA) for tuberculosis, not binetrakin, and contains no pharmacokinetic data. |
| popPK | Draheim_2004 | irrelevant | 0 | 0 | The paper studies the anti-inflammatory effects of AWD 12-281 (a PDE4 inhibitor) in human cells and does not mention binetrakin or report any pharmacokinetic parameters for it. |
| PGx | Drake_2000 | not_relevant | 0 | 0 | The paper studies viral infection and cytokine expression in mice, not the pharmacokinetics or pharmacodynamics of binetrakin. |
| popPK | Dunne_2009 | irrelevant | 0 | 0 | The paper is an immunology study on dendritic cells and Bordetella pertussis infection in mice, with no pharmacokinetic data for binetrakin. |
| popPK | Eickstaedt_2020 | irrelevant | 0 | 0 | The paper is a case report on dupilumab for actinic prurigo and does not involve binetrakin or any pharmacokinetic parameters. |
| popPK | Eijkelkamp_2016 | irrelevant | 0 | 0 | The paper studies an IL4-10 fusion protein for pain treatment in mice and does not involve binetrakin or its pharmacokinetics. |
| popPK | Essayan_1997 | irrelevant | 0 | 0 | The paper studies the immunomodulatory effects of PDE inhibitors (rolipram, siguazodan) on T-cell clones and does not involve the drug binetrakin or any pharmacokinetic parameters. |
| popPK | Fabre_2009 | irrelevant | 0 | 0 | The paper is an immunology study on nematode infection in mice and does not contain any pharmacokinetic data for binetrakin. |
| PGx | Fajt_2015 | not_relevant | 0 | 0 | The paper is a review of asthma phenotypes and biologic therapies (e.g., anti-IgE, anti-IL-5) and does not mention binetrakin or any pharmacogenomic effects on its PK/PD parameters. |
| popPK | Fan_2026 | irrelevant | 0 | 0 | The paper studies montelukast and inhaled corticosteroids in asthma, not the pharmacokinetics of binetrakin. |
| popPK | Farias_2025 | irrelevant | 0 | 0 | The paper studies a trypsin inhibitor from plant leaves and contains no pharmacokinetic data for binetrakin. |
| popPK | Fauchet_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for nemolizumab, not binetrakin. |
| popPK | Finke_1995 | irrelevant | 0 | 0 | The paper is an immunology study on measles virus encephalitis in mice and does not involve the drug binetrakin or any pharmacokinetic analysis. |
| popPK | Flores-García_2015 | irrelevant | 0 | 0 | The paper is an immunology study in gerbils regarding IL-12 and fungal infection, containing no pharmacokinetic data for binetrakin. |
| PGx | Foerster_2019 | not_relevant | 0 | 0 | The paper discusses IL-13 as a target for a therapeutic vaccine and reviews safety/efficacy of anti-IL-13 drugs, but does not mention binetrakin or report pharmacogenomic effects on its PK/PD parameters. |
| popPK | Frugoni_1994 | irrelevant | 0 | 0 | The paper studies the immunological effects of gangliosides on B cells and does not involve the drug binetrakin or any pharmacokinetic parameters. |
| popPK | Furusyo_2005 | irrelevant | 0 | 0 | The study investigates immunological responses (Th1/Th2 cytokines) to ribavirin and interferon in hepatitis C patients and does not involve binetrakin or report any pharmacokinetic parameters. |
| popPK | Gahr_2011 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on CCL11 expression in fibroblasts and does not report pharmacokinetic parameters for binetrakin. |
| popPK | Gallego-Hernández_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for linezolid, not binetrakin. |
| popPK | García-Hervalejo_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for teicoplanin, not binetrakin. |
| popPK | Gately_1991 | irrelevant | 0 | 0 | The paper describes the immunological effects of IL-12 on lymphocyte proliferation and contains no pharmacokinetic data for binetrakin. |
| PGx | Gaur_2007 | not_relevant | 0 | 0 | The paper studies the effect of a parasite gene variant on Leishmania infection in mice and does not involve the drug binetrakin or human pharmacogenomics. |
| PGx | Gervas-Arruga_2015 | not_relevant | 0 | 0 | The paper investigates genetic associations with bone disease in Gaucher disease and does not mention binetrakin or its pharmacokinetic/pharmacodynamic parameters. |
| popPK | Ghobadi_2024 | irrelevant | 0 | 0 | The paper is a meta-analysis of saffron's anti-asthmatic effects in animal models and does not contain any pharmacokinetic data for binetrakin. |
| popPK | Giridhar_2016 | irrelevant | 0 | 0 | The paper is a study on KIF3A gene deletion in mice related to asthma pathology and contains no pharmacokinetic data for binetrakin. |
| popPK | Gleissner_2012 | irrelevant | 0 | 0 | The paper is a review on macrophage phenotype modulation in atherosclerosis and does not contain any pharmacokinetic data for binetrakin. |
| popPK | Goenka_2011 | irrelevant | 0 | 0 | The paper is a review of STAT6 transcriptional regulation and contains no pharmacokinetic data for binetrakin. |
| popPK | Golden_1991 | irrelevant | 0 | 0 | The paper is an in-vitro immunology study on Trypanosoma cruzi and cytokines, containing no pharmacokinetic data for binetrakin. |
| popPK | Gong_2026 | irrelevant | 0 | 0 | The paper is a general review of AI in precision dosing and does not report specific pharmacokinetic parameters for binetrakin. |
| popPK | González-García_2027 | irrelevant | 0 | 0 | The paper describes an in vitro flow cytometry study on basophil activation by tick proteins and contains no pharmacokinetic data for binetrakin. |
| popPK | Gorrieri_2016 | irrelevant | 0 | 0 | The paper describes ion channel function and mucin release in bronchial epithelial cells and does not involve the drug binetrakin or any pharmacokinetic parameters. |
| popPK | Graham_1994 | irrelevant | 0 | 0 | The paper is an immunology study on T-cell responses to influenza in mice and contains no pharmacokinetic data for binetrakin. |
| popPK | Griffin_1993 | irrelevant | 0 | 0 | The paper is an immunological study on measles and does not contain any pharmacokinetic data for binetrakin. |
| popPK | Guo_2020 | irrelevant | 0 | 0 | The paper studies the reproducibility of serum cytokines in an elderly population and does not involve the drug binetrakin or any pharmacokinetic parameters. |
| popPK | Guo_2021 | irrelevant | 0 | 0 | The paper is a general review of pulmonary drug delivery strategies and does not contain specific pharmacokinetic data for binetrakin. |
| popPK | Gálvez_2021 | irrelevant | 0 | 0 | The paper is a review of immune cell biology (iNKT cells) and contains no pharmacokinetic data for binetrakin. |
| popPK | Hamley_2024 | irrelevant | 0 | 0 | The paper investigates the role of the gene Nmes1 in mucosal healing in murine models and does not report any pharmacokinetic parameters for binetrakin. |
| popPK | Hanin_2026 | irrelevant | 0 | 0 | The paper studies cytokine dynamics in status epilepticus and does not report pharmacokinetic parameters for binetrakin. |
| PGx | Hanson_2025 | not_relevant | 0 | 0 | The paper discusses Parkinson's disease, human pegivirus, and LRRK2 genotypes, but does not mention the drug binetrakin or its pharmacokinetic/pharmacodynamic parameters. |
| popPK | Harvie_2013 | irrelevant | 0 | 0 | The paper is a review of immunology regarding N. brasiliensis infection and does not contain any pharmacokinetic data for binetrakin. |
| popPK | He_2002 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on cytokine synthesis in osteoarthritis synovial membrane and does not involve the drug binetrakin or any pharmacokinetic parameters. |
| popPK | Heath_2018 | irrelevant | 0 | 0 | The paper is a review of pediatric chronic rhinosinusitis and does not contain any pharmacokinetic data for binetrakin. |
| popPK | Heidari-Kharaji_2024 | irrelevant | 0 | 0 | The paper studies Amphotericin B nanoparticles for Leishmaniasis and does not mention binetrakin or its pharmacokinetics. |
| popPK | Helfer_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of lansoprazole, not binetrakin. |
| popPK | Herbert_2009 | irrelevant | 0 | 0 | The paper describes the immunological role of RELM-beta in helminth infection and contains no pharmacokinetic data for binetrakin. |
| popPK | Heredia_2013 | irrelevant | 0 | 0 | The paper describes muscle regeneration mechanisms and is unrelated to the pharmacokinetics of binetrakin. |
| popPK | Hernández-Gago_2026 | irrelevant | 0 | 0 | The paper is a systematic review of high-alert medications in obese pediatric patients and does not mention binetrakin or provide specific PK parameters for it. |
| popPK | Hernández-Valle_2014 | irrelevant | 0 | 0 | The paper investigates the anti-inflammatory effects of Agave angustifolia extracts in mice and does not mention binetrakin or report any pharmacokinetic parameters. |
| popPK | Hirunsomboon_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for vancomycin, not binetrakin. |
| PGx | Ho_2010 | not_relevant | 0 | 0 | The paper investigates the association between IL-4 polymorphisms and Type 2 Diabetes susceptibility/lipid levels, and does not mention binetrakin or any pharmacokinetic/pharmacodynamic parameters of a drug. |
| popPK | Ho_2021 | irrelevant | 0 | 0 | The paper is a review of delgocitinib, a different drug, and does not report pharmacokinetic parameters for binetrakin. |
| popPK | Hoag_1995 | irrelevant | 0 | 0 | The paper is an immunology study on Cryptococcus neoformans infection in mice and does not involve the drug binetrakin or any pharmacokinetic analysis. |
| popPK | Huang_2026 | irrelevant | 0 | 0 | The paper is a protocol for an acupuncture study in lumbar disc herniation patients and contains no pharmacokinetic data or mention of binetrakin. |
| PGx | Hussain_2014 | not_relevant | 0 | 0 | The paper studies the effects of incense smoke on CYP enzymes in rats and does not mention binetrakin or any pharmacogenomic effects on its PK/PD parameters. |
| PGx | Hussain_2016 | not_relevant | 0 | 0 | The paper studies the effects of incense smoke on rat kidney function and does not mention binetrakin or any pharmacogenomic analysis. |
| popPK | Jackson_2024 | irrelevant | 0 | 0 | The paper is a study on Lyme arthritis in mice and does not involve the drug binetrakin or any pharmacokinetic analysis. |
| popPK | Jain-Gupta_2012 | irrelevant | 0 | 0 | The paper is a study on Brucella vaccines in mice and does not involve the drug binetrakin or its pharmacokinetics. |
| popPK | Jain_2025 | irrelevant | 0 | 0 | The paper investigates biomarkers for biliary atresia in infants and does not mention binetrakin or report any pharmacokinetic parameters. |
| popPK | Jia_2024 | irrelevant | 0 | 0 | The paper describes a nanotechnology study for wound healing and does not involve the drug binetrakin or any pharmacokinetic analysis. |
| popPK | Johnson_2004 | irrelevant | 0 | 0 | The paper studies the immunological effects of Neuromedin U in mouse T cells and does not involve the drug binetrakin or any pharmacokinetic parameters. |
| popPK | Jones_2026 | irrelevant | 0 | 0 | The paper studies ketamine and psychedelics, not binetrakin, and contains no PK parameters for the target drug. |
| popPK | Khaliji_2025 | irrelevant | 0 | 0 | The paper is a veterinary study on equine synovitis and mitochondrial preparations, containing no data for the drug binetrakin. |
| popPK | Kim_2015 | irrelevant | 0 | 0 | The paper is an immunology study on RSV vaccines and does not contain any pharmacokinetic data for binetrakin. |
| PGx | Kim_2021 | not_relevant | 0 | 0 | The paper studies inhaled corticosteroids in asthma, not binetrakin. |
| PGx | Kim_2021_2 | not_relevant | 0 | 0 | The paper evaluates a vaccine for porcine circovirus in pigs and does not involve the drug binetrakin or any pharmacogenomic analysis. |
| popPK | Kim_2026 | irrelevant | 0 | 0 | The paper is a methodological study on target-mediated drug disposition models using anakinra and rhIL-7-hyFc, with no mention of binetrakin. |
| popPK | Koidou_2024 | irrelevant | 0 | 0 | The paper is a periodontal study analyzing gingival crevicular fluid biomarkers and does not involve the drug binetrakin or any pharmacokinetic modeling. |
| popPK | Kumarathasan_2018 | irrelevant | 0 | 0 | The paper is an environmental health study on air pollution exposure and does not involve the drug binetrakin or report any pharmacokinetic parameters. |
| popPK | Larsen_2021 | irrelevant | 0 | 0 | The paper investigates the association between cytokines and psychomotor speed in psychotic disorders and does not report any pharmacokinetic parameters for binetrakin. |
| popPK | Leite_2022 | irrelevant | 0 | 0 | The paper investigates cytokine profiles in gingivitis and does not contain any pharmacokinetic data for binetrakin. |
| popPK | Letzelter_1998 | irrelevant | 0 | 0 | The paper describes the binding kinetics of the IL-4 receptor gamma chain and is unrelated to the pharmacokinetics of binetrakin. |
| popPK | Leyva-Castillo_2021 | irrelevant | 0 | 0 | The paper is an immunology study on Staphylococcus aureus infection in mice and does not involve the drug binetrakin or any pharmacokinetic analysis. |
| PGx | Li_2017 | not_relevant | 0 | 0 | The paper studies staphylococcal enterotoxins in mice and does not mention binetrakin or any pharmacogenomic effects on its PK/PD parameters. |
| popPK | Li_2020 | irrelevant | 0 | 0 | The paper reports pharmacokinetic data for dupilumab, not binetrakin. |
| popPK | Liebold_2024 | irrelevant | 0 | 0 | The paper is an immunology study on macrophages and does not contain any pharmacokinetic data for binetrakin. |
| popPK | Liporagi_2022 | irrelevant | 0 | 0 | The paper investigates the immunomodulatory effects of nanoferrite particles on fungal pneumonia in mice and does not report pharmacokinetic parameters for binetrakin. |
| PGx | Liu_2015 | not_relevant | 0 | 0 | The paper reports on the immunogenicity and efficacy of an EV71 vaccine, not the pharmacokinetics or pharmacodynamics of binetrakin, and contains no pharmacogenomic data. |
| popPK | Liu_2023 | irrelevant | 0 | 0 | The paper studies the synthesis and anti-parasitic efficacy of coumarin derivatives, not the pharmacokinetics of binetrakin. |
| PGx | Longhi_2010 | not_relevant | 0 | 0 | The paper discusses the pathogenesis of autoimmune hepatitis and mentions CYP2D6 as an autoantigen, but does not report pharmacogenomic effects on the PK or PD of binetrakin. |
| popPK | Loroña_2026 | irrelevant | 0 | 0 | The paper is a clinical study on inflammatory biomarkers and fatigue in colorectal cancer patients, containing no pharmacokinetic data for binetrakin. |
| popPK | Marcelletti_1996 | irrelevant | 0 | 0 | The paper is an in-vitro immunology study on IL-10 and B cell proliferation in mice, with no mention of binetrakin or pharmacokinetic parameters. |
| popPK | Marra_1998 | irrelevant | 0 | 0 | The paper studies the clearance of Treponema pallidum (syphilis bacteria) in macaques and does not involve the drug binetrakin. |
| popPK | Martin_2018 | irrelevant | 0 | 0 | The paper is an immunology study on B1 cells and IgE in helminth infection, containing no pharmacokinetic data for binetrakin. |
| popPK | Martinez_2008 | irrelevant | 0 | 0 | The paper is a review of macrophage immunology and contains no pharmacokinetic data for binetrakin. |
| PGx | Matczak_2023 | not_relevant | 0 | 0 | The paper investigates biological differences in Bordetella pertussis fimbriae and is unrelated to the pharmacogenomics of binetrakin. |
| popPK | McKenzie_1998 | irrelevant | 0 | 0 | The paper is an immunology study on IL-13 and worm expulsion in mice, containing no pharmacokinetic data for binetrakin. |
| popPK | McNeilly_2007 | irrelevant | 0 | 0 | The paper is an immunology study on Chlamydia vaccines in mice and contains no pharmacokinetic data for binetrakin. |
| PGx | Meng_2018 | not_relevant | 0 | 0 | The paper is a general review of asthma pharmacogenomics and does not mention the drug binetrakin or specific PK/PD effects of gene variants on it. |
| popPK | Meng_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for gecacitinib, not binetrakin. |
| popPK | Message_2001 | irrelevant | 0 | 0 | The paper discusses the immunology of viral infection in asthma and does not contain any pharmacokinetic data for binetrakin. |
| popPK | Mizuno_2021 | irrelevant | 0 | 0 | The study focuses on dupilumab pharmacodynamics in atopic dermatitis and does not report pharmacokinetic parameters for binetrakin. |
| PGx | Mizutani_2008 | not_relevant | 0 | 0 | The paper discusses the physiological functions of P-glycoprotein and does not mention binetrakin or any specific pharmacokinetic/pharmacodynamic parameters for this drug. |
| popPK | Mo_1997 | irrelevant | 0 | 0 | The paper is an immunology study on Sendai virus in mice and does not involve the drug binetrakin or any pharmacokinetic parameters. |
| popPK | Murdock_2012 | irrelevant | 0 | 0 | The paper is an immunology study on Aspergillus fumigatus in mice and does not involve the drug binetrakin or any pharmacokinetic analysis. |
| popPK | Muthukrishnan_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of clazakizumab, not binetrakin. |
| popPK | Mäki-Opas_2025 | irrelevant | 0 | 0 | The paper investigates the pharmacology of methylisothiazolinone (MIT) on TRPA1 channels and does not mention or study the drug binetrakin. |
| popPK | Nakayama_2008 | irrelevant | 0 | 0 | The paper is a biographical/autobiographical essay on bioorganic chemistry and Alzheimer's disease, containing no pharmacokinetic data for binetrakin. |
| popPK | Namkung_2011 | irrelevant | 0 | 0 | The paper describes the pharmacology of TMEM16A channel activators and does not involve the drug binetrakin or any pharmacokinetic parameters. |
| PGx | Narvel_2026 | not_relevant | 0 | 0 | The paper is a review of STAT6 biology and does not mention binetrakin or any pharmacokinetic/pharmacodynamic parameters. |
| popPK | Neacșa_2025 | irrelevant | 0 | 0 | The paper is a longitudinal study of inflammatory cytokines and retinal nerve fiber layer progression in glaucoma patients and does not involve the drug binetrakin or any pharmacokinetic modeling. |
| popPK | Neris_2020 | irrelevant | 0 | 0 | The paper is an in-vitro study on the leishmanicidal activity of a bacterial extract, not a pharmacokinetic study of binetrakin. |
| popPK | Nosik_2023 | irrelevant | 0 | 0 | The paper investigates the antiviral and virucidal activity of sodium deoxyribonucleate (DNA-Na) in vitro, not the pharmacokinetics of binetrakin. |
| popPK | Olsson_2002 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the antibody ATM-027, not binetrakin. |
| popPK | Oskeritzian_1999 | irrelevant | 0 | 0 | The paper is an in-vitro immunology study on mast cell apoptosis and does not involve the drug binetrakin or any pharmacokinetic parameters. |
| popPK | Ou_2018 | irrelevant | 0 | 0 | The paper investigates HLA-DQB1 gene polymorphisms in hepatitis B virus infection and contains no data regarding the drug binetrakin or its pharmacokinetics. |
| popPK | Parameswaran_2004 | irrelevant | 0 | 0 | The paper is an immunology study on oral tolerance in mice and does not involve the drug binetrakin or any pharmacokinetic analysis. |
| PGx | Park_2022 | not_relevant | 0 | 0 | The paper studies cetuximab, not binetrakin, and reports that IL-8 polymorphism did not affect toxicity or response. |
| PGx | Parra_1997 | not_relevant | 0 | 0 | The paper studies cytokine mRNA expression in mice infected with a virus and does not mention binetrakin or any pharmacogenomic effects on drug PK/PD. |
| popPK | Parrot_2026 | irrelevant | 0 | 0 | The paper is a review on nanoparticle pharmacokinetic modeling and does not report any quantitative PK parameters for binetrakin. |
| popPK | Pauluhn_2008 | irrelevant | 0 | 0 | The paper describes an asthma model in rats using MDI and does not involve the drug binetrakin or any pharmacokinetic parameters. |
| PGx | Pearce_1994 | not_relevant | 0 | 0 | The paper studies viral clearance in a mouse model and does not mention binetrakin or any pharmacogenomic effects on its PK/PD parameters. |
| popPK | Pearlman_1993 | irrelevant | 0 | 0 | The paper is an immunology study on Brugia malayi in mice and does not involve the drug binetrakin or any pharmacokinetic parameters. |
| popPK | Pelaia_2017 | irrelevant | 0 | 0 | The paper is a review of dupilumab, a different drug, and does not contain pharmacokinetic data for binetrakin. |
| popPK | Pichler_1997 | irrelevant | 0 | 0 | The paper is a review of immune system mechanisms (TH1/TH2 concept) and contains no pharmacokinetic data for binetrakin. |
| popPK | Potenza_2016 | irrelevant | 0 | 0 | The paper is an immunological study on Mucorales-specific T cells in patients with hematologic malignancies and contains no pharmacokinetic data for binetrakin. |
| popPK | Praba-Egge_2002 | irrelevant | 0 | 0 | The paper studies cytokine responses to malaria infection in rhesus monkeys and does not involve the drug binetrakin or any pharmacokinetic parameters. |
| popPK | Price_2010 | irrelevant | 0 | 0 | The paper describes innate immune cells in mice and does not contain any pharmacokinetic data for binetrakin. |
| PGx | Puchenkova_2022 | not_relevant | 0 | 0 | The paper discusses cytokines and genetic variants in Abdominal Aortic Aneurysm pathogenesis and does not mention the drug binetrakin or its pharmacokinetics/pharmacodynamics. |
| popPK | Qian_2026 | irrelevant | 0 | 0 | The paper is a longitudinal study of cytokine dynamics and clinical indicators in HIV/TB co-infected patients and does not report any pharmacokinetic parameters for binetrakin. |
| popPK | Rabin_2024 | irrelevant | 0 | 0 | The paper is a study on multiple sclerosis biomarkers in CSF and does not involve the drug binetrakin or any pharmacokinetic analysis. |
| PGx | Ramos_2012 | not_relevant | 0 | 0 | The paper investigates genetic associations with spontaneous HCV clearance and does not involve the drug binetrakin or its pharmacokinetic/pharmacodynamic parameters. |
| popPK | Randell_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of furosemide, not binetrakin. |
| popPK | Rantanen_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for methylprednisolone, not binetrakin. |
| popPK | Ratke_2025 | irrelevant | 0 | 0 | The paper studies cytokine levels in schizophrenia patients treated with antipsychotics (amisulpride, aripiprazole, olanzapine) and does not involve the drug binetrakin. |
| PGx | Ring_2012 | not_relevant | 0 | 0 | The paper discusses the genetics of atopic eczema and does not mention binetrakin or any pharmacokinetic/pharmacodynamic parameters. |
| popPK | Roganović_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for Cyclosporin A, not binetrakin. |
| PGx | Roh_2017 | not_relevant | 0 | 0 | The paper investigates the pharmacogenomics of the Hepatitis B vaccine, not binetrakin. |
| PGx | Rook_2001 | not_relevant | 0 | 0 | The paper discusses the immunopathogenesis of tuberculosis and does not mention binetrakin or any pharmacogenomic effects on its PK/PD parameters. |
| popPK | Rosenbach_1993 | irrelevant | 0 | 0 | The paper studies signal transduction pathways in keratinocytes and does not involve binetrakin or any pharmacokinetic parameters. |
| popPK | Salinas-Sánchez_2017 | irrelevant | 0 | 0 | The paper describes the anti-inflammatory activity of a plant extract (Serjania schiedeana) in mice and does not involve the drug binetrakin or any pharmacokinetic parameters. |
| PGx | Sanin_2018 | not_relevant | 0 | 0 | The paper investigates the mechanism of Prostaglandin E2 on macrophage metabolism and does not mention binetrakin or any pharmacogenomic effects on its PK/PD parameters. |
| popPK | Sarawar_1996 | irrelevant | 0 | 0 | The paper describes cytokine production in mice infected with a virus and does not involve the drug binetrakin or any pharmacokinetic parameters. |
| popPK | Sato_2017 | irrelevant | 0 | 0 | The paper is an immunology study on viral infection in mice and does not contain any pharmacokinetic data for binetrakin. |
| popPK | Sauer_2025 | irrelevant | 0 | 0 | The paper is a clinical study on therapeutic plasma exchange in septic shock and does not report pharmacokinetic parameters for binetrakin. |
| popPK | Scheetz_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for vancomycin, not binetrakin. |
| popPK | Schmidt_2020 | irrelevant | 0 | 0 | The paper is a review of immunology (RSV and CD8 T cells) and contains no pharmacokinetic data for binetrakin. |
| popPK | Schmitt_1990 | irrelevant | 0 | 0 | The paper discusses Fc receptors on Langerhans cells and contains no pharmacokinetic data for binetrakin. |
| popPK | Scott_1999 | irrelevant | 0 | 0 | The paper investigates Th1 cytokine patterns in cervical HPV infection and does not contain any pharmacokinetic data for binetrakin. |
| PGx | Seyhun_2015 | not_relevant | 0 | 0 | The paper investigates the pharmacogenomics of calcineurin inhibitors (cyclosporine and tacrolimus), not binetrakin. |
| popPK | Sha_2017 | irrelevant | 0 | 0 | The paper is an immunology study on Mycobacterium tuberculosis in mice and does not involve the drug binetrakin or any pharmacokinetic parameters. |
| popPK | Sharma_2023 | irrelevant | 0 | 0 | The paper is a mechanistic study on macrophage metabolism in sickle cell disease and does not report pharmacokinetic parameters for binetrakin. |
| popPK | Shay_2017 | irrelevant | 0 | 0 | The paper is a mechanistic immunology study on macrophage polarization and does not involve the drug binetrakin or any pharmacokinetic analysis. |
| popPK | Shea-Donohue_2014 | irrelevant | 0 | 0 | The paper discusses the immunological role of SerpinB2 in enteric infection and contains no pharmacokinetic data for binetrakin. |
| popPK | Shulgin_2016 | irrelevant | 0 | 0 | The paper discusses a mathematical model of cytokine signaling and does not involve the drug binetrakin or report any pharmacokinetic parameters. |
| PGx | Singh_2017 | not_relevant | 0 | 0 | The paper discusses HPV genotypes and immune responses, not the pharmacogenomics of the drug binetrakin. |
| popPK | Singh_2023 | irrelevant | 0 | 0 | The paper is a review of tralokinumab, a different drug, and does not contain pharmacokinetic data for binetrakin. |
| PGx | Skrzypczak-Zielinska_2021 | not_relevant | 0 | 0 | The paper studies glucocorticoid response in IBD, not binetrakin. |
| PGx | Slager_2010 | not_relevant | 0 | 0 | The paper discusses IL-4 receptor alpha polymorphisms and an IL-4/IL-13 antagonist, but does not mention binetrakin. |
| PGx | Slager_2012 | not_relevant | 0 | 0 | The paper studies pitrakinra, not binetrakin. |
| popPK | Soboslay_1994 | irrelevant | 0 | 0 | The paper studies immunological responses to Onchocerca volvulus in patients treated with ivermectin and does not contain any pharmacokinetic data for binetrakin. |
| popPK | Soria-Chacartegui_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of tramadol, not binetrakin. |
| popPK | Spieler_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of an engineered Interleukin-4 (IL-4) conjugate in mice, not the drug binetrakin. |
| popPK | Stempin_2010 | irrelevant | 0 | 0 | The paper is a review on arginase in parasitic infections and contains no pharmacokinetic data for binetrakin. |
| popPK | Stoeckler_1996 | irrelevant | 0 | 0 | The paper studies the immunological effects of 1alpha,25-dihydroxyvitamin D3 on CD38 expression in lymphocytes and does not involve the drug binetrakin or any pharmacokinetic parameters. |
| PGx | Sullivan_2011 | not_relevant | 0 | 0 | The paper discusses basophil function and helminth immunity, not the pharmacokinetics or pharmacodynamics of binetrakin. |
| popPK | Sun_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for bictegravir, not binetrakin. |
| popPK | Szebeni_2019 | irrelevant | 0 | 0 | The paper studies Mannich curcuminoids (C142 and C150) for anti-inflammatory effects in a rat colitis model and does not mention or report pharmacokinetic parameters for binetrakin. |
| popPK | Tang_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for vixarelimab, not binetrakin. |
| popPK | Taylan_2019 | irrelevant | 0 | 0 | The paper characterizes an exopolysaccharide from Leuconostoc mesenteroides and contains no pharmacokinetic data for binetrakin. |
| popPK | Taylor-Robinson_1992 | irrelevant | 0 | 0 | The paper is an immunology study on malaria parasites and T-cell clones, containing no pharmacokinetic data for binetrakin. |
| popPK | Thakre_2026 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of glecaprevir and pibrentasvir, not binetrakin. |
| popPK | Thiex_2009 | irrelevant | 0 | 0 | The paper investigates cytokine release from human gestational membranes in response to LPS and does not contain any pharmacokinetic data for binetrakin. |
| popPK | Tornatore_2001 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ganciclovir, not binetrakin. |
| popPK | Trudeau_2025 | irrelevant | 0 | 0 | The paper studies cognitive impairment and biomarkers (BDNF/cytokines) in cancer patients and does not report pharmacokinetic parameters for binetrakin. |
| popPK | Tsai_2020 | irrelevant | 0 | 0 | The paper is a clinical case report on immunotherapy for coccidioidomycosis and contains no pharmacokinetic data for binetrakin. |
| PGx | Tsao_2014 | not_relevant | 0 | 0 | The paper discusses the role of Interleukin-4 in lipid metabolism and does not mention the drug binetrakin or any pharmacogenomic effects on its PK/PD parameters. |
| popPK | Tsunoda_2008 | irrelevant | 0 | 0 | The paper is an immunology study on viral infection in mice and contains no pharmacokinetic data for binetrakin. |
| popPK | Turgeon_1998 | irrelevant | 0 | 0 | The paper studies the regulation of sex steroid formation by cytokines in breast cancer cells and does not involve the drug binetrakin or its pharmacokinetics. |
| popPK | Van_1992 | irrelevant | 0 | 0 | The paper investigates cytokine effects on beta-adrenoceptor function in PBMCs and guinea pig trachea, and does not report pharmacokinetic parameters for binetrakin. |
| popPK | Van_1996 | irrelevant | 0 | 0 | The paper investigates cytokine mRNA expression in syphilis lesions and does not contain any pharmacokinetic data for binetrakin. |
| popPK | Vazquez-Tello_2013 | irrelevant | 0 | 0 | The paper investigates glucocorticoid receptor mechanisms in asthma and does not involve the drug binetrakin. |
| PGx | Vergani_2008 | not_relevant | 0 | 0 | The paper discusses the pathogenesis of autoimmune hepatitis and mentions CYP2D6 as an autoantigen, but it does not report any pharmacogenomic effects on the PK or PD of binetrakin. |
| popPK | Vinje_2009 | irrelevant | 0 | 0 | The paper describes a mouse model of lupin allergy and does not involve the drug binetrakin or any pharmacokinetic analysis. |
| popPK | Vogler_2009 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study of ABT-737/ABT-263 in CLL cells and does not report pharmacokinetic parameters for binetrakin. |
| popPK | Wang_2018 | irrelevant | 0 | 0 | The paper investigates the role of MMP7 in multiple sclerosis and fibronectin degradation, containing no pharmacokinetic data for binetrakin. |
| popPK | Wang_2020 | irrelevant | 0 | 0 | The paper studies tacrolimus in an ITP mouse model and does not involve binetrakin or its pharmacokinetics. |
| popPK | Wang_2021 | irrelevant | 0 | 0 | The paper is a review of interleukins in Chlamydia infection and contains no pharmacokinetic data for binetrakin. |
| popPK | Wang_2022 | irrelevant | 0 | 0 | The paper studies thioperamide in Alzheimer's disease mice and does not mention binetrakin or report any pharmacokinetic parameters. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The paper focuses on population pharmacokinetic models for polymyxin B, not binetrakin. |
| popPK | Wang_2026_2 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for firsekibart, not binetrakin. |
| popPK | Wassef_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cefazolin, not binetrakin. |
| popPK | Wen_2022 | irrelevant | 0 | 0 | The paper is an environmental health study on PM2.5 exposure and inflammatory cytokines, containing no pharmacokinetic data for binetrakin. |
| popPK | Wilson_2012 | irrelevant | 0 | 0 | The paper studies the effect of secondhand smoke on cytokine levels in children and does not involve the drug binetrakin or any pharmacokinetic parameters. |
| popPK | Wisniewski_2018 | irrelevant | 0 | 0 | The paper is an immunological study of asthma in children and does not contain any pharmacokinetic data for binetrakin. |
| PGx | Wollmann_2018 | not_relevant | 0 | 0 | The paper investigates CYP3A4 phenotype and cytokine levels in rheumatoid arthritis patients, but does not mention or analyze the drug binetrakin. |
| PGx | Wu_2015 | not_relevant | 0 | 0 | The paper studies cytokine SNPs and HBV seroconversion, not the pharmacokinetics or pharmacodynamics of binetrakin. |
| popPK | Wu_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for bosutinib, not binetrakin. |
| popPK | Xu_2018 | irrelevant | 0 | 0 | The paper investigates the mechanism of thrombopoietin (TPO) production and the role of GPIbα in platelets, and does not report pharmacokinetic parameters for binetrakin. |
| popPK | Xu_2021 | irrelevant | 0 | 0 | The study profiles the pharmacokinetics of double-negative T cells (RC1012) in mice, not the drug binetrakin. |
| popPK | Xu_2026 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of sarilumab, not binetrakin. |
| popPK | Yadagiri_2020 | irrelevant | 0 | 0 | The paper discusses encephalins for visceral leishmaniasis and does not mention binetrakin or any pharmacokinetic parameters. |
| popPK | Yamada_2025 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of fluorouracil and oxaliplatin, not binetrakin. |
| PGx | Yan_2024 | not_relevant | 0 | 0 | The paper describes a rotavirus vaccine study in mice and does not involve the drug binetrakin or any pharmacogenomic analysis. |
| popPK | Yang_2020 | irrelevant | 0 | 0 | The paper studies IL-22 bioactivity in grass carp and does not involve the drug binetrakin or any pharmacokinetic parameters. |
| PGx | Yang_2024 | not_relevant | 0 | 0 | The paper focuses on PBC/AIH variant syndrome and does not mention binetrakin or any pharmacogenomic effects on its PK/PD parameters. |
| popPK | Yang_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for voriconazole, not binetrakin. |
| popPK | Yonezawa_2024 | irrelevant | 0 | 0 | The paper is a cross-sectional study on neonatal skin cytokines and symptoms, containing no pharmacokinetic data for binetrakin. |
| PGx | Yu_2026 | not_relevant | 0 | 0 | The paper describes a vaccine study in pigs and does not involve the drug binetrakin or any pharmacogenomic analysis. |
| popPK | Yuan_2021 | irrelevant | 0 | 0 | The paper analyzes cytokine dynamics in viral infections and does not report pharmacokinetic parameters for binetrakin. |
| PGx | Zambon_2008 | not_relevant | 0 | 0 | The paper studies H. pylori infection and IL-4 polymorphisms, not the pharmacokinetics or pharmacodynamics of binetrakin. |
| PGx | Zhang_2007 | not_relevant | 0 | 0 | The paper investigates the effect of IL-4 on ABCG2 expression in lung cancer cells and does not mention binetrakin or any pharmacokinetic/pharmacodynamic parameters. |
| popPK | Zhang_2020 | irrelevant | 0 | 0 | The paper investigates the anti-allergic effects of Asarum sieboldii essential oil in rats and does not mention or study the drug binetrakin. |
| popPK | Zhang_2024 | irrelevant | 0 | 0 | The study evaluates stapokibart, not binetrakin, and contains no pharmacokinetic data for the target drug. |
| popPK | Zhang_2024_2 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of stapokibart, not binetrakin. |
| popPK | Zhang_2025_2 | irrelevant | 0 | 0 | The paper investigates airway inflammation in asthma patients using exhaled nitric oxide and does not involve the drug binetrakin or any pharmacokinetic analysis. |
| popPK | Zhao_2017 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of alkaloids from Alstonia scholaris, not the drug binetrakin. |
| popPK | Zheng_2022 | irrelevant | 0 | 0 | The paper studies the immunomodulatory effects of ginsenoside Rb2 in mice and does not involve binetrakin or any pharmacokinetic parameters. |
| PGx | Zhou_2007 | not_relevant | 0 | 0 | The paper studies trichosanthin, not binetrakin. |
| popPK | Zhu_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of a nanobody (LQ036) targeting IL-4Rα, not the drug binetrakin. |
| PGx | de_2017 | not_relevant | 0 | 0 | The paper studies the pharmacogenomics of cyclophosphamide, not binetrakin. |
| popPK | de_2025 | irrelevant | 0 | 0 | The paper studies cytokine fusion proteins (IL-1β, IL-2, IL-4) and does not mention binetrakin. |
| PGx | van_2019 | not_relevant | 0 | 0 | The paper is a review of atopic dermatitis treatments and does not mention binetrakin or report any pharmacogenomic effects on its PK/PD parameters. |
| popPK | Špirić_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of amikacin, not binetrakin. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbinetrakin%5D&amp;body=Drug%3A%20binetrakin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_binetrakin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
