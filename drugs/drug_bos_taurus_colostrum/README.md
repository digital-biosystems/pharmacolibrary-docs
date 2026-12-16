<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Bos taurus colostrum&quot;}]"></div>

# Bos taurus colostrum

- **generic name:** Bos taurus colostrum
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB19249](https://go.drugbank.com/drugs/DB19249) · **PubChem:** none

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
| 2026-12-13 07:13 | 7:02 | 0/0/0 | 0/0/0 | 0/0/0 | 223,659/10,488 | einfracz / qwen3.8-27b | 5 | 3/2 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 40 matched, 82 returned
- **screened:** 4  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Gao_2023.pdf` | Gao YF et al., Purification and identification of xant…, Food research international… (2023) | pd | 4 | [10.1016/j.foodres.2023.112882](https://doi.org/10.1016/j.foodres.2023.112882) | [37254330](https://www.ncbi.nlm.nih.gov/pubmed/37254330) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-13 07:13 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abubakar_2007 | irrelevant | 0 | 0 | This is a clinical trial review regarding the treatment of cryptosporidiosis, reporting efficacy outcomes (relative risk, mean difference) for various interventions (including bovine hyperimmune colostrum) but containing no pharmacokinetic parameters (CL, V, etc.) for bos_taurus_colostrum. |
| popPK | Adair_2000 | irrelevant | 0 | 0 | The paper is an immunological study in calves regarding vaccine efficacy, not a pharmacokinetic study of bos_taurus_colostrum. |
| popPK | Alvinerie_1999 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of eprinomectin, not bos_taurus_colostrum. |
| popPK | Amarant_1982 | irrelevant | 0 | 0 | The paper analyzes peptide hormone content in milk, not the pharmacokinetics of bos_taurus_colostrum. |
| popPK | Anand_2015 | irrelevant | 0 | 0 | The study is an in vitro and in vivo anti-parasitic efficacy study of bovine lactoferrin nanocapsules, not a pharmacokinetic study reporting quantitative disposition parameters. |
| popPK | Anderson_1990 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of flunixin meglumine, not bos taurus colostrum. |
| popPK | Anfossi_1993 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of benzydamine in dairy cows, not bos_taurus_colostrum. |
| popPK | Arif_2026 | irrelevant | 0 | 0 | The paper is a review of exosomes as drug carriers and does not provide quantitative PK parameters for bos taurus colostrum as a drug subject. |
| popPK | Bajwa_2007 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for erythromycin, not bos_taurus_colostrum. |
| popPK | Baldin_2022 | irrelevant | 0 | 0 | The paper is a study on HMTBa supplementation in dairy cows, not a pharmacokinetic study of bos_taurus_colostrum. |
| popPK | Benson_2012 | irrelevant | 0 | 0 | The study investigates immune system modulation and microbial clearance in mice, not the pharmacokinetic disposition parameters (CL, V, etc.) of the colostrum extract. |
| popPK | Besser_1988 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of immunoglobulin G (IgG) in calves, not bos_taurus_colostrum. |
| popPK | Blais_2015 | irrelevant | 0 | 0 | The paper is an in vitro study on the immunomodulatory effects of bovine colostrum on intestinal epithelial cells, containing no pharmacokinetic data. |
| popPK | Brown_1996 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for ceftiofur sodium, not bos_taurus_colostrum. |
| popPK | Bæk_2020 | irrelevant | 0 | 0 | The study is an infectious disease/immunology model in pigs investigating the effect of bovine colostrum on bacterial clearance, not a pharmacokinetic study of bos_taurus_colostrum as a drug. |
| popPK | Casswall_1998 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the therapeutic efficacy of bovine colostrum immunoglobulins for H. pylori infection, not a pharmacokinetic study of bos_taurus_colostrum as a drug, and no PK parameters are reported. |
| popPK | Davison_2021 | irrelevant | 0 | 0 | The paper is a narrative review of bovine colostrum's effects on sports performance and health, containing no pharmacokinetic parameters or models. |
| popPK | Detilleux_2004 | irrelevant | 0 | 0 | The paper discusses predator-prey models for neutrophils killing bacteria in mastitis and does not report pharmacokinetic parameters for bos_taurus_colostrum. |
| popPK | Diptyanusa_2021 | irrelevant | 0 | 0 | The paper is a clinical review of treatments for cryptosporidiosis and does not report pharmacokinetic parameters for Bos taurus colostrum. |
| popPK | Diskin_2006 | irrelevant | 0 | 0 | The paper focuses on embryo survival and reproductive management in dairy cows, discussing progesterone metabolism in the context of fertility rather than reporting pharmacokinetic parameters for the specific drug bos_taurus_colostrum. |
| popPK | Evans_1975 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for exogenous glucose in cattle, not for bos_taurus_colostrum. |
| popPK | Fischer-Tlustos_2026 | irrelevant | 0 | 0 | The study investigates mammary plasma flow and metabolism (acetate/glucose uptake) in cows, not the pharmacokinetics of bos_taurus_colostrum as a drug. |
| popPK | Gao_2013 | irrelevant | 0 | 0 | The paper studies the phagocytosis of senescent neutrophils by endothelial cells and procoagulant activity, containing no pharmacokinetic data for the drug bos_taurus_colostrum. |
| popPK | Gorden_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ceftiofur hydrochloride, not bos_taurus_colostrum. |
| popPK | Gorden_2016_2 | irrelevant | 0 | 0 | The study examines the pharmacokinetics of oxytetracycline in dairy cows, not bos_taurus_colostrum. |
| popPK | Greenberg_1996 | irrelevant | 0 | 0 | This is a clinical efficacy study for Cryptosporidium diarrhea, not a pharmacokinetic study, and contains no PK parameters. |
| popPK | Gyawu_1990 | irrelevant | 0 | 0 | The study analyzes endogenous hormone concentrations (oestradiol and progesterone) in milk to assess ovarian function, not the pharmacokinetic parameters of the subject drug bos_taurus_colostrum. |
| popPK | Haddad_1986 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of gentamicin in cows, not bos_taurus_colostrum. |
| popPK | Haddad_1987 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of gentamicin in cows, not bos_taurus_colostrum. |
| popPK | Haisan_2019 | irrelevant | 0 | 0 | The study measures glucose and insulin pharmacodynamics/pharmacokinetics in calves, not the pharmacokinetics of the drug bos_taurus_colostrum (bovine colostrum) as a pharmaceutical agent. |
| popPK | Hare_2022 | irrelevant | 0 | 0 | The study measures glucose-insulin kinetics in cattle and colostrum insulin content, but does not report pharmacokinetic parameters (CL, V, etc.) for bos_taurus_colostrum as a drug. |
| popPK | Hare_2023 | irrelevant | 0 | 0 | The study focuses on the effects of colostrum insulin supplementation on intestinal histomorphology and peripheral metabolism in neonatal calves, not on the pharmacokinetic parameters of the drug bos_taurus_colostrum (which is the colostrum itself, or potentially a typo for a specific compound, but here "colostrum" is the vehicle/nutrient source and "insulin" is the manipulated variable, with no PK modeling of a specific drug substance). |
| popPK | Helmschrodt_2018 | irrelevant | 0 | 0 | The paper describes an analytical method for quantifying cefquinome, not the pharmacokinetics of the subject drug bos_taurus_colostrum. |
| popPK | Hicks_1996 | irrelevant | 0 | 0 | The paper is a clinical case series on the efficacy of azithromycin for treating Cryptosporidium infection, and does not report any pharmacokinetic parameters for bos_taurus_colostrum (which is only mentioned as a comparator therapy). |
| popPK | Holtenius_2003 | irrelevant | 0 | 0 | The study examines metabolic and hormonal responses in dairy cows, not the pharmacokinetics of bos_taurus_colostrum. |
| popPK | Itell_2021 | irrelevant | 0 | 0 | The paper studies bovine lactoferrin (bLF) in infants, not the drug 'bos_taurus_colostrum', and contains no pharmacokinetic parameters. |
| popPK | Jones_2019 | irrelevant | 0 | 0 | The paper investigates the immunological effects of bovine colostrum supplementation on exercise-induced immune dysfunction, not pharmacokinetic parameters like clearance or volume. |
| popPK | Kaartinen_1995 | irrelevant | 0 | 0 | The study is on enrofloxacin in cows, not bos_taurus_colostrum. |
| popPK | Kanno_2013 | irrelevant | 0 | 0 | The paper is a biochemistry/immunology study measuring ferritin and antibody concentrations in colostrum, not a pharmacokinetic study of a drug. |
| popPK | Kask_1998 | irrelevant | 0 | 0 | The paper is a study on bovine uterine infections and histology, not a pharmacokinetic study of bos_taurus_colostrum. |
| popPK | Kawashima_2024 | irrelevant | 0 | 0 | The paper evaluates the effect of lysine supplementation on reproductive outcomes in dairy cows and does not report pharmacokinetic parameters for bos_taurus_colostrum. |
| popPK | Kimber_2023 | irrelevant | 0 | 0 | The paper is a systematic review of clinical outcomes for hyperimmune immunoglobulin in COVID-19 and does not report pharmacokinetic parameters for Bos taurus colostrum. |
| popPK | Knob_2020 | irrelevant | 0 | 0 | The study investigates reproductive performance, milk yield, and udder conformation in cattle, and does not contain any pharmacokinetic data for Bos taurus colostrum or any other drug. |
| popPK | Konboon_2018 | irrelevant | 0 | 0 | The paper describes an epidemiological compartmental model for paratuberculosis control in dairy cattle, not a pharmacokinetic study of bos_taurus_colostrum as a drug. |
| popPK | Lee_2003 | irrelevant | 0 | 0 | The study investigates the immunological effect of recombinant bovine CD14 on mastitis in cattle, not the pharmacokinetics of bos_taurus_colostrum. |
| popPK | Lin_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of tulathromycin in goats, not bos_taurus_colostrum. |
| popPK | Lohuis_1991 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of carprofen, not bos_taurus_colostrum. |
| popPK | MacLachlan_1987 | irrelevant | 0 | 0 | The paper describes an immunological study of bluetongue virus in calves and does not contain pharmacokinetic data for Bos taurus colostrum. |
| popPK | Macmillan_2010 | irrelevant | 0 | 0 | The paper is a review of reproductive synchronization protocols in dairy cows and does not report pharmacokinetic parameters for bos_taurus_colostrum. |
| popPK | Malacco_2020 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of an exogenous glucose load, not the drug bos_taurus_colostrum. |
| popPK | Mann_2023 | irrelevant | 0 | 0 | The study is a clinical trial assessing the therapeutic efficacy of a colostrum supplement on COVID-19 symptoms and does not report any pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Martin_2026 | irrelevant | 0 | 0 | The paper is a genetic evaluation study on cattle mastitis using a Gompertz function to model pathogen proliferation and clearance, not a pharmacokinetic study of bos_taurus_colostrum. |
| popPK | Mehrzad_2004 | irrelevant | 0 | 0 | The paper focuses on the immunology of bovine mastitis (neutrophil viability and chemiluminescence) and does not report any pharmacokinetic parameters for bos_taurus_colostrum. |
| popPK | Mietens_1979 | irrelevant | 0 | 0 | The paper describes a clinical trial of a bovine colostrum-derived immunoglobulin product for treating E. coli gastroenteritis in infants, reporting efficacy outcomes rather than any pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Monteiro_2016 | irrelevant | 0 | 0 | The study investigates growth and metabolic responses in calves fed colostrum, not the pharmacokinetic parameters of the drug bos_taurus_colostrum. |
| popPK | Mullins_2012 | irrelevant | 0 | 0 | The study focuses on the effects of monensin on metabolic parameters and feeding behavior in dairy cows, and does not report pharmacokinetic parameters for Bos taurus colostrum. |
| popPK | Murayama_2013 | irrelevant | 0 | 0 | The study focuses on iodixanol and inulin as GFR markers in cows, not bos_taurus_colostrum. |
| popPK | Ozdemir_2019 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for amoxicillin, not for Bos taurus colostrum. |
| popPK | Plotuna_2026 | irrelevant | 0 | 0 | The paper is an immunology/nutrition study in rabbits measuring immune biomarkers (Ig, lysozyme) and biochemical indices, not a pharmacokinetic study, and reports no PK parameters (CL, V, ka, etc.) for bos_taurus_colostrum. |
| popPK | Rantala_2002 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for enrofloxacin and flunixin meglumine, not for bos taurus colostrum. |
| popPK | Roche_2006 | irrelevant | 0 | 0 | The paper discusses reproductive efficiency and nutritional management in dairy cows, not the pharmacokinetics of Bos taurus colostrum. |
| popPK | Salathe_2002 | irrelevant | 0 | 0 | The paper focuses on the mechanism of host defense components (LPO) in airway mucus, not the pharmacokinetics of bos_taurus_colostrum. |
| popPK | Sarker_1998 | irrelevant | 0 | 0 | The study evaluates the therapeutic efficacy of bovine colostrum for rotavirus diarrhea and does not report pharmacokinetic parameters for the drug itself. |
| popPK | Sarker_2001 | irrelevant | 0 | 0 | The study is a clinical trial of hyperimmune egg yolk for rotavirus treatment and does not report pharmacokinetic parameters for bos_taurus_colostrum. |
| popPK | Schneider_2004 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of marbofloxacin, not bos_taurus_colostrum. |
| popPK | Seykora_1986 | irrelevant | 0 | 0 | The paper discusses genetics of udder traits and milk production in Holstein cows and contains no pharmacokinetic parameters or data for the drug bos_taurus_colostrum. |
| popPK | Sun_2011 | irrelevant | 0 | 0 | The paper concerns the pharmacokinetics of melamine and its metabolite cyanuric acid in dairy cows, not bos_taurus_colostrum. |
| popPK | Symonds_1981 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of selenium isotopes in cows, not the drug bos_taurus_colostrum. |
| popPK | Tao_2014 | irrelevant | 0 | 0 | The study is a physiological investigation of insulin and glucose tolerance in calves, not a pharmacokinetic study of the drug 'bos_taurus_colostrum' (which appears to be a placeholder for a specific drug or a misidentified biological agent in this context); no PK parameters (CL, V, ka) for a small molecule drug are reported. |
| popPK | Urrutia_2023 | irrelevant | 0 | 0 | The study investigates the kinetics of omega-3 fatty acids (ALA, EPA, DHA) in dairy cows, not the pharmacokinetics of bos_taurus_colostrum. |
| popPK | Xie_2016 | irrelevant | 0 | 0 | The study investigates the effects of heat stress on insulin signaling pathways in cows, not the pharmacokinetics of bos_taurus_colostrum. |
| popPK | Xiong_2015 | irrelevant | 0 | 0 | The study investigates the transfer of aflatoxin B1 (AFB1) to milk in dairy cows, not the pharmacokinetics of bos_taurus_colostrum. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbos_taurus_colostrum%5D&amp;body=Drug%3A%20bos_taurus_colostrum%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_bos_taurus_colostrum%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
