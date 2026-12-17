<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Sodium carbonate&quot;}]"></div>

# Sodium carbonate

- **generic name:** Sodium carbonate
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB09460](https://go.drugbank.com/drugs/DB09460) · **PubChem:** [CID 10340](https://pubchem.ncbi.nlm.nih.gov/compound/10340)
- **molar mass:** 105.9884 g/mol (CNa2O3) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Sodium_carbonate">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Kilgour_2000_ATP](drugs/drug_sodium_carbonate/pd_Kilgour_2000_ATP.md) | intracellular ATP ← sodium_carbonate · direct sigmoid Emax (Hill) effect | — | Kilgour JD et al., A rat nasal epithelial model for predic…, Toxicology (2000) | [10.1016/s0300-483x(99)00180-8](https://doi.org/10.1016/s0300-483x(99)00180-8) |
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Chater_2016_lipase_activity](drugs/drug_sodium_carbonate/pd_Chater_2016_lipase_activity.md) | lipase activity ← sodium_carbonate_extract · direct sigmoid Emax (Hill) effect | — | Chater PI et al., Inhibitory activity of extracts of Hebr…, Journal of applied phycology (2016) | [10.1007/s10811-015-0619-0](https://doi.org/10.1007/s10811-015-0619-0) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 17:25 | 29:36 | 0/0/0 | 1/1/0 | 0/0/0 | 1,151,539/147,791 | einfracz / qwen3.8-27b | 37 | 32/5 | 37/0 | 0 |

## Coverage

- **PubMed hits:** 58 matched, 88 returned
- **screened:** 37  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Chen_2026.pdf` | Chen K et al., Structural reconfiguration of fig pecti…, International journal of bi… (2026) | pd | 4 | [10.1016/j.ijbiomac.2026.150337](https://doi.org/10.1016/j.ijbiomac.2026.150337) | [41548789](https://www.ncbi.nlm.nih.gov/pubmed/41548789) | metadata signals extractable PD data (IC50) |
| `Tian_2024.pdf` | Tian S et al., Structural analysis and biological acti…, International journal of bi… (2024) | pd | 4 | [10.1016/j.ijbiomac.2024.135249](https://doi.org/10.1016/j.ijbiomac.2024.135249) | [39226981](https://www.ncbi.nlm.nih.gov/pubmed/39226981) | metadata signals extractable PD data (IC50) |
| `Zhou_2024.pdf` | Zhou JJ et al., Structural characteristics of cell wall…, Food chemistry (2024) | pd | 4 | [10.1016/j.foodchem.2024.140438](https://doi.org/10.1016/j.foodchem.2024.140438) | [39024878](https://www.ncbi.nlm.nih.gov/pubmed/39024878) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-15 17:16 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abbasi_2018 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on sulfonamide synthesis and acetylcholinesterase inhibition, with no pharmacokinetic data for sodium carbonate. |
| popPK | Abbasi_2019 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on urease inhibitors where sodium carbonate is used only as a reagent in the synthesis, not as a subject drug for pharmacokinetic analysis. |
| popPK | Al-Sulaiti_2025 | irrelevant | 0 | 0 | The paper is a systematic review of vancomycin pharmacokinetics in ECMO patients and does not contain data for sodium_carbonate. |
| popPK | Alihodzic_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for ciprofloxacin, not sodium_carbonate (which is only mentioned as a covariate/bicarbonate). |
| popPK | Amran_2016 | irrelevant | 0 | 0 | The paper is a study on the antioxidant and cytotoxic properties of plant extracts, and sodium carbonate is only mentioned as a reagent used in the phenolic content assay, not as a subject drug for pharmacokinetic evaluation. |
| popPK | Behle_2000 | irrelevant | 0 | 0 | The study investigates the effect of light on a viral pathogen using sodium carbonate as a reagent to dissolve occlusion bodies, not as a drug for pharmacokinetic analysis. |
| popPK | Benetti_2016 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of esomeprazole, with sodium carbonate serving only as an excipient/alkalinizing agent in the formulation. |
| popPK | Bouraoui_2026 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on sulfonamide derivatives where sodium carbonate is used only as a reagent, not as the subject drug for pharmacokinetic analysis. |
| popPK | Bravo-Sagua_2026 | irrelevant | 0 | 0 | The paper investigates the effects of a Buddleja globosa extract on macrophage senescence in vitro and does not involve sodium carbonate or any pharmacokinetic modeling. |
| popPK | Buhl_2026 | irrelevant | 0 | 0 | The paper is a study on CAR T cell therapy for malignant rhabdoid tumors and does not involve sodium carbonate or any pharmacokinetic analysis. |
| popPK | Chandasana_2023 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for dolutegravir, not sodium_carbonate. |
| popPK | Chater_2016 | irrelevant | 0 | 0 | The paper is an in-vitro study on seaweed extracts inhibiting lipase, where sodium carbonate is used as an extraction reagent, not as a pharmacokinetic subject drug. |
| popPK | Chen_2026 | irrelevant | 0 | 0 | The paper studies the structural changes of fig pectin during microbial fermentation, where sodium carbonate is used only as a solvent for pectin extraction, not as a drug subject to pharmacokinetic analysis. |
| popPK | Chrzan_2025 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on the synthesis of triazine derivatives where sodium carbonate is used as a reagent/base, not as a drug subject to pharmacokinetic analysis. |
| popPK | Fang_2012 | irrelevant | 0 | 0 | The paper is a pharmacognosy study on Tripterygium wilfordii extracts where sodium carbonate is used as an extraction reagent, not as the subject drug for pharmacokinetic analysis. |
| popPK | Fujita_2026 | irrelevant | 0 | 0 | The paper focuses on the pharmacodynamics and viral kinetics of oseltamivir for influenza, not the pharmacokinetics of sodium carbonate. |
| popPK | Gajić_2026 | irrelevant | 0 | 0 | The paper investigates the in vitro effects of diazepam on human umbilical arteries, not the pharmacokinetics of sodium carbonate. |
| popPK | Ganatra_2026 | irrelevant | 0 | 0 | The paper is a narrative review of machine learning models for pediatric ICU outcomes (sepsis, mortality, AKI) and contains no pharmacokinetic data for sodium carbonate. |
| popPK | Gawryś_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of candesartan, with sodium carbonate used only as a solvent/comparator. |
| popPK | Geer_2016 | irrelevant | 0 | 0 | The study is an ecotoxicology assessment of hydrogen peroxide (as sodium carbonate peroxyhydrate) on aquatic organisms, not a pharmacokinetic study of sodium carbonate. |
| popPK | Hoag_2022 | irrelevant | 0 | 0 | The study focuses on nicotine pharmacokinetics, using sodium carbonate only as a formulation excipient to adjust pH, not as the subject drug. |
| popPK | Huang_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for tiapride, not sodium_carbonate. |
| popPK | Hussain_1987 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of phenylpropanolamine, not sodium carbonate, which is only used as a reagent in the sample preparation. |
| popPK | Imani_2025 | irrelevant | 0 | 0 | The paper is a materials science study on wound dressings using Lawsonia inermis extracts, and sodium carbonate is only listed as a reagent, not a subject drug for PK analysis. |
| popPK | Jenkins_1993 | irrelevant | 0 | 0 | The study investigates the plaque inhibitory properties of triclosan, with sodium carbonate serving only as an excipient in the formulation, and no pharmacokinetic parameters are reported. |
| popPK | Jin_2026 | irrelevant | 0 | 0 | The paper describes a chemical methodology for peptide bicyclization and phage display screening, containing no pharmacokinetic data for sodium carbonate. |
| popPK | Kang_2026 | irrelevant | 0 | 0 | The paper is a computational study on drug-food interaction prediction using machine learning and does not report pharmacokinetic parameters for sodium carbonate. |
| popPK | Kayukova_2026 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro antimicrobial/antidiabetic screening of benzimidazole derivatives, containing no pharmacokinetic data for sodium carbonate. |
| popPK | Keller_2024 | irrelevant | 0 | 0 | The paper describes the pharmacokinetics and pharmacodynamics of BI 836880 (a bispecific nanobody), not sodium carbonate. |
| popPK | Kilgour_2000 | irrelevant | 0 | 0 | The study is an in vitro toxicity model measuring ATP loss, not a pharmacokinetic study reporting disposition parameters for sodium carbonate. |
| popPK | Kling_1984 | irrelevant | 0 | 0 | The study focuses on the renal pathology and concentrating defect induced by lithium carbonate, with sodium carbonate serving only as a dietary control/comparator, and no pharmacokinetic parameters for sodium carbonate are reported. |
| popPK | Knupp_1997 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of didanosine and ciprofloxacin, where sodium carbonate is only an excipient in the didanosine formulation, not the subject drug. |
| popPK | Korcan_2025 | irrelevant | 0 | 0 | The paper is a phytochemical and in vitro study on Echinacea purpurea extracts, and sodium carbonate is used only as a reagent in the Folin-Ciocalteu assay, not as a subject drug for pharmacokinetic analysis. |
| popPK | Lagache_2026 | irrelevant | 0 | 0 | The paper is a spatial proteomics and tumoroid study on breast cancer and does not report pharmacokinetic parameters for sodium carbonate. |
| popPK | Maeshima_1990 | irrelevant | 0 | 0 | The paper studies the structure of a plant enzyme and uses sodium carbonate as a reagent, not as a drug for pharmacokinetic analysis. |
| popPK | Magnas_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for elexacaftor, tezacaftor, and ivacaftor, not sodium carbonate. |
| popPK | Mauldina_2017 | irrelevant | 0 | 0 | The paper is an in-vitro pharmacognosy study on alpha-glucosidase inhibition by plant extracts, and sodium carbonate is only used as a reagent to stop the enzymatic reaction, not as a subject drug for PK analysis. |
| popPK | McCallin_2026 | irrelevant | 0 | 0 | The paper is a clinical case series on phage therapy for urinary tract infections and does not report pharmacokinetic parameters for sodium carbonate (which is only mentioned as a gastric neutralizer). |
| popPK | Munhall_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of iohexol (a GFR marker) and the efficacy of cilastatin sodium in pigs, not the pharmacokinetics of sodium carbonate. |
| popPK | Norambuena_2008 | irrelevant | 0 | 0 | The paper is a mechanistic study on P2Y1 receptor signaling where sodium carbonate is used as a reagent for density gradient separation, not as a subject drug for pharmacokinetic analysis. |
| popPK | Okumura_2005 | irrelevant | 0 | 0 | The paper describes a cytotoxic protein from Bacillus thuringiensis and uses sodium carbonate only as a buffer for solubilization, not as a subject drug for pharmacokinetic analysis. |
| popPK | Olivo_2024 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for methotrexate, not sodium carbonate (which is only mentioned as a co-administered agent for urine alkalization). |
| popPK | Pais_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for cefepime, not sodium_carbonate. |
| popPK | Palchak_2026 | irrelevant | 0 | 0 | The paper is a pharmaceutics study on terpene-loaded poly(2-oxazoline) micelles and does not report pharmacokinetic parameters for sodium carbonate. |
| popPK | Panel_2026 | irrelevant | 0 | 0 | The paper describes the discovery of small-molecule agonists for neurotensin receptors (NTSRs) and reports their pharmacodynamics and PK in rodents, but does not study sodium carbonate. |
| popPK | Rech_2022 | irrelevant | 0 | 0 | The paper investigates sodium carbonate as a material for ESR dosimetry (radiation detection), not as a drug for pharmacokinetic analysis. |
| popPK | Rom_1983 | irrelevant | 0 | 0 | The paper is an epidemiological study on dermatitis caused by trona dust exposure and does not report any pharmacokinetic parameters for sodium carbonate. |
| popPK | Saito_2023 | irrelevant | 0 | 0 | The paper is a plant pathology study on Mucor rot control in mandarin fruit, and sodium carbonate is used only as a co-treatment agent, not as a subject drug for pharmacokinetic analysis. |
| popPK | Salahuddin_2026 | irrelevant | 0 | 0 | The study focuses on curcumin delivery systems and uses sodium carbonate only as a reagent for synthesizing cobalt oxide nanoparticles, not as a subject drug for pharmacokinetic analysis. |
| popPK | Salleh_2016 | irrelevant | 0 | 0 | The paper is an in-vitro enzyme inhibition study of Curcuma xanthorrhiza on UGT and GST, and sodium carbonate is only listed as a reagent, not the subject drug. |
| PGx | Salleh_2016 | not_relevant | 0 | 0 | The paper investigates the effect of Curcuma xanthorrhiza on drug-metabolizing enzymes and does not mention sodium_carbonate or any pharmacogenomic effects on its PK/PD parameters. |
| popPK | Skaare_1997 | irrelevant | 0 | 0 | The study investigates the anti-inflammatory properties of triclosan, using sodium carbonate only as a solvent vehicle, and contains no pharmacokinetic data for sodium carbonate. |
| popPK | Stevens_1997 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on triazenyl-substituted pyrimethamine derivatives, and sodium carbonate is only mentioned as a reagent in the synthesis, not as a subject drug for pharmacokinetic analysis. |
| popPK | Tanaka_1991 | irrelevant | 0 | 0 | The study investigates the pulmonary deposition of glass fibers in rats, using sodium carbonate only as a chemical reagent for sample digestion, not as the subject drug. |
| popPK | Taylor_2023 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for methotrexate, not sodium carbonate. |
| popPK | Taylor_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for methotrexate, not sodium carbonate. |
| popPK | Tian_2024 | irrelevant | 0 | 0 | The paper is a food science study on pomelo polysaccharides where sodium carbonate is used as an extraction solvent, not as a drug subject for pharmacokinetic analysis. |
| popPK | Truong_2025 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for elexacaftor, tezacaftor, and ivacaftor, not sodium carbonate. |
| popPK | Usha_2017 | irrelevant | 0 | 0 | The paper is an in silico and phytochemical study of Zingiberaceae plants, and sodium carbonate is only mentioned as a reagent, not as a subject drug for pharmacokinetic analysis. |
| popPK | Verma_2026 | irrelevant | 0 | 0 | The paper describes a mathematical model of ocular surface ion and water transport in mice for dry eye disease and does not report pharmacokinetic parameters for sodium carbonate. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | The paper is a clinical outcome study on statin therapy in heart failure patients and does not report pharmacokinetic parameters for sodium carbonate. |
| popPK | Wei_2006 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of sophoridine, and sodium carbonate is only mentioned as a reagent used for plasma deproteinization. |
| popPK | Wei_2014 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ephedrine alkaloids in rats, not sodium carbonate. |
| popPK | Westmoreland_1999 | irrelevant | 0 | 0 | The study is an in vitro toxicity assessment of sodium carbonate on bronchial cells, not a pharmacokinetic study, and contains no PK parameters. |
| popPK | Williamson_2020 | irrelevant | 0 | 0 | The paper is a microbiology study on inhibiting sulfate-reducing microorganisms in oil reservoirs, where sodium carbonate is used as a chemical additive to maintain tungstate solubility, not as a subject drug for pharmacokinetic analysis. |
| popPK | Wosiewitz_1997 | irrelevant | 0 | 0 | The study is an in vitro investigation of gallstone dissolution using sodium carbonate as a buffer component, not a pharmacokinetic study of sodium carbonate as a drug. |
| popPK | Yellepeddi_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for vancomycin, not sodium_carbonate. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The paper is an in-vitro study on EGFR-TKI resistance in lung cancer cell lines and does not involve sodium_carbonate or pharmacokinetic modeling. |
| popPK | Zhao_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of mosapride, and sodium carbonate is only used as a reagent for sample preparation. |
| popPK | Zhou_2024 | irrelevant | 0 | 0 | The paper is a food chemistry study on pectin extraction and enzyme kinetics, where sodium carbonate is used as a reagent, not a drug subject to pharmacokinetic analysis. |
| popPK | da_2026 | irrelevant | 0 | 0 | The paper is a study on ESR radiation dosimetry materials and does not contain any pharmacokinetic data for sodium carbonate. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsodium_carbonate%5D&amp;body=Drug%3A%20sodium_carbonate%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_sodium_carbonate%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
