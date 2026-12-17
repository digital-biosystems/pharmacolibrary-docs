<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Lactuca sativa whole&quot;}]"></div>

# Lactuca sativa whole

- **generic name:** Lactuca sativa whole
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15604](https://go.drugbank.com/drugs/DB15604) · **PubChem:** none

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Uy_2027_amylase_inhibition](drugs/drug_lactuca_sativa_whole/pd_Uy_2027_amylase_inhibition.md) | α-amylase inhibitory activity ← Lactuca sativa extract · direct sigmoid Emax (Hill) effect | — | Uy NP et al., Phytochemical composition and cultivar-…, Journal of the science of f… (2027) | [10.1002/jsfa.70994](https://doi.org/10.1002/jsfa.70994) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 01:11 | 21:41 | 0/0/0 | 0/1/0 | 0/0/0 | 919,521/34,677 | einfracz / qwen3.8-27b | 22 | 9/13 | 22/0 | 0 |

## Coverage

- **PubMed hits:** 245 matched, 164 returned
- **screened:** 19  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_19 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Gibson_2015.pdf` | Gibson DM et al., Invasive swallow-worts: an allelopathic…, Journal of chemical ecology (2015) | pd | 5 | [10.1007/s10886-015-0552-3](https://doi.org/10.1007/s10886-015-0552-3) | [25653045](https://www.ncbi.nlm.nih.gov/pubmed/25653045) | metadata signals extractable PD data (EC50) |
| `Le_2012.pdf` | Le TT et al., Predicting effects of cations on copper…, Environmental toxicology an… (2012) | pd | 5 | [10.1002/etc.736](https://doi.org/10.1002/etc.736) | [22105443](https://www.ncbi.nlm.nih.gov/pubmed/22105443) | metadata signals extractable PD data (EC50) |
| `Paladino_2018.pdf` | Paladino O et al., Probabilistic risk assessment of nitrat…, The Science of the total en… (2018) | pd | 5 | [10.1016/j.scitotenv.2018.03.320](https://doi.org/10.1016/j.scitotenv.2018.03.320) | [29631133](https://www.ncbi.nlm.nih.gov/pubmed/29631133) | metadata signals extractable PD data (EC50) |
| `Butt_2001.pdf` | Butt SB et al., Simultaneous determination of nitrite a…, Talanta (2001) | pd | 4 | [10.1016/s0039-9140(01)00502-1](https://doi.org/10.1016/s0039-9140(01)00502-1) | [18968426](https://www.ncbi.nlm.nih.gov/pubmed/18968426) | metadata signals extractable PD data (concentrationeffect) |
| `Castrosanto_2021.pdf` | Castrosanto MA et al., Barnyard grass [Echinochloa crus-galli…, Journal of the science of f… (2021) | pd | 4 | [10.1002/jsfa.11298](https://doi.org/10.1002/jsfa.11298) | [33966279](https://www.ncbi.nlm.nih.gov/pubmed/33966279) | metadata signals extractable PD data (IC50) |
| `Chen_2017.pdf` | Chen X et al., Effects of clove essential oil and euge…, Food chemistry (2017) | pd | 4 | [10.1016/j.foodchem.2016.07.101](https://doi.org/10.1016/j.foodchem.2016.07.101) | [27507495](https://www.ncbi.nlm.nih.gov/pubmed/27507495) | metadata signals extractable PD data (IC50) |
| `Christiansen_2015.pdf` | Christiansen KS et al., Experimental determinations of soil cop…, Environmental science and p… (2015) | pd | 4 | [10.1007/s11356-014-3737-3](https://doi.org/10.1007/s11356-014-3737-3) | [25395323](https://www.ncbi.nlm.nih.gov/pubmed/25395323) | metadata signals extractable PD data (EC50) |
| `Deravel_2014.pdf` | Deravel J et al., Mycosubtilin and surfactin are efficien…, Applied microbiology and bi… (2014) | pd | 4 | [10.1007/s00253-014-5663-1](https://doi.org/10.1007/s00253-014-5663-1) | [24723290](https://www.ncbi.nlm.nih.gov/pubmed/24723290) | metadata signals extractable PD data (EC50) |
| `Eom_2007.pdf` | Eom IC et al., Ecotoxicity of a polycyclic aromatic hy…, Ecotoxicology and environme… (2007) | pd | 4 | [10.1016/j.ecoenv.2006.12.020](https://doi.org/10.1016/j.ecoenv.2006.12.020) | [17382389](https://www.ncbi.nlm.nih.gov/pubmed/17382389) | metadata signals extractable PD data (EC50) |
| `Gutiérrez_2005.pdf` | Gutiérrez M et al., Bioactive metabolites from the fungus N…, Journal of agricultural and… (2005) | pd | 4 | [10.1021/jf051021l](https://doi.org/10.1021/jf051021l) | [16190620](https://www.ncbi.nlm.nih.gov/pubmed/16190620) | metadata signals extractable PD data (IC50) |
| `Hiradate_2005.pdf` | Hiradate S et al., Plant growth inhibition by cis-cinnamoy…, Journal of chemical ecology (2005) | pd | 4 | [10.1007/s10886-005-2047-0](https://doi.org/10.1007/s10886-005-2047-0) | [15898503](https://www.ncbi.nlm.nih.gov/pubmed/15898503) | metadata signals extractable PD data (EC50) |
| `Jessing_2009.pdf` | Jessing KK et al., Degradation and ecotoxicity of the biom…, Environmental toxicology an… (2009) | pd | 4 | [10.1897/08-153R.1](https://doi.org/10.1897/08-153R.1) | [19391681](https://www.ncbi.nlm.nih.gov/pubmed/19391681) | metadata signals extractable PD data (EC50) |
| `Lin_2007.pdf` | Lin D et al., Phytotoxicity of nanoparticles: inhibit…, Environmental pollution (Ba… (2007) | pd | 4 | [10.1016/j.envpol.2007.01.016](https://doi.org/10.1016/j.envpol.2007.01.016) | [17374428](https://www.ncbi.nlm.nih.gov/pubmed/17374428) | metadata signals extractable PD data (IC50) |
| `Mardani_2015.pdf` | Mardani H et al., Identification of safranal as the main…, Natural product communicati… (2015) | pd | 4 |  | [26058156](https://www.ncbi.nlm.nih.gov/pubmed/26058156) | metadata signals extractable PD data (EC50) |
| `Mohammad_2026.pdf` | Mohammad FA et al., Concentration-dependent transfer and ph…, Environmental pollution (Ba… (2026) | pd | 4 | [10.1016/j.envpol.2026.128478](https://doi.org/10.1016/j.envpol.2026.128478) | [42242533](https://www.ncbi.nlm.nih.gov/pubmed/42242533) | metadata signals extractable PD data (EC50) |
| `Ovesen_2011.pdf` | Ovesen RG et al., Biomedicine in the environment: cycloti…, Environmental toxicology an… (2011) | pd | 4 | [10.1002/etc.496](https://doi.org/10.1002/etc.496) | [21337607](https://www.ncbi.nlm.nih.gov/pubmed/21337607) | metadata signals extractable PD data (EC50) |
| `Shi_2022.pdf` | Shi R et al., Development of a sensitive phage-mimoto…, Biosensors & bioelectronics (2022) | pd | 4 | [10.1016/j.bios.2022.114748](https://doi.org/10.1016/j.bios.2022.114748) | [36206671](https://www.ncbi.nlm.nih.gov/pubmed/36206671) | metadata signals extractable PD data (IC50) |
| `Travaini_2016.pdf` | Travaini ML et al., Khellin and Visnagin, Furanochromones f…, Journal of agricultural and… (2016) | pd | 4 | [10.1021/acs.jafc.6b02462](https://doi.org/10.1021/acs.jafc.6b02462) | [27936681](https://www.ncbi.nlm.nih.gov/pubmed/27936681) | metadata signals extractable PD data (IC50) |
| `Zhang_2018.pdf` | Zhang YQ et al., Isolation of Bactrian Camel Single Doma…, Analytical chemistry (2018) | pd | 4 | [10.1021/acs.analchem.8b03509](https://doi.org/10.1021/acs.analchem.8b03509) | [30256086](https://www.ncbi.nlm.nih.gov/pubmed/30256086) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-15 01:08 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdalla_2022 | irrelevant | 0 | 0 | The paper is a plant physiology and in-vitro pharmacological study focusing on secondary metabolite profiling and antibacterial/NO inhibition, containing no pharmacokinetic data. |
| popPK | Adinortey_2018 | irrelevant | 0 | 0 | The paper reports in-vitro antioxidant and DNA protection assays for Launaea taraxacifolia, not pharmacokinetic parameters for lactuca_sativa_whole. |
| popPK | Amooaghaie_2015 | irrelevant | 0 | 0 | The paper studies the synthesis and toxicity of silver nanoparticles, not the pharmacokinetics of lactuca_sativa_whole. |
| popPK | Amusat_2026 | irrelevant | 0 | 0 | The paper is a review of lutein delivery systems and does not report pharmacokinetic parameters for lactuca_sativa_whole. |
| popPK | Araniti_2013 | irrelevant | 0 | 0 | The study investigates the allelopathic effects of Artemisia arborescens on Lactuca sativa (lettuce) as a test organism, not the pharmacokinetics of Lactuca sativa as a drug. |
| PGx | Argyris_2008 | not_relevant | 0 | 0 | The paper studies genetic variation in seed germination thermoinhibition and hormone biosynthesis in lettuce, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Asghar_2025 | irrelevant | 0 | 0 | The paper studies the effect of fungal volatile organic compounds on lettuce plant growth, not the pharmacokinetics of lactuca_sativa_whole as a drug. |
| popPK | Bamford_2011 | irrelevant | 0 | 0 | The study is an ecotoxicology assessment of sodium tungstate on plants (including lettuce) and earthworms, not a pharmacokinetic study of lactuca_sativa_whole as a drug. |
| popPK | Baquero_2022 | irrelevant | 0 | 0 | The paper is a review on the environmental fate of antibiotics and does not report pharmacokinetic parameters for lactuca_sativa_whole. |
| popPK | Belz_2017 | irrelevant | 0 | 0 | The study is an in vitro toxicology investigation of herbicide mixtures on lettuce root growth, not a pharmacokinetic study of lactuca_sativa_whole as a drug. |
| popPK | Benzarti_2008 | irrelevant | 0 | 0 | The paper is a plant physiology/ecotoxicology study on heavy metal accumulation in lettuce, not a pharmacokinetic study of lactuca_sativa_whole as a drug. |
| popPK | Berteina-Raboin_2025 | irrelevant | 0 | 0 | The paper is a review of drug interactions involving fruit juices (grapefruit, apple, etc.) and does not report pharmacokinetic parameters for lactuca_sativa_whole. |
| popPK | Bonamassa_2016 | irrelevant | 0 | 0 | The study investigates the effects of a fruit and vegetable blend on enzyme activities and oxidative stress in rats, not the pharmacokinetic parameters (CL, V, etc.) of lactuca_sativa_whole. |
| popPK | Bouajaj_2013 | irrelevant | 0 | 0 | The paper studies the essential oil of Salvia officinalis (sage) and its effects on lettuce seeds, not the pharmacokinetics of lactuca_sativa_whole. |
| PGx | Bríza_2010 | not_relevant | 0 | 0 | The paper describes a genetic transformation and selection method in lettuce, not a pharmacogenomic effect on the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Budge_2001 | irrelevant | 0 | 0 | The paper is a plant pathology study on fungal control in lettuce and contains no pharmacokinetic data for lactuca_sativa_whole. |
| PGx | Bull_2023 | not_relevant | 0 | 0 | The paper discusses plant tissue culture and transformation efficiency in lettuce, not human pharmacogenomics or drug PK/PD parameters. |
| popPK | Butt_2001 | irrelevant | 0 | 0 | The paper describes an analytical method for detecting nitrite and nitrate in food samples (including lettuce) and does not report any pharmacokinetic parameters for lactuca_sativa_whole. |
| popPK | Callens_2005 | irrelevant | 0 | 0 | The paper is an agricultural efficacy study of a fungicide (pyraclostrobine + boscalid) on vegetables and does not report pharmacokinetic parameters for lactuca_sativa_whole. |
| PGx | Cammarisano_2022 | not_relevant | 0 | 0 | The paper studies the physiological response of lettuce plants to light spectra, not the pharmacokinetics or pharmacodynamics of a drug in humans. |
| popPK | Carpita_1981 | irrelevant | 0 | 0 | The paper is a plant physiology study on lettuce seed germination and gibberellin uptake, not a pharmacokinetic study of lactuca_sativa_whole as a drug. |
| popPK | Castrosanto_2021 | irrelevant | 0 | 0 | The paper studies barnyard grass (Echinochloa crus-galli) as a biopesticide and does not report pharmacokinetic parameters for lactuca_sativa_whole. |
| popPK | Chakraborty_2022 | irrelevant | 0 | 0 | The paper studies a compound (ulvapyrone) from *Ulva lactuca* (sea lettuce), not *Lactuca sativa* (lettuce), and focuses on in vitro/in silico anti-inflammatory activity rather than pharmacokinetic parameters. |
| popPK | Chazarra_2001 | irrelevant | 0 | 0 | The paper describes in vitro enzyme kinetics of polyphenol oxidase from lettuce, not the pharmacokinetics of the plant material. |
| popPK | Chen_2017 | irrelevant | 0 | 0 | The study investigates the effects of clove essential oil and eugenol on browning enzymes in fresh-cut lettuce, which is a food science/mechanistic study, not a pharmacokinetic study of lactuca_sativa_whole as a drug. |
| PGx | Chen_2020 | not_relevant | 0 | 0 | The paper investigates plant physiology and stress response in lettuce, not human pharmacogenomics or drug metabolism. |
| popPK | Chen_2025 | irrelevant | 0 | 0 | The paper describes phage therapy against Salmonella and does not report pharmacokinetic parameters for lactuca_sativa_whole. |
| popPK | Christiansen_2015 | irrelevant | 0 | 0 | no_text gate: only 135 chars of text extracted (&lt; 400) |
| popPK | Corbel_2015 | irrelevant | 0 | 0 | The paper is an ecotoxicology study on the effects of microcystins on plant germination and soil bacteria, not a pharmacokinetic study of lactuca_sativa_whole. |
| popPK | Cordeiro-Araújo_2016 | irrelevant | 0 | 0 | The study investigates the bioaccumulation of the toxin Microcystin-LR in lettuce plants, not the pharmacokinetics of lactuca_sativa_whole as a drug in an animal or human subject. |
| PGx | Cordeiro-Araújo_2016 | not_relevant | 0 | 0 | The paper studies the bioaccumulation of a toxin (Microcystin-LR) in plants, not the pharmacokinetics or pharmacodynamics of a drug in humans influenced by genetic variants. |
| PGx | Corrado_2021 | not_relevant | 0 | 0 | The paper studies plant physiology and metabolomics in lettuce varieties, not human pharmacogenomics or drug PK/PD parameters. |
| popPK | Cui_2017 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of anti-HBV activity and does not report any pharmacokinetic parameters for lactuca_sativa_whole. |
| popPK | Daniell_2020 | irrelevant | 0 | 0 | The study focuses on the delivery of ACE2/ANG-(1-7) using lettuce as a vehicle, not the pharmacokinetics of lactuca_sativa_whole itself. |
| popPK | Deravel_2014 | irrelevant | 0 | 0 | The paper investigates the biocontrol of lettuce downy mildew using lipopeptides and does not report pharmacokinetic parameters for lactuca_sativa_whole. |
| PGx | Di_2016 | not_relevant | 0 | 0 | The paper analyzes bacterial communities and proteomes in fresh-cut lettuce affected by packaging, containing no pharmacogenomic or pharmacokinetic data. |
| popPK | Dougher_2001 | irrelevant | 0 | 0 | The paper is a plant physiology study on the effect of blue light on lettuce growth, not a pharmacokinetic study of lactuca_sativa_whole as a drug. |
| popPK | EFSA_2018 | irrelevant | 0 | 0 | The paper discusses the pharmacokinetics of PFOS and PFOA, not lactuca_sativa_whole. |
| popPK | EFSA_2020 | irrelevant | 0 | 0 | The paper is a risk assessment of nitrate and nitrite in animal feed and does not contain any pharmacokinetic data for lactuca_sativa_whole. |
| popPK | EFSA_2020_2 | irrelevant | 0 | 0 | The paper discusses perfluoroalkyl substances (PFASs) and does not contain any pharmacokinetic data for lactuca_sativa_whole. |
| popPK | EFSA_2025 | irrelevant | 0 | 0 | The paper is a toxicological risk assessment of bromide and does not contain any pharmacokinetic data for lactuca_sativa_whole. |
| popPK | EFSA_2026 | irrelevant | 0 | 0 | The paper is a microbiological safety assessment of QPS microorganisms and contains no pharmacokinetic data for lactuca_sativa_whole. |
| popPK | Egler_2024 | irrelevant | 0 | 0 | The paper is a phytotoxicity study on Lactuca sativa (lettuce) exposed to rare earth elements, not a pharmacokinetic study of the drug lactuca_sativa_whole. |
| popPK | Eom_2007 | irrelevant | 0 | 0 | no_text gate: only 72 chars of text extracted (&lt; 400) |
| popPK | Fjällborg_2006 | irrelevant | 0 | 0 | The study is a toxicity identification evaluation (TIE) using Lactuca sativa as a test organism for metal toxicity, not a pharmacokinetic study of the plant as a drug. |
| popPK | Gabaldón_2007 | irrelevant | 0 | 0 | The paper describes an analytical method for detecting chlorpyrifos residues in lettuce, not the pharmacokinetics of lactuca_sativa_whole. |
| popPK | Garces-Vega_2025 | irrelevant | 0 | 0 | The paper is a risk assessment modeling the dispersion of E. coli O157:H7 from cattle dust to lettuce, containing no pharmacokinetic data for lactuca_sativa_whole. |
| popPK | García-Gómez_2018 | irrelevant | 0 | 0 | The paper is a phytotoxicity study on ZnO nanoparticles in crops, not a pharmacokinetic study of lactuca_sativa_whole. |
| popPK | Gibson_2015 | irrelevant | 0 | 0 | The paper is an ecological study on the allelopathic effects of antofine from swallow-wort plants, not a pharmacokinetic study of lactuca_sativa_whole. |
| popPK | Gopal_2017 | irrelevant | 0 | 0 | The study focuses on the enzymatic inhibition of alpha-amylase and alpha-glucosidase by lactucaxanthin, not the pharmacokinetic disposition parameters (CL, V, etc.) of the drug. |
| popPK | Gorr_2008 | irrelevant | 0 | 0 | The paper describes the design and antibacterial activity of peptides derived from parotid secretory protein, with no pharmacokinetic data for lactuca_sativa_whole. |
| PGx | Gorr_2008 | not_relevant | 0 | 0 | The paper describes the design and antibacterial activity of peptides, not the pharmacokinetics or pharmacodynamics of lactuca_sativa_whole, nor does it involve pharmacogenomics. |
| popPK | Green_2021 | irrelevant | 0 | 0 | The paper studies the ecological effects of cigarette butts on the macroalga *Ulva lactuca* (sea lettuce), not the pharmacokinetics of the plant *Lactuca sativa* (lettuce). |
| PGx | Grosch_2006 | not_relevant | 0 | 0 | The paper discusses biocontrol agents for plant pathogens and does not report any pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Gutiérrez_2005 | irrelevant | 0 | 0 | The paper reports on fungal metabolites and their effects on lettuce (Lactuca sativa) growth, not the pharmacokinetics of the drug lactuca_sativa_whole. |
| popPK | Hiller_1985 | irrelevant | 0 | 0 | The paper describes biochemical binding kinetics of manganese to chloroplast ATPase in lettuce, not the pharmacokinetics of lactuca_sativa_whole as a drug. |
| popPK | Hiradate_2005 | irrelevant | 0 | 0 | The paper studies plant growth inhibition (allelopathy) in lettuce, not the pharmacokinetics of lactuca_sativa_whole as a drug. |
| popPK | Hossen_2024 | irrelevant | 0 | 0 | The paper is a phytotoxicity study where lettuce (Lactuca sativa) is used as a test plant to measure the growth inhibition effects of Elaeocarpus foribundus extracts, not a pharmacokinetic study of lactuca_sativa_whole. |
| popPK | Hu_2026 | irrelevant | 0 | 0 | The paper describes in vitro antifungal activity and synthetic optimization of mycoleptodiscin A analogues, containing no pharmacokinetic data for lactuca_sativa_whole. |
| popPK | Hurtado_2016 | irrelevant | 0 | 0 | The paper studies the uptake of environmental contaminants (e.g., caffeine, carbamazepine) into lettuce plants, not the pharmacokinetics of lactuca_sativa_whole as a drug. |
| popPK | Ioannou_2023 | irrelevant | 0 | 0 | The paper investigates dietary interventions and pesticide biomarkers, not the pharmacokinetics of lactuca_sativa_whole. |
| popPK | Jawad_2022 | irrelevant | 0 | 0 | The paper is an in-vitro study on the effect of food extracts (including lettuce) on the cytotoxic activity of pitavastatin in ovarian cancer cells, and does not report pharmacokinetic parameters for lactuca_sativa_whole. |
| popPK | Jessing_2009 | irrelevant | 0 | 0 | no_text gate: only 70 chars of text extracted (&lt; 400) |
| popPK | Jin_2012 | irrelevant | 0 | 0 | The paper describes an immunoassay for detecting the insecticide triazophos in food matrices, not a pharmacokinetic study of lactuca_sativa_whole. |
| popPK | Jones_2019 | irrelevant | 0 | 0 | The study uses Lactuca sativa (lettuce) as a bioassay organism to test soil phytotoxicity, not as a subject for pharmacokinetic analysis. |
| PGx | Jung_2023 | not_relevant | 0 | 0 | The paper studies the viability of SARS-CoV-2 on food matrices and disinfectant efficacy, not pharmacogenomics or PK/PD parameters of lactuca_sativa_whole. |
| popPK | Kaddouri_2025 | irrelevant | 0 | 0 | The paper is a survey on healthy food choices and nutrition knowledge in Morocco, containing no pharmacokinetic data for lactuca_sativa_whole. |
| popPK | Kang_2019 | irrelevant | 0 | 0 | The paper is an allelopathy study using Lactuca sativa (lettuce) as a test plant to measure growth inhibition, not a pharmacokinetic study of the drug. |
| popPK | Kenmoku_2014 | irrelevant | 0 | 0 | The paper is a phytochemical study on liverwort diterpenoids using a lettuce seed dormancy assay, not a pharmacokinetic study of lactuca_sativa_whole. |
| popPK | Kim_2017 | irrelevant | 0 | 0 | The study investigates the sleep-inducing effect of lettuce extracts on pentobarbital-induced sleep in animals, but does not report pharmacokinetic parameters (CL, V, ka, etc.) for lactuca_sativa_whole. |
| popPK | Koo_2011 | irrelevant | 0 | 0 | The paper investigates arsenic phytotoxicity in lettuce plants using response surface methodology, not the pharmacokinetics of lactuca_sativa_whole as a drug. |
| popPK | Krupa_1989 | irrelevant | 0 | 0 | The paper is a review of the effects of UV-B, CO2, and ozone on vegetation and contains no pharmacokinetic data for lactuca_sativa_whole. |
| PGx | Kumar_2022 | not_relevant | 0 | 0 | The paper focuses on nitrogen metabolism and gene expression in lettuce plants, not pharmacogenomics or drug pharmacokinetics/pharmacodynamics. |
| popPK | Lai_2019 | irrelevant | 0 | 0 | The paper is a structural biology and bioactivity study of ustilaginoidin monomers from a fungal pathogen, containing no pharmacokinetic data for lactuca_sativa_whole. |
| popPK | Lamb_2010 | irrelevant | 0 | 0 | The study investigates plant tolerance to heavy metals (toxicology) and does not report pharmacokinetic parameters for lactuca_sativa_whole. |
| PGx | Lavres_2019 | not_relevant | 0 | 0 | The paper investigates cadmium bioaccumulation and physiological stress responses in lettuce genotypes, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Le_2012 | irrelevant | 0 | 0 | no_text gate: only 103 chars of text extracted (&lt; 400) |
| popPK | Le_2024 | irrelevant | 0 | 0 | The paper is an allelopathy study measuring growth inhibition of plants (including lettuce) by a chemical, not a pharmacokinetic study of lactuca_sativa_whole. |
| popPK | Lee_2003 | irrelevant | 0 | 0 | The paper describes the development of an ELISA assay for detecting the insecticide acephate, not the pharmacokinetics of lactuca_sativa_whole. |
| popPK | Li_2009 | irrelevant | 0 | 0 | The paper is an ecotoxicology study on the effects of PFOS and PFOA on plants and invertebrates, not a pharmacokinetic study of lactuca_sativa_whole. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of a bacteriophage (vB_SgulP_SP124) in broilers, not the drug lactuca_sativa_whole. |
| popPK | Lia_2024 | irrelevant | 0 | 0 | The paper investigates the bioactive potential of olive mill waste (Olea europaea) and does not study the pharmacokinetics of lactuca_sativa_whole. |
| popPK | Lin_2007 | irrelevant | 0 | 0 | The paper investigates the phytotoxicity of nanoparticles on plant growth and does not report any pharmacokinetic parameters for lactuca_sativa_whole. |
| popPK | Liu_2003 | irrelevant | 0 | 0 | The paper describes a mathematical model for allelopathy (plant-plant chemical interactions) and does not report pharmacokinetic parameters for lactuca_sativa_whole. |
| popPK | Ma_2010 | irrelevant | 0 | 0 | The study investigates the phytotoxicity of nanoparticles on plant root growth and contains no pharmacokinetic data for lactuca_sativa_whole. |
| popPK | Magdaleno_2015 | irrelevant | 0 | 0 | The study assesses the phytotoxicity and genotoxicity of the herbicide imazethapyr using Lactuca sativa as a test organism, rather than measuring the pharmacokinetics of Lactuca sativa as a drug. |
| popPK | Marchand_1999 | irrelevant | 0 | 0 | The study investigates CYP2E1 activity using chlorzoxazone as a probe drug, and while lettuce consumption is mentioned as a dietary covariate, no pharmacokinetic parameters for lactuca_sativa_whole are reported. |
| PGx | Marchand_1999 | not_relevant | 0 | 0 | The study investigates the pharmacokinetics of the probe drug chlorzoxazone, not lactuca_sativa_whole. |
| popPK | Mardani_2015 | irrelevant | 0 | 0 | The study investigates the allelopathic activity of saffron on Lactuca sativa (lettuce) as a test plant, not the pharmacokinetics of Lactuca sativa as a drug. |
| popPK | Mardani_2019 | irrelevant | 0 | 0 | The paper is a plant physiology study on the allelopathic effects of safranal on lettuce, not a pharmacokinetic study of lactuca_sativa_whole. |
| popPK | McGinnis_2019 | irrelevant | 0 | 0 | The study investigates the phytotoxicity and hormone homeostasis of lettuce plants exposed to contaminants, not the pharmacokinetics of lactuca_sativa_whole as a drug. |
| popPK | Meng_2019 | irrelevant | 0 | 0 | The paper focuses on metal toxicity prediction models (BLM) for lettuce as a test organism, not the pharmacokinetics of lactuca_sativa_whole as a drug. |
| popPK | Min_2022 | irrelevant | 0 | 0 | The paper describes the synthesis and biological activity of fungicides/herbicides, using lettuce (Lactuca sativa) as a test organism for herbicidal activity, not as a subject for pharmacokinetic parameter estimation. |
| popPK | Mohammad_2026 | irrelevant | 0 | 0 | The paper studies the uptake of radionuclides (iodine and rhenium) in lettuce plants, not the pharmacokinetics of lactuca_sativa_whole as a drug. |
| popPK | Mondaca_2022 | irrelevant | 0 | 0 | The study is a phytotoxicity and plant physiology investigation using lettuce as a model organism, not a pharmacokinetic study of lactuca_sativa_whole as a drug. |
| PGx | Najafi_2020 | not_relevant | 0 | 0 | The paper investigates the effect of sulfur nanoparticles on lettuce plant physiology, not the pharmacogenomics of a drug in humans. |
| popPK | Nelson_2010 | irrelevant | 0 | 0 | The study investigates the effect of parental diet (including lettuce) on embryological toxicity in sea urchins, not the pharmacokinetics of lactuca_sativa_whole. |
| PGx | Nguyen_2026 | not_relevant | 0 | 0 | The paper studies plant physiology and metabolism in lettuce, not human pharmacogenomics or drug pharmacokinetics/pharmacodynamics. |
| popPK | Ocean_2019 | irrelevant | 0 | 0 | The paper is a longitudinal epidemiological study on mental well-being and diet, containing no pharmacokinetic data for lactuca_sativa_whole. |
| popPK | Ovesen_2011 | irrelevant | 0 | 0 | The paper reports toxicity (EC50) of cyclotides on lettuce, not the pharmacokinetics of lactuca_sativa_whole. |
| popPK | Paladino_2018 | irrelevant | 0 | 0 | no_text gate: only 134 chars of text extracted (&lt; 400) |
| popPK | Pan_2016 | irrelevant | 0 | 0 | The study evaluates the phytotoxicity of veterinary antibiotics on lettuce (Lactuca sativa) as a test organism, not the pharmacokinetics of lactuca_sativa_whole as a drug. |
| popPK | Park_2016 | irrelevant | 0 | 0 | The paper describes a hydroponic lettuce root elongation bioassay for environmental monitoring of metals and wastewaters, not a pharmacokinetic study of lactuca_sativa_whole as a drug. |
| popPK | Pennance_2025 | irrelevant | 0 | 0 | The paper is a study on immune gene expression in snails and does not contain any pharmacokinetic data for lactuca_sativa_whole. |
| popPK | Pennance_2025_2 | irrelevant | 0 | 0 | The paper is a study on immune gene expression in snails and does not contain any pharmacokinetic data for lactuca_sativa_whole. |
| popPK | Pereira_2021 | irrelevant | 0 | 0 | The paper is a review on seaweed diets for neurodegenerative diseases and does not contain pharmacokinetic data for lactuca_sativa_whole. |
| popPK | Perkins_2022 | irrelevant | 0 | 0 | The paper is a field-scale spray drift and plant bioassay study for herbicides (mesotrione/s-metolachlor) and does not report pharmacokinetic parameters for lactuca_sativa_whole. |
| popPK | Piyasena_2015 | irrelevant | 0 | 0 | The paper reports phytotoxicity (IC50) of fungal metabolites on lettuce seeds, not pharmacokinetic parameters for lactuca_sativa_whole. |
| popPK | Puig_2018 | irrelevant | 0 | 0 | The study investigates the phytotoxic effects of Eucalyptus globulus on Lactuca sativa as a target species, not the pharmacokinetics of Lactuca sativa as a drug. |
| popPK | Razavi_2010 | irrelevant | 0 | 0 | The paper describes the bioactivity and allelopathic effects of furanocoumarins on lettuce, not the pharmacokinetics of lactuca_sativa_whole. |
| popPK | Razavi_2011 | irrelevant | 0 | 0 | The paper describes the isolation and biological activity (antimicrobial, phytotoxic, cytotoxic) of a coumarin from Prangos uloptera, not the pharmacokinetics of lactuca_sativa_whole. |
| PGx | Samet_2026 | not_relevant | 0 | 0 | The paper studies plant physiology and stress responses in lettuce varieties, not human pharmacogenomics or drug PK/PD parameters. |
| popPK | Sarkar_2026 | irrelevant | 0 | 0 | The paper is a review of quercetin in COPD and does not contain pharmacokinetic data for lactuca_sativa_whole. |
| PGx | Scherwinski_2008 | not_relevant | 0 | 0 | The paper studies bacterial biocontrol of a plant pathogen in lettuce, not the pharmacokinetics or pharmacodynamics of a drug in humans. |
| PGx | Senizza_2020 | not_relevant | 0 | 0 | The paper investigates the effect of nutrient solution strength on the metabolite profile of lettuce plants, not the pharmacogenomic effect of a gene variant on the PK/PD of a drug. |
| popPK | Shi_2022 | irrelevant | 0 | 0 | The paper describes an electrochemical immunosensor for detecting organophosphorus pesticides in food samples (including lettuce) and does not report any pharmacokinetic parameters for lactuca_sativa_whole. |
| popPK | Shimizu_2005 | irrelevant | 0 | 0 | The paper studies phytotoxic components of a fungus on plants (Lactuca sativa is a test organism, not a drug subject) and contains no pharmacokinetic data. |
| popPK | Si_2026 | irrelevant | 0 | 0 | The paper is a phytotoxicity study on plants (maize and lettuce) and does not report pharmacokinetic parameters for the drug lactuca_sativa_whole. |
| PGx | Sobolev_2007 | not_relevant | 0 | 0 | The paper reports metabolic changes in transgenic lettuce plants, not pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Song_2023 | irrelevant | 0 | 0 | The paper is an ecotoxicology study on nanoparticle toxicity to lettuce plants, not a pharmacokinetic study of lactuca_sativa_whole as a drug. |
| popPK | Sousa_2019 | irrelevant | 0 | 0 | The paper is a toxicology study on winemaking by-products (vinasse) and does not report pharmacokinetic parameters for lactuca_sativa_whole. |
| popPK | Stevens_2003 | irrelevant | 0 | 0 | The study is a phytotoxicity assessment of lead and zinc in soils using lettuce as a test plant, not a pharmacokinetic study of lactuca_sativa_whole as a drug. |
| popPK | Stoddart_1978 | irrelevant | 0 | 0 | The study investigates the temperature dependence of gibberellin response in lettuce hypocotyls (plant physiology) and does not report pharmacokinetic parameters for the drug lactuca_sativa_whole. |
| popPK | Stoddart_1980 | irrelevant | 0 | 0 | The paper studies the interaction of gibberellin A1 with lettuce tissue (plant physiology), not the pharmacokinetics of lactuca_sativa_whole as a drug in an animal or human subject. |
| popPK | Takemura_2012 | irrelevant | 0 | 0 | The study investigates the plant growth inhibitory effects of a compound on lettuce, not the pharmacokinetics of lactuca_sativa_whole as a drug. |
| popPK | Taliwe_2026 | irrelevant | 0 | 0 | The paper is a review of mechanisms of action for Asteraceae botanicals and does not report quantitative pharmacokinetic parameters for lactuca_sativa_whole. |
| popPK | Tamura_2006 | irrelevant | 0 | 0 | The paper reports in-vitro antiviral activity of a compound from lettuce, not pharmacokinetic parameters for the drug lactuca_sativa_whole. |
| PGx | Thomford_2016 | not_relevant | 0 | 0 | The paper studies Launaea taraxacifolia (African Lettuce), not Lactuca sativa (common lettuce), and reports herb-drug interactions/anticancer effects rather than pharmacogenomic effects on PK/PD parameters. |
| PGx | Tichá_2017 | not_relevant | 0 | 0 | The paper characterizes a plant enzyme (GSNOR) in lettuce and cauliflower, not a pharmacogenomic effect on the PK/PD of a drug. |
| popPK | Travaini_2016 | irrelevant | 0 | 0 | The paper studies the herbicidal activity of khellin and visnagin on lettuce (Lactuca sativa) as a test organism, not the pharmacokinetics of lactuca_sativa_whole as a drug. |
| popPK | Tryfon_2021 | irrelevant | 0 | 0 | The study investigates the fungicidal properties and translocation of nanoparticles in lettuce plants, not the pharmacokinetics of lactuca_sativa_whole as a drug. |
| popPK | Tryfon_2022 | irrelevant | 0 | 0 | The study investigates the fungicidal and nematicidal efficacy of copper nanoparticles on lettuce plants, not the pharmacokinetics of lactuca_sativa_whole as a drug. |
| PGx | Tsujimoto_2017 | not_relevant | 0 | 0 | The paper investigates the inhibitory effects of vegetable juices on CYP3A4 activity but does not report any pharmacogenomic effects (gene variants) on the PK/PD of lactuca_sativa_whole. |
| popPK | Tuyen_2018 | irrelevant | 0 | 0 | The paper is a study on the allelopathic effects of Castanea crenata on Lactuca sativa (lettuce) growth, not a pharmacokinetic study of lactuca_sativa_whole as a drug. |
| popPK | Uy_2027 | irrelevant | 0 | 0 | The study is an in vitro phytochemical and enzyme inhibition analysis of lettuce cultivars, not a pharmacokinetic study. |
| popPK | Vaou_2025 | irrelevant | 0 | 0 | The paper is a general review of natural product drug discovery and does not contain any pharmacokinetic data or specific information regarding lactuca_sativa_whole. |
| PGx | Wang_2025 | not_relevant | 0 | 0 | The paper investigates the interaction between microplastics and phthalates in lettuce, not the pharmacogenomics of lactuca_sativa_whole as a drug. |
| PGx | Wang_2025_2 | not_relevant | 0 | 0 | The paper investigates the effect of xylo-oligosaccharides on lettuce growth and immunity, not the effect of human gene variants on the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The paper describes a computational metabolomics framework (TidyMass2) and does not report pharmacokinetic parameters for lactuca_sativa_whole. |
| popPK | Wu_2021 | irrelevant | 0 | 0 | The paper describes an immunoassay for detecting diazinon residues in lettuce, not the pharmacokinetics of lactuca_sativa_whole. |
| popPK | Xu_2026 | irrelevant | 0 | 0 | The paper investigates the antimicrobial properties of the peptide Thanatin in food matrices, not the pharmacokinetics of lactuca_sativa_whole. |
| popPK | Xue_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of warfarin and vitamin K, not lactuca_sativa_whole. |
| popPK | Yamauchi_2015 | irrelevant | 0 | 0 | The paper evaluates plant growth regulatory activity (phytochemistry) of lignans on lettuce, not the pharmacokinetics of lactuca_sativa_whole as a drug. |
| popPK | Yamauchi_2023 | irrelevant | 0 | 0 | The paper is a phytotoxicity study measuring plant growth inhibition (IC50) of synthetic coumarin derivatives on lettuce seedlings, not a pharmacokinetic study of lactuca_sativa_whole as a drug. |
| popPK | Yanagisawa_2021 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of bitter taste receptor responses to sesquiterpene lactones in lettuce, not a pharmacokinetic study of lactuca_sativa_whole. |
| popPK | Yang_2008 | irrelevant | 0 | 0 | The paper describes an ELISA method for detecting carbofuran residues in lettuce and other matrices, containing no pharmacokinetic data for lactuca_sativa_whole. |
| popPK | Zhang_2018 | irrelevant | 0 | 0 | no_text gate: only 153 chars of text extracted (&lt; 400) |
| popPK | Zhou_2021 | irrelevant | 0 | 0 | The paper studies Eucalyptus essential oils and uses Lactuca sativa only as a test organism for phytotoxicity, not as the subject drug for pharmacokinetic analysis. |
| popPK | Zhou_2026 | irrelevant | 0 | 0 | The study focuses on the antimicrobial mechanism of piperonylpiperazine against Pseudomonas aeruginosa and does not report pharmacokinetic parameters for lactuca_sativa_whole. |
| PGx | Šudoma_2021 | not_relevant | 0 | 0 | The paper studies environmental bioaccumulation of fungicides in plants and earthworms, not human pharmacogenomics or PK/PD parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blactuca_sativa_whole%5D&amp;body=Drug%3A%20lactuca_sativa_whole%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_lactuca_sativa_whole%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
