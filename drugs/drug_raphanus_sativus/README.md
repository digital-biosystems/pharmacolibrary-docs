<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Raphanus sativus&quot;}]"></div>

# Raphanus sativus

- **generic name:** Raphanus sativus
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB10650](https://go.drugbank.com/drugs/DB10650) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Raphanus_sativus">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Cuellar-Nuñez_2022_MTS](drugs/drug_raphanus_sativus/pd_Cuellar_Nu_ez_2022_MTS.md) | metabolic activity ← Raphanus sativus extract · direct sigmoid Emax (Hill) effect | — | Cuellar-Nuñez ML et al., Isothiocyanate-Rich Extracts from Cauli…, International journal of en… (2022) | [10.3390/ijerph192214919](https://doi.org/10.3390/ijerph192214919) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Elazab_2022_GI](drugs/drug_raphanus_sativus/pd_Elazab_2022_GI.md) | % Inhibition of T. gondii RH ← Raphanus sativus · inhibition effect | — | Elazab ST et al., Anti-Toxoplasma Activities of Some Egyp…, Acta parasitologica (2022) | [10.1007/s11686-022-00633-2](https://doi.org/10.1007/s11686-022-00633-2) |
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span> | [García-Gómez_2018_shoot_fresh_weight](drugs/drug_raphanus_sativus/pd_Garc_a_G_mez_2018_shoot_fresh_weight.md) | shoot fresh weight ← Zn · direct Emax (saturable) effect | — | García-Gómez C et al., Comparative study of the phytotoxicity…, The Science of the total en… (2018) | [10.1016/j.scitotenv.2018.06.356](https://doi.org/10.1016/j.scitotenv.2018.06.356) |
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (monkey), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">monkey</span> | [Pereira_2024_ARGS](drugs/drug_raphanus_sativus/pd_Pereira_2024_ARGS.md) | ARGS ← M6495 · indirect response — drug inhibits the production of ARGS | — | Pereira JNS et al., Translational pharmacokinetic and pharm…, Journal of pharmacokinetics… (2024) | [10.1007/s10928-024-09958-z](https://doi.org/10.1007/s10928-024-09958-z) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-14 22:03 | 29:12 | 0/0/0 | 2/2/0 | 0/0/0 | 1,231,458/34,226 | einfracz / qwen3.8-27b | 33 | 2/31 | 33/0 | 0 |

## Coverage

- **PubMed hits:** 215 matched, 157 returned
- **screened:** 32  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_15 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Novello_2020.pdf` | Novello N et al., Independent variation in copper toleran…, Plant physiology and bioche… (2020) | pd | 5 | [10.1016/j.plaphy.2020.09.039](https://doi.org/10.1016/j.plaphy.2020.09.039) | [33059265](https://www.ncbi.nlm.nih.gov/pubmed/33059265) | metadata signals extractable PD data (EC50) |
| `Pawłowska_2016.pdf` | Pawłowska B et al., Evaluation of the effect of tetraethyla…, Chemosphere (2016) | pd | 5 | [10.1016/j.chemosphere.2016.01.072](https://doi.org/10.1016/j.chemosphere.2016.01.072) | [26844662](https://www.ncbi.nlm.nih.gov/pubmed/26844662) | metadata signals extractable PD data (EC50) |
| `Anderson_2023.pdf` | Anderson J et al., Investigation of the potential effects…, Chemosphere (2023) | pd | 4 | [10.1016/j.chemosphere.2022.137496](https://doi.org/10.1016/j.chemosphere.2022.137496) | [36502915](https://www.ncbi.nlm.nih.gov/pubmed/36502915) | metadata signals extractable PD data (EC50) |
| `Beevi_2010.pdf` | Beevi SS et al., Polyphenolics profile, antioxidant and…, Plant foods for human nutri… (2010) | pd | 4 | [10.1007/s11130-009-0148-6](https://doi.org/10.1007/s11130-009-0148-6) | [20072818](https://www.ncbi.nlm.nih.gov/pubmed/20072818) | metadata signals extractable PD data (IC50) |
| `Berends_1999.pdf` | Berends AG et al., Biodegradation and ecotoxicity of HFCs…, Archives of environmental c… (1999) | pd | 4 | [10.1007/s002449900454](https://doi.org/10.1007/s002449900454) | [9888959](https://www.ncbi.nlm.nih.gov/pubmed/9888959) | metadata signals extractable PD data (EC50) |
| `Biczak_2017.pdf` | Biczak R, Changes in growth and physiological par…, Plant physiology and bioche… (2017) | pd | 4 | [10.1016/j.plaphy.2017.04.002](https://doi.org/10.1016/j.plaphy.2017.04.002) | [28402912](https://www.ncbi.nlm.nih.gov/pubmed/28402912) | metadata signals extractable PD data (EC50) |
| `Chandra_2004.pdf` | Chandra AK et al., Goitrogenic content of Indian cyanogeni…, The Indian journal of medic… (2004) | pd | 4 |  | [15218979](https://www.ncbi.nlm.nih.gov/pubmed/15218979) | metadata signals extractable PD data (IC50) |
| `Dantas_2023.pdf` | Dantas SBS et al., Phenolic compounds and bioactive extrac…, Natural product research (2023) | pd | 4 | [10.1080/14786419.2022.2115492](https://doi.org/10.1080/14786419.2022.2115492) | [35997245](https://www.ncbi.nlm.nih.gov/pubmed/35997245) | metadata signals extractable PD data (EC50) |
| `Date_2021.pdf` | Date T et al., Verbascoside from Verbena incompta is a…, Bioscience, biotechnology,… (2021) | pd | 4 | [10.1093/bbb/zbab090](https://doi.org/10.1093/bbb/zbab090) | [34003212](https://www.ncbi.nlm.nih.gov/pubmed/34003212) | metadata signals extractable PD data (EC50) |
| `Diaz_2013.pdf` | Diaz Napal GN et al., Phytotoxicity of secondary metabolites…, Chemistry & biodiversity (2013) | pd | 4 | [10.1002/cbdv.201200204](https://doi.org/10.1002/cbdv.201200204) | [23847074](https://www.ncbi.nlm.nih.gov/pubmed/23847074) | metadata signals extractable PD data (IC50) |
| `Fjällborg_2003.pdf` | Fjällborg B et al., Toxicity of copper in sewage sludge, Environment international (2003) | pd | 4 | [10.1016/S0160-4120(02)00121-6](https://doi.org/10.1016/S0160-4120(02)00121-6) | [12605925](https://www.ncbi.nlm.nih.gov/pubmed/12605925) | metadata signals extractable PD data (EC50) |
| `Hao_2012.pdf` | Hao JJ et al., Antimicrobial Activity of Chestnut Extr…, Plant disease (2012) | pd | 4 | [10.1094/PDIS-03-11-0169](https://doi.org/10.1094/PDIS-03-11-0169) | [30727136](https://www.ncbi.nlm.nih.gov/pubmed/30727136) | metadata signals extractable PD data (EC50) |
| `Lin_2007.pdf` | Lin D et al., Phytotoxicity of nanoparticles: inhibit…, Environmental pollution (Ba… (2007) | pd | 4 | [10.1016/j.envpol.2007.01.016](https://doi.org/10.1016/j.envpol.2007.01.016) | [17374428](https://www.ncbi.nlm.nih.gov/pubmed/17374428) | metadata signals extractable PD data (IC50) |
| `Peric_2014.pdf` | Peric B et al., A comparative study of the terrestrial…, Chemosphere (2014) | pd | 4 | [10.1016/j.chemosphere.2014.02.043](https://doi.org/10.1016/j.chemosphere.2014.02.043) | [24630250](https://www.ncbi.nlm.nih.gov/pubmed/24630250) | metadata signals extractable PD data (EC50) |
| `Eagles_2020.pdf` | Eagles SK et al., The Effects of Cruciferous Vegetable-En…, Clinical pharmacology and t… (2020) | pgx | 7 | [10.1002/cpt.1811](https://doi.org/10.1002/cpt.1811) | [32086800](https://www.ncbi.nlm.nih.gov/pubmed/32086800) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |

<sub>queue written 2026-12-14 22:00 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Aissani_2022 | irrelevant | 0 | 0 | The paper reports nematicidal activity (EC50) and antioxidant properties of compounds from Raphanus sativus, not pharmacokinetic parameters. |
| popPK | Aitken_1992 | irrelevant | 0 | 0 | The paper describes a chemiluminescence technique for detecting reactive oxygen species in human sperm and does not report pharmacokinetic parameters for raphanus_sativus. |
| popPK | Anderson_2023 | irrelevant | 0 | 0 | The study is an ecotoxicology investigation of firefighting additives on plants and invertebrates, not a pharmacokinetic study of raphanus_sativus. |
| popPK | Ao_2025 | irrelevant | 0 | 0 | The paper is an ecological risk assessment of microplastics on vegetable growth and does not contain any pharmacokinetic data for raphanus_sativus. |
| popPK | Ayaz_2014 | irrelevant | 0 | 0 | The study investigates the phytochemical and anthelmintic properties of Polygonum hydropiper, not the pharmacokinetics of raphanus_sativus. |
| PGx | Bachmann_2018 | not_relevant | 0 | 0 | The paper studies the metabolism of metamizole in humans and does not involve raphanus_sativus or pharmacogenomic effects. |
| popPK | Back_2018 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for fenofibrate/fenofibric acid, not raphanus_sativus. |
| popPK | Bamford_2011 | irrelevant | 0 | 0 | The paper reports ecotoxicity data (NOEC/EC50) for the plant species *Raphanus sativus* (radish) exposed to sodium tungstate, not pharmacokinetic parameters for a drug named raphanus_sativus. |
| popPK | Baquero_2022 | irrelevant | 0 | 0 | The paper is a review on the environmental fate of antibiotics and does not contain pharmacokinetic data for raphanus_sativus. |
| popPK | Bashar_2023 | irrelevant | 0 | 0 | The paper is an allelopathy study on plant growth inhibition, not a pharmacokinetic study, and contains no PK parameters for raphanus_sativus. |
| popPK | Beevi_2010 | irrelevant | 0 | 0 | The paper reports in-vitro antioxidant and polyphenolic profiles of Raphanus sativus extracts, not pharmacokinetic parameters. |
| popPK | Bemis_2025 | irrelevant | 0 | 0 | The paper studies microbiome composition in a kimchi fermentation model and does not report pharmacokinetic parameters for raphanus_sativus. |
| popPK | Benzarti_2008 | irrelevant | 0 | 0 | The paper is a plant physiology/ecotoxicology study on heavy metal accumulation in radish (Raphanus sativus) and other plants, not a pharmacokinetic study of a drug. |
| popPK | Berends_1999 | irrelevant | 0 | 0 | The paper is an ecotoxicity study of hydrofluorocarbons where *Raphanus sativus* (radish) is used as a test plant, not as a drug subject for pharmacokinetic analysis. |
| popPK | Berends_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of infliximab in humans, not raphanus_sativus. |
| popPK | Biczak_2017 | irrelevant | 0 | 0 | The paper studies the effect of an ionic liquid on plant growth and physiology, not the pharmacokinetics of the drug raphanus_sativus. |
| popPK | Blakely_1988 | irrelevant | 0 | 0 | The paper studies lateral root formation in radish plants in response to auxin, which is a plant physiology study, not a pharmacokinetic study of a drug. |
| popPK | Bühler_2014 | irrelevant | 0 | 0 | The paper describes compartmental models for tracer transport in plant roots (radish, sugar beet, maize), which is a physiological transport study, not a pharmacokinetic study of the drug raphanus_sativus. |
| popPK | Cannavacciuolo_2023 | irrelevant | 0 | 0 | The paper is a phytochemical and in-vitro antioxidant study of Raphanus sativus extracts, containing no pharmacokinetic data or disposition parameters. |
| popPK | Chandra_2004 | irrelevant | 0 | 0 | The study is an in-vitro analysis of anti-thyroidal activity in plant foods and does not report pharmacokinetic parameters for raphanus_sativus. |
| PGx | Charron_2018 | not_relevant | 0 | 0 | The study investigates the effects of diet and BMI on the pharmacokinetics of isothiocyanates from broccoli, not a pharmacogenomic effect on a drug. |
| popPK | Chen_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for rituximab, not raphanus_sativus. |
| popPK | Chen_2023 | irrelevant | 0 | 0 | The paper studies the pesticide indoxacarb in radish (Raphanus sativus) as a crop, not the pharmacokinetics of a drug named raphanus_sativus. |
| popPK | Cheung_1996 | irrelevant | 0 | 0 | The paper is a mechanistic study on endothelial permeability in minimal change disease and does not report pharmacokinetic parameters for raphanus_sativus. |
| popPK | Conaway_2002 | irrelevant | 0 | 0 | The paper is a review of isothiocyanates (ITCs) from cruciferous vegetables, not a pharmacokinetic study of the specific drug raphanus_sativus. |
| popPK | Cuellar-Nuñez_2022 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of isothiocyanates from radish on cancer cells, not a pharmacokinetic study of the drug raphanus_sativus. |
| popPK | Dantas_2023 | irrelevant | 0 | 0 | The paper is a phytochemical study on fungal metabolites using *Raphanus sativus* (radish) only as a biological assay system for allelopathic activity, not as a subject for pharmacokinetic analysis. |
| popPK | Date_2021 | irrelevant | 0 | 0 | The paper describes the plant growth-inhibition activity of verbascoside, not the pharmacokinetics of raphanus_sativus. |
| popPK | Deganutti_2022 | irrelevant | 0 | 0 | The paper is a structural biology and mechanistic study of GLP-1 receptor agonists (GLP-1, exendin-4, etc.) and does not involve the drug raphanus_sativus. |
| popPK | Diaz_2013 | irrelevant | 0 | 0 | no_text gate: only 81 chars of text extracted (&lt; 400) |
| popPK | Doyle_2008 | irrelevant | 0 | 0 | The paper describes the cloning and characterization of an antibody fragment for a mycotoxin, not the pharmacokinetics of raphanus_sativus. |
| popPK | EFSA_2021 | irrelevant | 0 | 0 | The paper is a risk assessment of hexabromocyclododecanes (HBCDDs) in food and does not involve the drug raphanus_sativus or its pharmacokinetics. |
| popPK | EFSA_2026 | irrelevant | 0 | 0 | The paper is a safety and efficacy assessment of the feed additive nicarbazin for chickens, not a pharmacokinetic study of raphanus_sativus. |
| PGx | Eagles_2020 | not_relevant | 0 | 0 | The paper discusses the effects of dietary cruciferous vegetables on drug metabolism, not the effects of a specific gene variant/genotype on the pharmacokinetics or pharmacodynamics of raphanus_sativus. |
| popPK | Elazab_2022 | irrelevant | 0 | 0 | The paper is an in-vitro study on the anti-Toxoplasma activity of plant extracts and does not report any pharmacokinetic parameters. |
| popPK | Erhard_1989 | irrelevant | 0 | 0 | The paper describes the development of an ELISA assay for an organophosphorus compound (MATP) and does not report pharmacokinetic parameters for raphanus_sativus. |
| popPK | Everett_1974 | irrelevant | 0 | 0 | The paper studies phototropism in radish seedlings (Raphanus sativus) as a plant model, not the pharmacokinetics of a drug named raphanus_sativus. |
| PGx | Fan_2020 | not_relevant | 0 | 0 | The paper studies the genetic regulation of anthocyanin biosynthesis in radish (a plant), not the pharmacokinetics or pharmacodynamics of a drug in humans or animals. |
| popPK | Fjällborg_2003 | irrelevant | 0 | 0 | The paper is a toxicity study on copper in sewage sludge using Raphanus sativus as a test organism, not a pharmacokinetic study of the drug raphanus_sativus. |
| popPK | Fourcroy_1980 | irrelevant | 0 | 0 | The paper studies the enzyme kinetics and turnover of phenylalanine ammonia-lyase in radish seedlings, not the pharmacokinetics of the drug raphanus_sativus. |
| popPK | García-Gómez_2018 | irrelevant | 0 | 0 | The paper is a phytotoxicity study on plants (including radish) exposed to ZnO nanoparticles, not a pharmacokinetic study of the drug raphanus_sativus. |
| popPK | Ghayur_2005 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effects (gastrointestinal and uterine tone) of radish extract in isolated tissues, not pharmacokinetic parameters. |
| popPK | Gibson_2004 | irrelevant | 0 | 0 | The paper describes an epidemiological model of a fungal disease in radish plants, not the pharmacokinetics of a drug. |
| popPK | Goggin_2018 | irrelevant | 0 | 0 | The paper studies herbicide resistance mechanisms (transcriptomics, dose-response) in wild radish (Raphanus raphanistrum), not the pharmacokinetics of Raphanus sativus. |
| popPK | Han_2012 | irrelevant | 0 | 0 | The paper studies the toxicological effects of the insecticide chlorantraniliprole on the diamondback moth, not the pharmacokinetics of raphanus_sativus. |
| popPK | Han_2012_2 | irrelevant | 0 | 0 | The paper describes herbicide resistance mechanisms in wild radish (Raphanus sativus) and does not report pharmacokinetic parameters for the drug raphanus_sativus. |
| popPK | Han_2019 | irrelevant | 0 | 0 | The paper studies the allelopathic effects of fungal metabolites on *Raphanus sativus* (turnip) as a test organism, not the pharmacokinetics of a drug named *raphanus_sativus*. |
| PGx | Hanlon_2007 | not_relevant | 0 | 0 | The paper reports the induction of detoxification enzymes by a plant extract in a cell line, but does not report a pharmacogenomic effect (gene variant/genotype) on a PK or PD parameter. |
| popPK | Hao_2012 | irrelevant | 0 | 0 | The paper studies the antimicrobial activity of chestnut extracts against plant pathogens and does not report any pharmacokinetic parameters for raphanus_sativus. |
| popPK | Hoegee-de_1988 | irrelevant | 0 | 0 | The paper describes an immunoassay for fibrinogen and does not involve the drug raphanus_sativus or any pharmacokinetic parameters. |
| popPK | Huang_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and clinical outcomes of busulfan, not raphanus_sativus. |
| popPK | Hur_2026 | irrelevant | 0 | 0 | The study investigates the metabolic and transcriptomic effects of a radish seed extract on obesity in mice, not the pharmacokinetic parameters of the drug raphanus_sativus. |
| popPK | Irshad_1989 | irrelevant | 0 | 0 | The paper is an immunological study on hepatitis B virus antibodies and does not involve the drug raphanus_sativus or any pharmacokinetic parameters. |
| popPK | Islam_2022 | irrelevant | 0 | 0 | The paper is a review on immune system rejuvenation and medicinal plants for COVID-19, containing no pharmacokinetic data for raphanus_sativus. |
| popPK | Jauréguiberry_2005 | irrelevant | 0 | 0 | The paper is a clinical retrospective study of leptospirosis patients and contains no pharmacokinetic data for raphanus_sativus. |
| popPK | Jeong_2005 | irrelevant | 0 | 0 | The study focuses on the pharmacological mechanism of action (motility stimulation) of a radish compound, not on the pharmacokinetic disposition parameters (CL, V, etc.) of the drug raphanus_sativus. |
| PGx | Jia_2023 | not_relevant | 0 | 0 | The paper investigates the mechanism of action of radish seed in rats but does not report any pharmacogenomic effects (gene variants altering PK/PD). |
| popPK | Jukkola_2024 | irrelevant | 0 | 0 | The study investigates cerebrospinal fluid dynamics and lymphatic drainage in response to blood pressure lowering, not the pharmacokinetics of raphanus_sativus. |
| popPK | Kaimuangpak_2022 | irrelevant | 0 | 0 | The paper describes the isolation and characterization of extracellular vesicles from Raphanus sativus microgreens and their in vitro anti-cancer activity, containing no pharmacokinetic data. |
| popPK | Kaimuangpak_2024 | irrelevant | 0 | 0 | The study is an in-vitro metabolomics and cytotoxicity analysis of extracellular vesicles from Raphanus sativus, not a pharmacokinetic study of the plant itself. |
| PGx | Kaplan_1999 | not_relevant | 0 | 0 | The paper studies host-induced selection on nematode populations using molecular markers, not pharmacogenomics or drug PK/PD parameters. |
| popPK | Karak_2024 | irrelevant | 0 | 0 | The paper is a mechanistic and synthetic study of rubrolides as herbicides, using Raphanus sativus (radish) as a biological test system for phytotoxicity and photosynthesis inhibition, not as a subject for pharmacokinetic analysis. |
| PGx | Kebeish_2022 | not_relevant | 0 | 0 | The paper describes the production of recombinant human interferon in plants, not the pharmacogenomics of Raphanus sativus as a drug. |
| popPK | Keum_2006 | irrelevant | 0 | 0 | The paper models tritium uptake in plants (including radish) and does not report pharmacokinetic parameters for the drug raphanus_sativus. |
| popPK | Keyata_2021 | irrelevant | 0 | 0 | The paper is a phytochemical and functional property analysis of plant parts, not a pharmacokinetic study. |
| popPK | Khalil_2022 | irrelevant | 0 | 0 | The paper is a phytochemical analysis of glucosinolates and volatile oils in plant seeds, not a pharmacokinetic study. |
| popPK | Khattak_2011 | irrelevant | 0 | 0 | The paper analyzes the nutrient composition and antioxidant activity of vegetables, including radish, but contains no pharmacokinetic data. |
| PGx | Kim_2016 | not_relevant | 0 | 0 | The paper focuses on the genomic basis of radish domestication and does not report any pharmacokinetic or pharmacodynamic effects of gene variants on drug metabolism. |
| popPK | Kong_2021 | irrelevant | 0 | 0 | The paper is a plant toxicity study measuring nanoparticle effects on root growth, not a pharmacokinetic study of the drug raphanus_sativus. |
| PGx | Kontar_2020 | not_relevant | 0 | 0 | The paper studies cell death mechanisms in leukemia cells, not pharmacokinetic or pharmacodynamic parameters of raphanus_sativus. |
| popPK | Kostka-Rick_1993 | irrelevant | 0 | 0 | The paper is a plant physiology study on radish (Raphanus sativus) as a crop, not a pharmacokinetic study of a drug. |
| PGx | Kuznetsova_2024 | not_relevant | 0 | 0 | The paper focuses on the genetics of spontaneous tumour formation in radish plants, not on the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Lee_1991 | irrelevant | 0 | 0 | The paper describes an immunoassay for tetanus immunoglobulin and does not report pharmacokinetic parameters for raphanus_sativus. |
| popPK | Lee_2012 | irrelevant | 0 | 0 | The study evaluates the hepatoprotective activity of Raphanus sativus enzyme extract using in vitro cytotoxicity assays and in vivo histological/biochemical markers, but does not report any pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Lee_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of sulforaphene (a metabolite of glucoraphanin) in radish seed extracts, not the drug raphanus_sativus itself. |
| PGx | Li_2022 | not_relevant | 0 | 0 | The paper studies the biosynthesis of glucosinolates in radish plants, not the pharmacokinetics or pharmacodynamics of a drug in humans. |
| PGx | Li_2026 | not_relevant | 0 | 0 | The paper investigates the anti-aging effects of radish extract in Drosophila, not the pharmacogenomics of raphanus_sativus as a drug. |
| popPK | Lin_2007 | irrelevant | 0 | 0 | The paper investigates the phytotoxicity of nanoparticles on plant growth and does not report any pharmacokinetic parameters for raphanus_sativus. |
| popPK | Lu_2019 | irrelevant | 0 | 0 | The paper studies herbicide resistance in wild radish (Raphanus raphanistrum) and does not report pharmacokinetic parameters for the drug raphanus_sativus. |
| PGx | Lu_2020 | not_relevant | 0 | 0 | The paper reports on the evolution of herbicide resistance in a wild plant population (Raphanus sativus) via enhanced metabolism, which is an ecological/evolutionary study, not a pharmacogenomic study of a drug's PK/PD parameters in a host organism based on specific gene variants. |
| PGx | Lu_2020_2 | not_relevant | 0 | 0 | The paper studies herbicide resistance in wild radish (Raphanus raphanistrum), not the pharmacogenomics of Raphanus sativus, and does not report human PK/PD parameters. |
| popPK | Luang-In_2021 | irrelevant | 0 | 0 | The study investigates the chemical composition, antioxidant activity, and cytotoxicity of plant extracts, not the pharmacokinetics of the drug raphanus_sativus. |
| PGx | Lutova_2007 | not_relevant | 0 | 0 | The paper discusses plant genetics and tumor formation in radish, not the pharmacokinetics or pharmacodynamics of a drug in humans or animals. |
| popPK | Ma_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of pinoresinol and its glucoside in mice, not the drug raphanus_sativus. |
| popPK | Malik_2018 | irrelevant | 0 | 0 | The paper is an acute toxicology study on azo dyes using *Raphanus sativus* (radish) as a test organism, not a pharmacokinetic study of a drug named raphanus_sativus. |
| popPK | Martins_2019 | irrelevant | 0 | 0 | The paper is a plant toxicology study assessing arsenic effects on radish (Raphanus sativus) growth, not a pharmacokinetic study of the drug raphanus_sativus. |
| PGx | Matsuoka_2002 | not_relevant | 0 | 0 | The paper describes the chemical structure and mutagenicity of a pigment in radish, containing no pharmacogenomic data or PK/PD parameters. |
| PGx | Matsuoka_2008 | not_relevant | 0 | 0 | The paper studies the photoisomerization of a pigment in radish, not a pharmacogenomic effect on a PK/PD parameter. |
| popPK | Minh_2019 | irrelevant | 0 | 0 | The paper is a phytochemical and in-vitro biological activity study of rice leaf essential oil, where Raphanus sativus is used only as a test plant for allelopathic growth inhibition, not as a subject for pharmacokinetic analysis. |
| popPK | Mohanty_1997 | irrelevant | 0 | 0 | The paper describes an in vitro assay for H2O2 release from leukocytes and does not involve the drug raphanus_sativus or any pharmacokinetic parameters. |
| popPK | Mullainadhan_1984 | irrelevant | 0 | 0 | The study investigates the clearance of foreign proteins (HRP and Hb) in mud crabs, not the pharmacokinetics of raphanus_sativus. |
| popPK | Murai-Hatano_2007 | irrelevant | 0 | 0 | The paper studies osmotic water permeability in radish (Raphanus sativus) plant cells, not the pharmacokinetics of a drug. |
| popPK | Njai_2012 | irrelevant | 0 | 0 | The study examines the effect of a radish diet on the pharmacokinetics of DMBA (a carcinogen), not the pharmacokinetics of raphanus_sativus itself. |
| popPK | Novello_2020 | irrelevant | 0 | 0 | The paper is a plant physiology study on copper tolerance in *Raphanus sativus* (radish) and does not report pharmacokinetic parameters for a drug. |
| popPK | Oleszczuk_2010 | irrelevant | 0 | 0 | The paper is a phytotoxicity study using radish (Raphanus sativus) as a test plant to measure sewage sludge toxicity, not a pharmacokinetic study of the drug raphanus_sativus. |
| popPK | Ortaakarsu_2025 | irrelevant | 0 | 0 | The paper studies the in vitro enzyme inhibition and molecular docking of Cardaria draba extract, not the pharmacokinetics of raphanus_sativus. |
| popPK | Pawłowska_2016 | irrelevant | 0 | 0 | The paper is a phytotoxicity study on plants (barley and radish) and does not report pharmacokinetic parameters for the drug raphanus_sativus. |
| popPK | Pereira_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug M6495 (an anti-ADAMTS-5 nanobody), not for raphanus_sativus. |
| popPK | Peric_2011 | irrelevant | 0 | 0 | The paper is an ecotoxicity study on ionic liquids using *Raphanus sativus* (radish) as a test organism, not a pharmacokinetic study of the drug raphanus_sativus. |
| popPK | Peric_2014 | irrelevant | 0 | 0 | The paper is an ecotoxicology study on ionic liquids using *Raphanus sativus* (radish) as a test organism, not a pharmacokinetic study of the drug raphanus_sativus. |
| popPK | Pietrusiak_2026 | irrelevant | 0 | 0 | The paper is a phytotoxicity and environmental chemistry study using *Raphanus sativus* (radish) as a test organism, not a pharmacokinetic study of the drug *Raphanus sativus*. |
| popPK | Pluim_2019 | irrelevant | 0 | 0 | The paper describes an ELISA assay for nivolumab and pembrolizumab, not raphanus_sativus. |
| popPK | Praveena_2022 | irrelevant | 0 | 0 | The paper is a theoretical in silico study on pelargonidin (a flavonoid found in radish) and does not report pharmacokinetic parameters for the drug raphanus_sativus. |
| popPK | Quy_2019 | irrelevant | 0 | 0 | The paper is a phytotoxicity study on radish (Raphanus sativus) as a test plant, not a pharmacokinetic study of the drug raphanus_sativus. |
| popPK | Rasi-Caldogno_1987 | irrelevant | 0 | 0 | The paper describes in-vitro membrane transport mechanisms in radish (Raphanus sativus) and does not report pharmacokinetic parameters for a drug. |
| popPK | Rebeck_2025 | irrelevant | 0 | 0 | The paper describes a yeast-based delivery system for immune checkpoint inhibitors in a mouse cancer model and does not report pharmacokinetic parameters for raphanus_sativus. |
| popPK | Rubin_1994 | irrelevant | 0 | 0 | The paper studies blood-brain barrier disruption in rats using irradiation and HRP perfusion, and does not report pharmacokinetic parameters for raphanus_sativus. |
| popPK | Sharath_2017 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on oxidative stress and gene expression in HepG2 cells, containing no pharmacokinetic parameters for raphanus_sativus. |
| PGx | Shen_2013 | not_relevant | 0 | 0 | The paper analyzes ESTs and genome evolution in radish, not pharmacogenomic effects on PK/PD parameters. |
| popPK | Singh_2019 | irrelevant | 0 | 0 | The study is a toxicological assessment of nanoparticle effects on seed germination, not a pharmacokinetic study of the drug raphanus_sativus. |
| popPK | Sishu_2025 | irrelevant | 0 | 0 | The paper studies the phytochemical and biological properties of Kydia calycina, not the pharmacokinetics of raphanus_sativus. |
| popPK | Smit_1987 | irrelevant | 0 | 0 | The paper studies the endocytosis of lactate dehydrogenase M4 in rat liver macrophages and does not involve the drug raphanus_sativus. |
| popPK | Sonia_2013 | irrelevant | 0 | 0 | The paper studies sesamol and naringenin in a rat Parkinson's disease model and does not involve raphanus_sativus or report any pharmacokinetic parameters. |
| popPK | Steyer_1967 | irrelevant | 0 | 0 | The paper is a plant physiology study on phototropism and geotropism in *Raphanus sativus* (radish) and other plants, not a pharmacokinetic study of a drug. |
| popPK | Strid_2020 | irrelevant | 0 | 0 | The paper describes receptor expression in chondrocytes and is not a pharmacokinetic study of raphanus_sativus. |
| popPK | Subramani_2025 | irrelevant | 0 | 0 | The paper describes a bacterial pathogen of radish (Raphanus sativus) and contains no pharmacokinetic data for the plant itself. |
| PGx | Takahashi_2015 | not_relevant | 0 | 0 | The paper describes the chemical formation of a pigment in radish roots and does not involve pharmacogenomics or pharmacokinetic/pharmacodynamic parameters. |
| popPK | Takashi_2013 | irrelevant | 0 | 0 | The paper describes a dynamic transfer model for 14C radioactivity accumulation in radish plants, not the pharmacokinetics of the drug raphanus_sativus. |
| popPK | Tao_2023 | irrelevant | 0 | 0 | The paper is a review of mirabilite (sodium sulfate), not raphanus_sativus, and explicitly states no pharmacokinetic studies exist for the subject. |
| popPK | Thomas_1986 | irrelevant | 0 | 0 | The paper describes the biological activity of thidiazuron on plant tissues (soybean, radish, tobacco) and is not a pharmacokinetic study of raphanus_sativus. |
| popPK | Tsiami_2024 | irrelevant | 0 | 0 | The paper is a functional genomics study on medulloblastoma and does not involve the drug raphanus_sativus or any pharmacokinetic analysis. |
| PGx | Tsujimoto_2017 | not_relevant | 0 | 0 | The paper investigates the inhibitory effects of vegetable juices on CYP3A4 activity but does not report any pharmacogenomic effects (gene variants) on the PK/PD of raphanus_sativus. |
| popPK | Turek_2018 | irrelevant | 0 | 0 | The paper is a study on the synthesis and herbicidal activity of ammonium haloacetates, using *Raphanus sativus* (radish) as a test organism for phytotoxicity, not as a drug subject for pharmacokinetic analysis. |
| popPK | Tuyen_2018 | irrelevant | 0 | 0 | The paper is a plant physiology study on the allelopathic effects of Castanea crenata on Raphanus sativus (radish) growth, not a pharmacokinetic study of a drug. |
| popPK | Twiner_2011 | irrelevant | 0 | 0 | The study investigates Platycodi radix (a different plant species) and reports pharmacodynamic effects (angiogenesis inhibition) rather than quantitative pharmacokinetic parameters for raphanus_sativus. |
| popPK | Van_2018 | irrelevant | 0 | 0 | The paper is a phytochemical study on the growth-inhibitory effects of Piper methysticum extracts on Raphanus sativus (radish), not a pharmacokinetic study of Raphanus sativus as a drug. |
| popPK | Wahyuningsih_2026 | irrelevant | 0 | 0 | The paper is a review on nanocarrier delivery of phytochemicals for diabetic wound healing and does not report pharmacokinetic parameters for raphanus_sativus. |
| popPK | Wang_2011 | irrelevant | 0 | 0 | The paper investigates polycyclic aromatic hydrocarbon (PAH) uptake in vegetables (including radish) and is not a pharmacokinetic study of the drug raphanus_sativus. |
| popPK | Weening_1987 | irrelevant | 0 | 0 | The paper studies the pathophysiology of proteinuria in rats using BSA and tracer proteins, not the pharmacokinetics of raphanus_sativus. |
| PGx | Xin_2017 | not_relevant | 0 | 0 | The paper studies cadmium uptake in radish plants, not the pharmacokinetics or pharmacodynamics of a drug in humans or animals. |
| popPK | Yang_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of sulforaphene (SFE), a compound from radish seeds, not the drug raphanus_sativus. |
| popPK | Yang_2024 | irrelevant | 0 | 0 | The paper describes the synthesis and antifungal activity of cuminic acid derivatives, not the pharmacokinetics of raphanus_sativus. |
| PGx | Yi_2020 | not_relevant | 0 | 0 | The paper studies plant heterosis in a hybrid between Brassica rapa and Raphanus sativus, not pharmacogenomics of a drug. |
| popPK | Zeb_2014 | irrelevant | 0 | 0 | The paper investigates the phytochemical and toxicological properties of Isodon rugosus, not the pharmacokinetics of raphanus_sativus. |
| PGx | Zhang_2013 | not_relevant | 0 | 0 | The paper analyzes gene expression in radish plants, not the pharmacokinetics or pharmacodynamics of a drug in humans or animals. |
| popPK | Zhang_2019 | irrelevant | 0 | 0 | The paper is an in-vitro study on adenosine deaminase inhibition by plant extracts, with no pharmacokinetic parameters reported for Raphanus sativus. |
| PGx | Zhang_2026 | not_relevant | 0 | 0 | The paper discusses plant genetics and heterosis in radish, not pharmacogenomics or drug pharmacokinetics/pharmacodynamics. |
| popPK | Zhou_2021 | irrelevant | 0 | 0 | The paper studies the phytotoxic effects of Eucalyptus essential oil on Raphanus sativus (radish) as a test plant, not the pharmacokinetics of Raphanus sativus as a drug. |
| popPK | de_1990 | irrelevant | 0 | 0 | The paper is a surgical study on spinal cord transection in cats and does not report pharmacokinetic parameters for raphanus_sativus. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Braphanus_sativus%5D&amp;body=Drug%3A%20raphanus_sativus%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_raphanus_sativus%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
