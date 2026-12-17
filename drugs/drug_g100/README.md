<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;G100&quot;}]"></div>

# G100

- **generic name:** G100
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB17244](https://go.drugbank.com/drugs/DB17244) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/G100">Wikipedia</a></small></p>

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
| 2026-12-15 03:18 | 34:39 | 0/0/0 | 0/0/0 | 0/0/0 | 1,192,440/27,691 | einfracz / qwen3.8-27b | 37 | 18/19 | 37/0 | 0 |

## Coverage

- **PubMed hits:** 387 matched, 214 returned
- **screened:** 33  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_20 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Zhu_2023.pdf` | Zhu H et al., Nutritional value, elemental bioaccumul…, Food research international… (2023) | pd | 5 | [10.1016/j.foodres.2023.113358](https://doi.org/10.1016/j.foodres.2023.113358) | [37803660](https://www.ncbi.nlm.nih.gov/pubmed/37803660) | metadata signals extractable PD data (EC50) |
| `Ao_2019.pdf` | Ao T et al., Nutritional and antioxidant potential o…, Journal of food science and… (2019) | pd | 4 | [10.1007/s13197-018-03557-w](https://doi.org/10.1007/s13197-018-03557-w) | [30906067](https://www.ncbi.nlm.nih.gov/pubmed/30906067) | metadata signals extractable PD data (IC50) |
| `Arun_2015.pdf` | Arun KB et al., Plantain peel - a potential source of a…, Journal of food science and… (2015) | pd | 4 | [10.1007/s13197-015-1727-1](https://doi.org/10.1007/s13197-015-1727-1) | [26396380](https://www.ncbi.nlm.nih.gov/pubmed/26396380) | metadata signals extractable PD data (IC50) |
| `Chen_2004.pdf` | Chen JC et al., Selective inhibition of purified human…, Acta pharmacologica Sinica (2004) | pd | 4 |  | [15339393](https://www.ncbi.nlm.nih.gov/pubmed/15339393) | metadata signals extractable PD data (IC50) |
| `Chen_2018.pdf` | Chen J et al., Structural characterization and α-gluco…, International journal of bi… (2018) | pd | 4 | [10.1016/j.ijbiomac.2018.05.192](https://doi.org/10.1016/j.ijbiomac.2018.05.192) | [29842952](https://www.ncbi.nlm.nih.gov/pubmed/29842952) | metadata signals extractable PD data (IC50) |
| `Ferri_2026.pdf` | Ferri LGF et al., Cookies Fortified With a Dietary Fiber-…, Journal of food science (2026) | pd | 4 | [10.1111/1750-3841.71593](https://doi.org/10.1111/1750-3841.71593) | [42949991](https://www.ncbi.nlm.nih.gov/pubmed/42949991) | metadata signals extractable PD data (EC50) |
| `Hoseiniyan_2020.pdf` | Hoseiniyan Benvidi SM et al., A new water-soluble polysaccharide from…, International journal of bi… (2020) | pd | 4 | [10.1016/j.ijbiomac.2020.06.128](https://doi.org/10.1016/j.ijbiomac.2020.06.128) | [32553950](https://www.ncbi.nlm.nih.gov/pubmed/32553950) | metadata signals extractable PD data (EC50) |
| `K_2015.pdf` | K G MG et al., Supercritical CO2 extraction of functio…, Journal of food science and… (2015) | pd | 4 | [10.1007/s13197-014-1426-3](https://doi.org/10.1007/s13197-014-1426-3) | [26028745](https://www.ncbi.nlm.nih.gov/pubmed/26028745) | metadata signals extractable PD data (IC50) |
| `Li_2023.pdf` | Li Z et al., Purification identification and functio…, Food chemistry (2023) | pd | 4 | [10.1016/j.foodchem.2022.134127](https://doi.org/10.1016/j.foodchem.2022.134127) | [36096005](https://www.ncbi.nlm.nih.gov/pubmed/36096005) | metadata signals extractable PD data (IC50) |
| `Musso_1989.pdf` | Musso MJ et al., [Renal vasodilator effect of parathormo…, Archives des maladies du co… (1989) | pd | 4 |  | [2510651](https://www.ncbi.nlm.nih.gov/pubmed/2510651) | metadata signals extractable PD data (EC50) |
| `Pinela_2012.pdf` | Pinela J et al., Nutritional composition and antioxidant…, Food and chemical toxicolog… (2012) | pd | 4 | [10.1016/j.fct.2011.11.045](https://doi.org/10.1016/j.fct.2011.11.045) | [22154854](https://www.ncbi.nlm.nih.gov/pubmed/22154854) | metadata signals extractable PD data (EC50) |
| `Stell_1990.pdf` | Stell WK et al., Detection of synenkephalin, the amino-t…, Journal of neurochemistry (1990) | pd | 4 | [10.1111/j.1471-4159.1990.tb01891.x](https://doi.org/10.1111/j.1471-4159.1990.tb01891.x) | [2299345](https://www.ncbi.nlm.nih.gov/pubmed/2299345) | metadata signals extractable PD data (IC50) |
| `Tombini_2024.pdf` | Tombini C et al., High-dietary fibers cereal bars contain…, Journal of food science and… (2024) | pd | 4 | [10.1007/s13197-023-05902-0](https://doi.org/10.1007/s13197-023-05902-0) | [38910929](https://www.ncbi.nlm.nih.gov/pubmed/38910929) | metadata signals extractable PD data (EC50) |
| `Torres_2012.pdf` | Torres A, [Physical, chemical and bioactive compo…, Archivos latinoamericanos d… (2012) | pd | 4 |  | [24020259](https://www.ncbi.nlm.nih.gov/pubmed/24020259) | metadata signals extractable PD data (EC50) |
| `Vachon_1988.pdf` | Vachon C et al., Concentration effect of soluble dietary…, Canadian journal of physiol… (1988) | pd | 4 | [10.1139/y88-127](https://doi.org/10.1139/y88-127) | [2844373](https://www.ncbi.nlm.nih.gov/pubmed/2844373) | metadata signals extractable PD data (Concentrationeffect) |
| `Zhang_2021.pdf` | Zhang H et al., Isolation, purification, structure and…, Carbohydrate polymers (2021) | pd | 4 | [10.1016/j.carbpol.2020.117078](https://doi.org/10.1016/j.carbpol.2020.117078) | [33142621](https://www.ncbi.nlm.nih.gov/pubmed/33142621) | metadata signals extractable PD data (IC50) |
| `Zhao_2019.pdf` | Zhao Y et al., Antioxidant and immunomodulatory activi…, International journal of bi… (2019) | pd | 4 | [10.1016/j.ijbiomac.2019.02.119](https://doi.org/10.1016/j.ijbiomac.2019.02.119) | [30797809](https://www.ncbi.nlm.nih.gov/pubmed/30797809) | metadata signals extractable PD data (IC50) |
| `Zheng_2016.pdf` | Zheng YF et al., Extraction of polysaccharides and its a…, Carbohydrate polymers (2016) | pd | 4 | [10.1016/j.carbpol.2016.01.039](https://doi.org/10.1016/j.carbpol.2016.01.039) | [26917379](https://www.ncbi.nlm.nih.gov/pubmed/26917379) | metadata signals extractable PD data (IC50) |
| `de_2026.pdf` | de Oliveira I et al., Characterization of newly developed pro…, Food chemistry (2026) | pd | 4 | [10.1016/j.foodchem.2025.147460](https://doi.org/10.1016/j.foodchem.2025.147460) | [41380552](https://www.ncbi.nlm.nih.gov/pubmed/41380552) | metadata signals extractable PD data (EC50) |
| `Arese_1981.pdf` | Arese P et al., Effect of divicine and isouramil on red…, Progress in clinical and bi… (1981) | pgx | 5 |  | [7291203](https://www.ncbi.nlm.nih.gov/pubmed/7291203) | metadata signals extractable PGX data (G6PD) |

<sub>queue written 2026-12-15 03:16 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abed_2014 | irrelevant | 0 | 0 | The paper studies eryptosis in end-stage renal disease and does not involve the drug g100 or any pharmacokinetic parameters. |
| popPK | Abrahamsen_2002 | irrelevant | 0 | 0 | The paper studies the effects of angiotensin II and IV on blood pressure and PAI-1 expression in rats, and does not involve the drug g100 or its pharmacokinetics. |
| popPK | Alexander_2016 | irrelevant | 0 | 0 | The paper is a study on infant growth and nutrition, not a pharmacokinetic study of the drug g100. |
| PGx | Arese_1981 | not_relevant | 0 | 0 | The paper studies the effect of divicine/isouramil on G6PD-deficient cells, not the pharmacokinetics or pharmacodynamics of the drug g100. |
| popPK | Bernard_1978 | irrelevant | 0 | 0 | The paper studies renal sodium handling in rats with nephrotic syndrome and does not report pharmacokinetic parameters for the drug g100. |
| popPK | Bowman_1975 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of furosemide, not g100. |
| popPK | Brøchner-Mortensen_1987 | irrelevant | 0 | 0 | The study investigates renal haemodynamics and electrolyte balance during the menstrual cycle and does not report pharmacokinetic parameters for g100. |
| popPK | Byleveld_1999 | irrelevant | 0 | 0 | The study investigates the effect of fish oil on influenza virus clearance and immune response in mice, containing no pharmacokinetic data for g100. |
| popPK | Calvo_1981 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of naproxen, not g100. |
| popPK | Campo_2016 | irrelevant | 0 | 0 | The paper describes the chemical characterization and antioxidant activity of sweet chestnut extracts, not the pharmacokinetics of the drug g100. |
| popPK | Cantele_2020 | irrelevant | 0 | 0 | The paper studies the antioxidant properties of hemp extract in linseed oil and contains no pharmacokinetic data for g100. |
| popPK | Castro_2022 | irrelevant | 0 | 0 | The study investigates the effects of terlipressin on acute kidney injury in rats and does not report pharmacokinetic parameters for g100. |
| popPK | Caverzasio_1981 | irrelevant | 0 | 0 | The paper studies renal phosphate handling in rats and does not involve the drug g100 or its pharmacokinetics. |
| popPK | Chantarudee_2012 | irrelevant | 0 | 0 | The paper is a phytochemical study on bee pollen antioxidants and contains no pharmacokinetic data for g100. |
| PGx | Chartrin_2006 | not_relevant | 0 | 0 | The paper studies lipid metabolism in ducks and does not involve the drug g100 or any pharmacokinetic/pharmacodynamic parameters. |
| popPK | Chen_2024 | irrelevant | 0 | 0 | The paper is a metabolomics study of red palm weevil larvae and does not involve the drug g100 or any pharmacokinetic analysis. |
| popPK | Christodoulou_2025 | irrelevant | 0 | 0 | The paper is a review of hemp oils and cannabinoids (CBD/THC) in cancer, not a pharmacokinetic study of the drug g100. |
| popPK | Collen_1972 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of plasminogen, not the drug g100. |
| popPK | Collen_1977 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of antithrombin III, not the drug g100. |
| popPK | Cornely_2021 | irrelevant | 0 | 0 | no_text gate: only 181 chars of text extracted (&lt; 400) |
| popPK | Coxon_1968 | irrelevant | 0 | 0 | The study investigates renal physiology and water loading in dogs, not the pharmacokinetics of g100. |
| popPK | Cruz_2020 | irrelevant | 0 | 0 | The paper describes the production of ligninolytic enzymes and toxicological evaluation of pulp wash, containing no pharmacokinetic data for g100. |
| PGx | Dai_2016 | not_relevant | 0 | 0 | The paper analyzes soluble sugar concentration in fruits (grape, tomato, peach) and is unrelated to pharmacogenomics or drug pharmacokinetics/pharmacodynamics. |
| popPK | Damm_1993 | irrelevant | 0 | 0 | The paper describes an in vitro study of a mechanical heart pump (LVAD) and hemolysis, containing no pharmacokinetic data for the drug g100. |
| popPK | Djaoud_2024 | irrelevant | 0 | 0 | The paper is a food science study on date fruit carbohydrates and polyphenols, not a pharmacokinetic study of g100. |
| popPK | Dorfman_2006 | irrelevant | 0 | 0 | The study investigates dietary fatty acid effects on lipid metabolism in hamsters and does not involve the drug g100 or any pharmacokinetic parameters. |
| popPK | Díaz-García_1992 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of diazepam, not g100. |
| popPK | Dürr_1978 | irrelevant | 0 | 0 | The paper studies amylase and hydroxyethyl-starch, not the drug g100. |
| popPK | Edmunds_2001 | irrelevant | 0 | 0 | The study investigates the effects of creatine supplementation on renal disease progression in rats, not the pharmacokinetics of the drug g100. |
| popPK | El-Guourrami_2023 | irrelevant | 0 | 0 | The paper describes phytochemical analysis and antioxidant activity of a plant extract, not the pharmacokinetics of the drug g100. |
| popPK | Elger_1988 | irrelevant | 0 | 0 | The study investigates glomerular permselectivity to endogenous serum proteins in rainbow trout and does not report pharmacokinetic parameters for the drug g100. |
| popPK | Fernandez_1996 | irrelevant | 0 | 0 | The study investigates VLDL and LDL metabolism in guinea pigs and does not involve the drug g100. |
| popPK | Ferri_2026 | irrelevant | 0 | 0 | The paper is a food science study on cookies fortified with mushroom fiber and contains no pharmacokinetic data for g100. |
| popPK | Ferro_1989 | irrelevant | 0 | 0 | The paper investigates the physiological effects of IL-2 on guinea pig lungs and does not report pharmacokinetic parameters for the drug g100. |
| popPK | Fisher_1999 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for rapacuronium, not g100. |
| popPK | Fleck_1992 | irrelevant | 0 | 0 | The study focuses on renal transport of endogenous amino acids in rats and does not involve the drug g100. |
| popPK | Gaboury_1991 | irrelevant | 0 | 0 | The study investigates insulin secretion and glucose tolerance in rats, not the pharmacokinetics of the drug g100. |
| popPK | Gadola_2004 | irrelevant | 0 | 0 | The study focuses on the effects of calcium citrate on renal injury in rats and does not report pharmacokinetic parameters for g100. |
| popPK | Gandhi_2024 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of HMB-001 (a bispecific antibody) and FVIIa, not the drug g100. |
| PGx | Gangola_2016 | not_relevant | 0 | 0 | The paper studies plant biochemistry (chickpea seed development) and is unrelated to human pharmacogenomics or the drug g100. |
| popPK | García-Rodríguez_2012 | irrelevant | 0 | 0 | The study is a toxicology/genotoxicity assessment of green tea and chromium in mice, not a pharmacokinetic study of g100. |
| popPK | Gill_1969 | irrelevant | 0 | 0 | The study investigates renal physiology and sympathetic nervous system effects in dogs, not the pharmacokinetics of g100. |
| PGx | Gonnella_2019 | not_relevant | 0 | 0 | The paper studies iodine biofortification in Brassica vegetables, not the pharmacogenomics of a drug. |
| popPK | Gronow_1984 | irrelevant | 0 | 0 | The paper is a physiological study on renal function in perfused rat kidneys and does not report pharmacokinetic parameters for the drug g100. |
| popPK | Gulati_2019 | irrelevant | 0 | 0 | The paper describes a preclinical vaccine efficacy study in mice and does not report pharmacokinetic parameters for the drug g100. |
| popPK | Hastings_2004 | irrelevant | 0 | 0 | The paper discusses mechanisms of alveolar protein clearance (albumin) in the lung and does not report pharmacokinetic parameters for the drug g100. |
| PGx | He_2022 | not_relevant | 0 | 0 | The paper studies lipid metabolism in cattle, not the pharmacokinetics or pharmacodynamics of the drug g100. |
| popPK | Hendricks_1985 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of human growth hormone (hGH), not the drug g100. |
| popPK | Hirschberg_1991 | irrelevant | 0 | 0 | The paper studies insulin-like growth factor I (IGF-I) in rats, not the drug g100. |
| popPK | Ho_1974 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of interferon in rabbits, not the drug g100. |
| popPK | Hoermann_1989 | irrelevant | 0 | 0 | The paper studies human chorionic gonadotropin (hCG) derivatives, not the drug g100. |
| PGx | Hoermann_1989 | not_relevant | 0 | 0 | The paper describes the design of a thyrotropin antagonist from hCG derivatives and does not report any pharmacogenomic effects on PK or PD parameters. |
| popPK | Horike_2003 | irrelevant | 0 | 0 | The study investigates the renal protective effects of AST-120 in rats and does not report pharmacokinetic parameters for the drug g100. |
| popPK | Hoseiniyan_2020 | irrelevant | 0 | 0 | The paper describes the isolation and characterization of a polysaccharide from Echinops pungens, not the pharmacokinetics of the drug g100. |
| popPK | Hoshi_2006 | irrelevant | 0 | 0 | The paper evaluates the hemolytic performance of a blood pump device and does not report pharmacokinetic parameters for the drug g100. |
| popPK | Inoue_1983 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of sulfobromophthalein (BSP) in rats, not the drug g100. |
| popPK | Inoue_1985 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of phenolsulfonphthalein (PSP) in rats, not the drug g100. |
| popPK | Jahanbin_2011 | irrelevant | 0 | 0 | The paper describes the isolation and structural characterization of a polysaccharide, not the pharmacokinetics of the drug g100. |
| popPK | James_2003 | irrelevant | 0 | 0 | The paper evaluates hemolysis in a blood pump device and does not report pharmacokinetic parameters for the drug g100. |
| popPK | Jiang_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Cyclosporin A, not g100. |
| popPK | Jones_1997 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ethanol, not the drug g100. |
| PGx | Jung_2009 | not_relevant | 0 | 0 | The study investigates the pharmacological effects of plant extracts on lipid metabolism in diabetic mice and does not report any pharmacogenomic effects (gene variant impact) on the PK or PD of g100. |
| popPK | Kac_2004 | irrelevant | 0 | 0 | The study is an epidemiological cohort analysis of postpartum weight retention in women and contains no pharmacokinetic data for g100. |
| popPK | Khan_2011 | irrelevant | 0 | 0 | The paper analyzes the chemical composition and antioxidant activity of Tinospora cordifolia fruit, not the pharmacokinetics of g100. |
| popPK | Kido_2006 | irrelevant | 0 | 0 | The paper describes a computational fluid dynamics analysis of a blood pump and contains no pharmacokinetic data for g100. |
| popPK | Klaus_2013 | irrelevant | 0 | 0 | The paper studies antioxidant properties of mushroom extracts and is unrelated to the pharmacokinetics of g100. |
| popPK | Kobayashi_1981 | irrelevant | 0 | 0 | The provided evidence contains only software metadata and no scientific content regarding g100 or any pharmacokinetic parameters. |
| popPK | Korystova_2021 | irrelevant | 0 | 0 | The study investigates the effect of tea catechins on oxidative stress and ACE activity in rat aortas, not the pharmacokinetics of g100. |
| PGx | Kwon_2019 | not_relevant | 0 | 0 | The paper reports on the efficacy of a tuberculosis vaccine in a mouse model and does not discuss pharmacogenomics or the impact of genetic variants on the PK/PD of g100. |
| popPK | Künnert_1988 | irrelevant | 0 | 0 | The paper studies the effect of diet on fatty acid patterns in pig aortas and does not report pharmacokinetic parameters for the drug g100. |
| popPK | Lai-Fook_1989 | irrelevant | 0 | 0 | The paper studies pulmonary interstitial conductivity and fluid flow in rabbit lungs, not the pharmacokinetics of g100. |
| popPK | Lambert_2015 | irrelevant | 0 | 0 | The paper describes an immunogenicity study of an RSV vaccine in rodents and does not report pharmacokinetic parameters for the drug g100. |
| popPK | Lang_1999 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of radiolabeled 5-HT1A antagonists (WAY 100635 derivatives) in rats, not the drug g100. |
| PGx | Leetanasaksakul_2026 | not_relevant | 0 | 0 | The paper describes in vitro colonic fermentation of cricket exoskeletons and does not involve pharmacogenomics or the drug g100. |
| popPK | Lewis_2020 | irrelevant | 0 | 0 | The paper is a nutritional analysis of sugar content in fast-food menu items and contains no pharmacokinetic data for g100. |
| popPK | Li_2025 | irrelevant | 0 | 0 | The paper is a nutritional and biological analysis of a mushroom species and does not contain any pharmacokinetic data for the drug g100. |
| popPK | Liu_2023 | irrelevant | 0 | 0 | The paper describes the purification and antioxidant activity of a polysaccharide from a mushroom, not the pharmacokinetics of the drug g100. |
| popPK | Lo_2018 | irrelevant | 0 | 0 | The paper is a systematic review of glucose-lowering agents in diabetes and CKD, not a pharmacokinetic study of g100. |
| popPK | Lote_1977 | irrelevant | 0 | 0 | The paper is a physiological study on renal water handling and ADH in rats, not a pharmacokinetic study of the drug g100. |
| popPK | Luciano_1995 | irrelevant | 0 | 0 | The paper describes pharmacodynamic effects of Endothelin-1 on rat seminal vesicle contractions and does not report pharmacokinetic parameters for g100. |
| popPK | Lum_1991 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of endothelial permeability to albumin and haptoglobin, not a pharmacokinetic study of the drug g100. |
| popPK | Maack_1980 | irrelevant | 0 | 0 | The paper describes a physiological evaluation of the isolated perfused rat kidney preparation and does not report pharmacokinetic parameters for the drug g100. |
| popPK | Marchmont_1981 | irrelevant | 0 | 0 | The paper describes the purification and enzymatic kinetics of cyclic AMP phosphodiesterase in rat liver, not the pharmacokinetics of the drug g100. |
| popPK | Martin_1988 | irrelevant | 0 | 0 | The study investigates the metabolic effects of cortisol in wallabies and does not involve the drug g100. |
| popPK | Martins_2024 | irrelevant | 0 | 0 | The paper is a nutritional and phytochemical study of the plant Inga laurina and does not contain any pharmacokinetic data for the drug g100. |
| popPK | Matsuura_1987 | irrelevant | 0 | 0 | The paper studies hemoglobin biochemistry in snakes and does not report pharmacokinetic parameters for the drug g100. |
| popPK | Matteri_1986 | irrelevant | 0 | 0 | The paper characterizes isoforms of equine luteinizing hormone (eLH) and does not report pharmacokinetic parameters for the drug g100. |
| popPK | Matthay_1990 | irrelevant | 0 | 0 | The paper studies pulmonary edema resolution and epithelial barrier function in humans, containing no pharmacokinetic data for g100. |
| popPK | Mawer_1972 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of amylobarbitone, not g100. |
| popPK | Miserocchi_1986 | irrelevant | 0 | 0 | The study investigates pleural liquid exchange and lymphatic flow in rabbits, not the pharmacokinetics of the drug g100. |
| popPK | Morris_1982 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of tonin in rats, not the drug g100. |
| popPK | Murray_1984 | irrelevant | 0 | 0 | The study investigates the renal effects of adenosine receptor agonists in isolated rat kidneys and does not report pharmacokinetic parameters for the drug g100. |
| popPK | Musso_1989 | irrelevant | 0 | 0 | The study investigates the renal vasodilator effect of parathyroid hormone (PTH) in rats, not the pharmacokinetics of g100. |
| popPK | Newman_2005 | irrelevant | 0 | 0 | The study investigates glucose metabolism in broiler chickens and does not involve the drug g100. |
| popPK | Neyrinck_2004 | irrelevant | 0 | 0 | The study investigates the hepatoprotective effects of dietary oligofructose in rats and does not report pharmacokinetic parameters for the drug g100. |
| popPK | Ng_1995 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of theophylline, not g100. |
| popPK | Norée_1975 | irrelevant | 0 | 0 | The paper describes a clinical nutrition study for uremic patients and does not report pharmacokinetic parameters for the drug g100. |
| popPK | Nwe_2012 | irrelevant | 0 | 0 | The paper describes MRI contrast agents (dendrimers/antibodies) and "g100" refers to a Sephadex G-100 purification column, not a drug. |
| popPK | Ogino_1994 | irrelevant | 0 | 0 | The study investigates the effects of urea-induced osmotic diuresis on kidney weight and function in rats, and does not report pharmacokinetic parameters for the drug g100. |
| popPK | Okada_2001 | irrelevant | 0 | 0 | The study focuses on curcumin and tetrahydrocurcumin, not the drug g100. |
| popPK | Pardridge_1980 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of thyroid hormones (T4 and T3) in rats, not the drug g100. |
| popPK | Patrinos_1997 | irrelevant | 0 | 0 | The study investigates meconium clearance in neonatal piglets using ventilation strategies and does not report pharmacokinetic parameters for the drug g100. |
| popPK | Perez_2004 | irrelevant | 0 | 0 | The study investigates the protective effects of retinoic acid on acute renal failure in rats and does not report pharmacokinetic parameters for g100. |
| popPK | Petrović_2025 | irrelevant | 0 | 0 | The paper is a phytochemical and antimicrobial study of Lunaria annua seeds, containing no pharmacokinetic data for the drug g100. |
| popPK | Pinela_2012 | irrelevant | 0 | 0 | The paper analyzes the nutritional and antioxidant composition of tomato varieties and contains no pharmacokinetic data for g100. |
| PGx | Polat_2026 | not_relevant | 0 | 0 | The paper investigates the impact of altitude on the biochemical composition of hazelnuts, not the pharmacogenomics of a drug. |
| popPK | Rangel_2025 | irrelevant | 0 | 0 | The paper is a phytochemical and nutritional analysis of edible fruits (Annona, Dacryodes, Strychnos) and contains no pharmacokinetic data for the drug g100. |
| popPK | Rangel_2026 | irrelevant | 0 | 0 | The paper analyzes the nutritional and biochemical composition of African leafy vegetables and contains no pharmacokinetic data for the drug g100. |
| popPK | Ravaglia_2022 | irrelevant | 0 | 0 | The paper is a clinical study on Pompe disease treatment outcomes (functional and nutritional parameters) and does not report pharmacokinetic parameters for g100. |
| popPK | Riya_2023 | irrelevant | 0 | 0 | The paper is a phytochemical analysis of the plant Rivina humilis and contains no pharmacokinetic data for the drug g100. |
| popPK | Robson_1978 | irrelevant | 0 | 0 | The study focuses on peritoneal dialysis clearance of solutes (BUN, creatinine, uric acid) and does not report pharmacokinetic parameters for the drug g100. |
| popPK | Saito_2015 | irrelevant | 0 | 0 | The study investigates the metabolic effects of fructose and glucose beverages on lipoprotein metabolism, and "G100" refers to a 100% glucose beverage, not the drug g100. |
| popPK | Saito_2015_2 | irrelevant | 0 | 0 | The study investigates the metabolic effects of fructose and glucose beverages on lipoprotein metabolism, and "G100" refers to a 100% glucose beverage, not the drug g100. |
| popPK | Sakemi_2001 | irrelevant | 0 | 0 | The study investigates the effect of soy protein extract on glomerular injury in rats and does not report pharmacokinetic parameters for the drug g100. |
| popPK | Saldanha_2023 | irrelevant | 0 | 0 | The paper is a review of in silico studies for vaccine development and does not report pharmacokinetic parameters for the drug g100. |
| popPK | Sanz_2000 | irrelevant | 0 | 0 | The study investigates fat metabolism in broiler chickens and does not involve the drug g100 or any pharmacokinetic parameters. |
| popPK | Sebestík_1980 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of red blood cells and ethyl palmitate in rats, not the drug g100. |
| popPK | Seetharam_1983 | irrelevant | 0 | 0 | The paper investigates the chemical modification of hemoglobin S and its functional properties, not the pharmacokinetics of the drug g100. |
| popPK | Shearer_2007 | irrelevant | 0 | 0 | The study investigates glucose kinetics in rats and does not report pharmacokinetic parameters for the drug g100. |
| popPK | Silva_1978 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of thyrotropin (TSH) in rats, not the drug g100. |
| popPK | Sivakumar_1985 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of norethisterone and levonorgestrel, not g100. |
| popPK | Skrovankova_2022 | irrelevant | 0 | 0 | The paper is a phytochemical analysis of black mulberry fruits and contains no pharmacokinetic data for g100. |
| popPK | Smith_1989 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of heptachlor in ovines, not the drug g100. |
| popPK | Song_1976 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of iodipamide, not g100. |
| popPK | Stevens_2019 | irrelevant | 0 | 0 | The study reports pharmacokinetics for methamphetamine (METH), not for the drug g100. |
| popPK | Sánchez-Bernal_1993 | irrelevant | 0 | 0 | The study focuses on renal function and enzyme activities in guinea pigs exposed to toxic oil, not the pharmacokinetics of the drug g100. |
| popPK | Taft_1995 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of acetazolamide, not g100. |
| popPK | Takahashi_1986 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of testosterone in rats, not the drug g100. |
| popPK | Takatani_2005 | irrelevant | 0 | 0 | The paper describes the engineering and hemolytic performance of a mechanical blood pump, not the pharmacokinetics of the drug g100. |
| popPK | Toledo_2016 | irrelevant | 0 | 0 | The paper is a nutritional analysis of wild edible mushrooms and contains no pharmacokinetic data for the drug g100. |
| popPK | Tombini_2024 | irrelevant | 0 | 0 | The paper is a food science study on cereal bars and contains no pharmacokinetic data for g100. |
| popPK | Torres_2012 | irrelevant | 0 | 0 | The paper analyzes the nutritional and chemical composition of tree tomato fruit and does not involve the drug g100 or any pharmacokinetic parameters. |
| popPK | Torres_2021 | irrelevant | 0 | 0 | The paper describes the extraction and characterization of carrageenan from seaweed, not the pharmacokinetics of the drug g100. |
| popPK | Vallgren_1986 | irrelevant | 0 | 0 | The study investigates the effect of Intralipid on bacterial clearance in rats, not the pharmacokinetics of the drug g100. |
| popPK | Vara_2020 | irrelevant | 0 | 0 | The paper describes the nutritional composition and antioxidant/antimicrobial properties of red raspberries, not the pharmacokinetics of the drug g100. |
| popPK | Varshney_2013 | irrelevant | 0 | 0 | The paper studies the effect of mushrooms on gut microbiome and infection in mice, with no pharmacokinetic data for g100. |
| popPK | Vasilakis_2025 | irrelevant | 0 | 0 | The paper is a study on microalgae polysaccharides and their biological properties (antiviral, wound healing), not a pharmacokinetic study of the drug g100. |
| popPK | Vogel_2001 | irrelevant | 0 | 0 | The study investigates albumin transport mechanisms in rat lungs and does not report pharmacokinetic parameters for the drug g100. |
| popPK | Weibel_2020 | irrelevant | 0 | 0 | The paper is a network meta-analysis of antiemetic drugs for postoperative nausea and vomiting and does not report pharmacokinetic parameters for g100. |
| popPK | Weisskopf_2020 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for escitalopram (SCIT), not g100. |
| popPK | Wesołowski_2026 | irrelevant | 0 | 0 | The paper is a review of Acanthamoeba keratitis and redox biology, containing no pharmacokinetic data for the drug g100. |
| popPK | Winters_1982 | irrelevant | 0 | 0 | The paper studies LH/FSH secretion in men and uses Sephadex G-100 as a chromatography medium, not as the subject drug g100. |
| popPK | Zaladek_1999 | irrelevant | 0 | 0 | The study investigates renal physiology and parathyroid hormone effects in rats, not the pharmacokinetics of the drug g100. |
| popPK | Zhang_2020 | irrelevant | 0 | 0 | The paper studies pea polysaccharides and uses Sephadex G-100 as a chromatography resin, not the drug g100. |
| popPK | Zhu_2015 | irrelevant | 0 | 0 | The study investigates the microbial degradation of dexamethasone in water, not the pharmacokinetics of g100. |
| popPK | Zhu_2023 | irrelevant | 0 | 0 | The paper is a study on the nutritional and antioxidant properties of a mushroom species, not a pharmacokinetic study of the drug g100. |
| popPK | de_2026 | irrelevant | 0 | 0 | The paper describes the nutritional and textural characterization of plant-based food products and contains no pharmacokinetic data for g100. |
| popPK | unknown_2017 | irrelevant | 0 | 0 | no_text gate: only 20 chars of text extracted (&lt; 400) |
| popPK | unknown_2018 | irrelevant | 0 | 0 | no_text gate: only 125 chars of text extracted (&lt; 400) |
| popPK | Østergaard_2011 | irrelevant | 0 | 0 | The study focuses on Factor IX (FIX), a coagulation factor, not the drug g100. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bg100%5D&amp;body=Drug%3A%20g100%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_g100%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
