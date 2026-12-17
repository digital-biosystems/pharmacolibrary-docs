<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Hawthorn leaf with flower&quot;}]"></div>

# Hawthorn leaf with flower

- **generic name:** Hawthorn leaf with flower
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15839](https://go.drugbank.com/drugs/DB15839) · **PubChem:** none

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Torres-Ortiz_2020_vasorelaxing_effect](drugs/drug_hawthorn_leaf_with_flower/pd_Torres_Ortiz_2020_vasorelaxing_effect.md) | vasorelaxing effect ← methanol extract of the flowers of Crataegus gracilior · direct Emax (saturable) effect | — | Torres-Ortiz DA et al., Vasorelaxing effect and possible chemic…, Natural product research (2020) | [10.1080/14786419.2019.1577833](https://doi.org/10.1080/14786419.2019.1577833) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 09:56 | 14:50 | 0/0/0 | 1/0/0 | 0/0/0 | 585,294/16,109 | einfracz / qwen3.8-27b | 19 | 16/3 | 19/0 | 0 |

## Coverage

- **PubMed hits:** 95 matched, 79 returned
- **screened:** 18  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_14 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Ying_2012.pdf` | Ying XX et al., Pharmacokinetics of vitexin-4″-O-glucos…, European journal of drug me… (2012) | popPK | 10 | [10.1007/s13318-011-0071-8](https://doi.org/10.1007/s13318-011-0071-8) | [22058050](https://pubmed.ncbi.nlm.nih.gov/22058050) | The study reports quantitative PK parameters (CL, half-life, compartmental model) for vitexin-4″-O-glucoside, a main component of hawthorn leaf, in rats, but the specific numeric values are not present in the provided evidence text. |
| `Abuashwashi_2016.pdf` | Abuashwashi MA et al., Geographic origin influences the phenol…, Pharmaceutical biology (2016) | pd | 4 | [10.1080/13880209.2016.1179769](https://doi.org/10.1080/13880209.2016.1179769) | [27226067](https://www.ncbi.nlm.nih.gov/pubmed/27226067) | metadata signals extractable PD data (IC50) |
| `Al-Mazaideh_2022.pdf` | Al-Mazaideh GM et al., Phytochemical composition and bioactivi…, Heliyon (2022) | pd | 4 | [10.1016/j.heliyon.2022.e11516](https://doi.org/10.1016/j.heliyon.2022.e11516) | [36468128](https://www.ncbi.nlm.nih.gov/pubmed/36468128) | metadata signals extractable PD data (IC50) |
| `Al-Mustafa_2008.pdf` | Al-Mustafa AH et al., Antioxidant activity of some Jordanian…, Pakistan journal of biologi… (2008) | pd | 4 | [10.3923/pjbs.2008.351.358](https://doi.org/10.3923/pjbs.2008.351.358) | [18817155](https://www.ncbi.nlm.nih.gov/pubmed/18817155) | metadata signals extractable PD data (IC50) |
| `Aslam_2017.pdf` | Aslam S et al., Synergistic interactions of polyphenols…, Pakistan journal of pharmac… (2017) | pd | 4 |  | [29039328](https://www.ncbi.nlm.nih.gov/pubmed/29039328) | metadata signals extractable PD data (IC50) |
| `Kumar_2026.pdf` | Kumar A et al., Phytochemical investigation and spectra…, Natural product research (2026) | pd | 4 | [10.1080/14786419.2024.2411375](https://doi.org/10.1080/14786419.2024.2411375) | [39370978](https://www.ncbi.nlm.nih.gov/pubmed/39370978) | metadata signals extractable PD data (IC50) |
| `Lucconi_2014.pdf` | Lucconi G et al., Formulation of microspheres containing…, Pharmaceutical development… (2014) | pd | 4 | [10.3109/10837450.2012.752387](https://doi.org/10.3109/10837450.2012.752387) | [23301945](https://www.ncbi.nlm.nih.gov/pubmed/23301945) | metadata signals extractable PD data (EC50) |
| `López-Fitz_2025.pdf` | López-Fitz D et al., Vasodilator activity of methanol extrac…, Natural product research (2025) | pd | 4 | [10.1080/14786419.2025.2486334](https://doi.org/10.1080/14786419.2025.2486334) | [40176713](https://www.ncbi.nlm.nih.gov/pubmed/40176713) | metadata signals extractable PD data (EC50) |
| `Popovic-Milenkovic_2014.pdf` | Popovic-Milenkovic MT et al., Antioxidant and anxiolytic activities o…, Acta poloniae pharmaceutica (2014) | pd | 4 |  | [25272648](https://www.ncbi.nlm.nih.gov/pubmed/25272648) | metadata signals extractable PD data (IC50) |
| `Torres-Ortiz_2020.pdf` | Torres-Ortiz DA et al., Vasorelaxing effect and possible chemic…, Natural product research (2020) | pd | 4 | [10.1080/14786419.2019.1577833](https://doi.org/10.1080/14786419.2019.1577833) | [30864868](https://www.ncbi.nlm.nih.gov/pubmed/30864868) | metadata signals extractable PD data (EC50) |
| `Zhang_2023.pdf` | Zhang DD et al., Four pair of enantiomeric benzofuran li…, Natural product research (2023) | pd | 4 | [10.1080/14786419.2021.2007094](https://doi.org/10.1080/14786419.2021.2007094) | [34822252](https://www.ncbi.nlm.nih.gov/pubmed/34822252) | metadata signals extractable PD data (IC50) |
| `Zhang_2025.pdf` | Zhang R et al., Inhibition of pancreatic lipase and cho…, International journal of bi… (2025) | pd | 4 | [10.1016/j.ijbiomac.2025.143680](https://doi.org/10.1016/j.ijbiomac.2025.143680) | [40316100](https://www.ncbi.nlm.nih.gov/pubmed/40316100) | metadata signals extractable PD data (IC50) |
| `Čulum_2025.pdf` | Čulum D et al., The investigation of selected bioactive…, Natural product research (2025) | pd | 4 | [10.1080/14786419.2024.2367009](https://doi.org/10.1080/14786419.2024.2367009) | [38949524](https://www.ncbi.nlm.nih.gov/pubmed/38949524) | metadata signals extractable PD data (IC50) |
| `Li_2026.pdf` | Li R et al., Enhancement of ursolic acid (UA), an ac…, Food research international… (2026) | pgx | 7 | [10.1016/j.foodres.2026.119431](https://doi.org/10.1016/j.foodres.2026.119431) | [42215098](https://www.ncbi.nlm.nih.gov/pubmed/42215098) | metadata signals extractable PGX data (UGT1A1, PK/PD-context) |

<sub>queue written 2026-12-15 09:55 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abuashwashi_2016 | irrelevant | 0 | 0 | no_text gate: only 117 chars of text extracted (&lt; 400) |
| popPK | Aggarwal_2025 | irrelevant | 0 | 0 | The paper is a narrative review of nutraceuticals in cancer and does not contain any pharmacokinetic data or parameters for hawthorn_leaf_with_flower. |
| popPK | Al-Mazaideh_2022 | irrelevant | 0 | 0 | no_text gate: only 225 chars of text extracted (&lt; 400) |
| PGx | Al-Momany_2019 | not_relevant | 0 | 0 | The paper reports a drug-herb interaction (Hawthorn affecting Warfarin INR) and mentions pharmacogenetic testing for Warfarin, but does not report a pharmacogenomic effect on the PK/PD of Hawthorn. |
| popPK | Al-Mustafa_2008 | irrelevant | 0 | 0 | The study evaluates antioxidant activity and phenolic content of medicinal plants, including Crataegus azarolus (hawthorn), but contains no pharmacokinetic data. |
| popPK | Ali_2017 | irrelevant | 0 | 0 | The paper reports in vitro cholinesterase inhibition and molecular docking of compounds isolated from Crataegus oxyacantha, containing no pharmacokinetic data. |
| popPK | Ali_2021 | irrelevant | 0 | 0 | The study focuses on the synthesis and urease inhibitory activity of nanoparticles, not the pharmacokinetics of hawthorn. |
| popPK | Ammon_1981 | irrelevant | 0 | 0 | no_text gate: only 90 chars of text extracted (&lt; 400) |
| popPK | Ammon_1981_2 | irrelevant | 0 | 0 | no_text gate: only 85 chars of text extracted (&lt; 400) |
| popPK | Ao_2020 | irrelevant | 0 | 0 | The study focuses on chemical composition and pharmacodynamic effects (myocardial protection) rather than pharmacokinetic parameters. |
| popPK | Arora_2018 | irrelevant | 0 | 0 | The paper reports the isolation of nalidixic acid from a Streptomyces strain found in the rhizosphere of Crataegus oxycantha (hawthorn) and contains no pharmacokinetic data for hawthorn. |
| popPK | Aslam_2017 | irrelevant | 0 | 0 | no_text gate: only 81 chars of text extracted (&lt; 400) |
| popPK | Barros_2011 | irrelevant | 0 | 0 | The study is a chemical and bioactivity characterization of Crataegus monogyna parts, not a pharmacokinetic study. |
| popPK | Boukerouis_2025 | irrelevant | 0 | 0 | The study focuses on the anti-inflammatory mechanism of fupenzic acid (a specific compound) using in vitro and in silico methods, without reporting quantitative population pharmacokinetic parameters for hawthorn leaf with flower. |
| popPK | Brixius_2006 | irrelevant | 0 | 0 | The study investigates the mechanism of vasorelaxation (pharmacodynamics) in isolated vessels, not pharmacokinetic disposition parameters. |
| popPK | Cayuela_2011 | irrelevant | 0 | 0 | The paper is an ecological study on honeybee pollination of hawthorn plants, not a pharmacokinetic study of the drug hawthorn_leaf_with_flower. |
| popPK | Chang_2002 | irrelevant | 0 | 0 | The paper is a review that explicitly states pharmacokinetic research is necessary, implying no original quantitative PK data is reported. |
| popPK | Chen_2013 | irrelevant | 0 | 0 | The study is an in-vitro analysis of antioxidant activity and chemical composition, containing no pharmacokinetic data. |
| popPK | Chen_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetic interaction of fenofibrate with hawthorn (Crataegus pinnatifida), not the pharmacokinetics of hawthorn itself, and no quantitative PK parameters for hawthorn are reported. |
| popPK | Chi_2024 | irrelevant | 0 | 0 | The study focuses on pharmacodynamics (hypotensive effect) and mechanism (metabolomics/gene expression) rather than pharmacokinetic parameters. |
| popPK | Chowdhury_2014 | irrelevant | 0 | 0 | The study reports in-vitro enzyme inhibition (IC50, Ki) for antidiabetic activity, not pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Chu_2003 | irrelevant | 0 | 0 | The study investigates the antioxidant properties of a Crataegus extract in vitro and does not report any pharmacokinetic parameters. |
| popPK | DORNER_1955 | irrelevant | 0 | 0 | no_text gate: only 78 chars of text extracted (&lt; 400) |
| popPK | DORNER_1955_2 | irrelevant | 0 | 0 | no_text gate: only 69 chars of text extracted (&lt; 400) |
| popPK | Eghlima_2025 | irrelevant | 0 | 0 | The paper is a phytochemical and morphological study of Crataegus persica fruits, containing no pharmacokinetic data or disposition parameters. |
| popPK | Ganie_2016 | irrelevant | 0 | 0 | The study focuses on antioxidant and cytotoxic effects of Crataegus songarica extract, not pharmacokinetic parameters. |
| PGx | Gawel_2019 | not_relevant | 0 | 0 | The paper studies a mixture of natural extracts (MIX2) for anti-cancer effects and does not report pharmacogenomic effects on the PK/PD of hawthorn_leaf_with_flower. |
| popPK | Gong_2018 | irrelevant | 0 | 0 | The study investigates the anti-atherosclerotic effects of Crataegus pinnatifida (hawthorn) and Salvia miltiorrhiza extracts in rats, reporting biochemical markers (lipids, cytokines) rather than pharmacokinetic parameters (CL, V, ka). |
| popPK | Haroutounian_2026 | irrelevant | 0 | 0 | The paper is an in-vitro phytochemical and antiviral screening study of Rosaceae plants, not a pharmacokinetic study, and contains no PK parameters for hawthorn. |
| popPK | Hernández-Pérez_2014 | irrelevant | 0 | 0 | The study reports in-vitro vasorelaxant activity (EC50) and chemical composition, not pharmacokinetic parameters. |
| popPK | Hu_2018 | irrelevant | 0 | 0 | The study investigates the neuroprotective mechanism of vitexin (a flavonoid from hawthorn) in Parkinson's disease models and does not report any pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Huang_2013 | irrelevant | 0 | 0 | The paper reports on the isolation and in-vitro biological activities (cytotoxicity and antioxidant) of compounds from Crataegus pinnatifida seeds, containing no pharmacokinetic data. |
| popPK | Kumar_2026 | irrelevant | 0 | 0 | The study focuses on phytochemical isolation, antioxidant activity, and molecular docking of compounds from Pyracantha crenulata (a different plant species), with no pharmacokinetic data for hawthorn. |
| popPK | Lee_2026 | irrelevant | 0 | 0 | The paper is a survey on natural health product usage and coding feasibility, containing no pharmacokinetic data for hawthorn. |
| popPK | Li_2015 | irrelevant | 0 | 0 | The study focuses on the efficacy of soy isoflavones for menopausal hot flashes and does not involve hawthorn_leaf_with_flower or its pharmacokinetics. |
| PGx | Li_2026 | not_relevant | 0 | 0 | The study investigates drug-drug interactions (UA affecting THSG PK) and mechanistic pathways, but does not report pharmacogenomic effects (gene variants) on the PK/PD of hawthorn. |
| popPK | Lin_2022 | irrelevant | 0 | 0 | The paper is an in-vitro study on the antioxidant and anti-α-glucosidase activities of Crataegus pinnatifida extracts, containing no pharmacokinetic data. |
| popPK | Liu_2010 | relevant | 10 | 2 | The study reports pharmacokinetic parameters (CL, AUC, half-life) for hyperoside (a major constituent of hawthorn leaf) in rats, but the specific numeric values for CL and half-life are contained in Table 4 which is not provided in the evidence, only AUC values are visible in the text fragments. |
| PGx | Liu_2026 | not_relevant | 0 | 0 | The paper is a review of molecular mechanisms underlying fruit quality formation in hawthorn, not a pharmacogenomic study of drug PK/PD parameters. |
| popPK | Lucconi_2014 | irrelevant | 0 | 0 | The study focuses on the formulation and in-vitro antioxidant activity of hawthorn microspheres, reporting no pharmacokinetic parameters. |
| popPK | López-Fitz_2025 | irrelevant | 0 | 0 | The study focuses on the vasodilator activity and chemical characterization of a Crataegus extract, not on the pharmacokinetic parameters (CL, V, ka, etc.) of hawthorn_leaf_with_flower. |
| popPK | Maldonado-Cubas_2020 | irrelevant | 0 | 0 | The study evaluates cytotoxic activity in breast cancer cells (in vitro) and does not report any pharmacokinetic parameters. |
| popPK | Moldovan_2021 | irrelevant | 0 | 0 | The paper is a study on the drying process and chemical composition (phenolic profile) of hawthorn and barberry fruits, containing no pharmacokinetic data. |
| popPK | Moon_2010 | irrelevant | 0 | 0 | The study focuses on the in vitro enzymatic inhibition of collagenase and gelatinase by procyanidins, not on the pharmacokinetic disposition of hawthorn. |
| popPK | Paun_2024 | irrelevant | 0 | 0 | The study focuses on the extraction, chemical composition, and in vitro antioxidant/antidiabetic activity of hawthorn fruit extracts, containing no pharmacokinetic data. |
| popPK | Popovic-Milenkovic_2014 | irrelevant | 0 | 0 | The study investigates antioxidant and anxiolytic activities of Crataegus nigra berries, not the pharmacokinetics of hawthorn leaf with flower. |
| popPK | Rabiei_2012 | irrelevant | 0 | 0 | The study is an in-vitro analysis of antioxidant activity and phenolic content, containing no pharmacokinetic parameters. |
| popPK | Ramazanova_2026 | irrelevant | 0 | 0 | The paper is a phytochemical and anti-inflammatory study of Iris songarica, not a pharmacokinetic study of hawthorn_leaf_with_flower. |
| popPK | Sammari_2024 | irrelevant | 0 | 0 | The study evaluates the protective effect of Crataegus azarolus berries decoction on ulcerative colitis in rats and does not report any pharmacokinetic parameters for hawthorn leaf with flower. |
| popPK | Shang_2020 | irrelevant | 0 | 0 | The study focuses on the cytotoxic effects and mechanisms of lignans in Hep3B cells, not on the pharmacokinetics of hawthorn leaf with flower. |
| popPK | Sharifi_2013 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological screening for ACE inhibition and antioxidant activity, not a pharmacokinetic study, and reports no disposition parameters (CL, V, t1/2) for hawthorn. |
| popPK | Tadić_2008 | irrelevant | 0 | 0 | The study investigates pharmacological activities (anti-inflammatory, gastroprotective, antimicrobial) and chemical composition, but does not report any pharmacokinetic parameters. |
| popPK | Talath_2026 | irrelevant | 0 | 0 | The paper is a review of natural supplements (curcumin, quercetin, etc.) in breast cancer and does not mention hawthorn_leaf_with_flower or provide any pharmacokinetic parameters for it. |
| popPK | Tankanow_2003 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for digoxin (the subject drug), not for hawthorn_leaf_with_flower, which was used as a co-administered herbal supplement to test for interactions. |
| popPK | Torres-Ortiz_2020 | irrelevant | 0 | 0 | The study assesses vasorelaxing effects and chemical markers in rat aortic rings, not pharmacokinetic parameters. |
| popPK | Wahabi_2025 | irrelevant | 0 | 0 | The study investigates gastrointestinal motility, smooth muscle contractility, and glucose tolerance, but does not report pharmacokinetic parameters (CL, V, ka, etc.) for hawthorn. |
| popPK | Wang_2011 | irrelevant | 0 | 0 | The study focuses on the antioxidant and anticataract effects of hawthorn leaf extract, not on pharmacokinetic parameters. |
| popPK | Wang_2023 | irrelevant | 0 | 0 | The paper is a review of hyperoside, a specific compound, and does not report quantitative pharmacokinetic parameters for the drug hawthorn_leaf_with_flower. |
| popPK | Wei_2025 | irrelevant | 0 | 0 | The study investigates the mechanism of action of Crataegus pinnatifida polysaccharide in treating colitis in mice, not the pharmacokinetics of hawthorn leaf with flower. |
| popPK | Xu_2022 | irrelevant | 0 | 0 | The paper is a review of hyperoside, a specific flavonoid, and does not report population pharmacokinetic parameters for the drug hawthorn_leaf_with_flower. |
| popPK | Xu_2023 | irrelevant | 0 | 0 | The paper is a plant pathology study on a fungal pathogen (Alternaria alternata) and fungicide sensitivity, containing no pharmacokinetic data for hawthorn_leaf_with_flower. |
| popPK | Ying_2012 | relevant | 10 | 2 | The study reports quantitative PK parameters (CL, half-life, compartmental model) for vitexin-4″-O-glucoside, a main component of hawthorn leaf, in rats, but the specific numeric values are not present in the provided evidence text. |
| popPK | Zhang_2023 | irrelevant | 0 | 0 | The paper is a phytochemical study focusing on the isolation and structural characterization of lignans from Crataegus pinnatifida fruits, with no pharmacokinetic data or disposition parameters reported. |
| popPK | Zhang_2025 | irrelevant | 0 | 0 | The study focuses on in-vitro enzyme inhibition mechanisms (pancreatic lipase) and binding kinetics, not pharmacokinetic disposition parameters. |
| popPK | Zhao_2019 | irrelevant | 0 | 0 | The paper reports on the isolation of compounds from Crataegus pinnatifida (hawthorn) and their cytotoxicity in vitro, containing no pharmacokinetic data. |
| popPK | Zhao_2021 | irrelevant | 0 | 0 | The paper is a phytochemical study isolating and characterizing new compounds from Crataegus pinnatifida fruits, with no pharmacokinetic data or disposition parameters reported. |
| popPK | Čulum_2025 | irrelevant | 0 | 0 | The paper investigates chemical composition and antioxidant properties of hawthorn extracts, not pharmacokinetic parameters. |
| popPK | Šavikin_2017 | irrelevant | 0 | 0 | The study focuses on phenolic profiles and in-vitro antioxidant/anti-inflammatory activity, not pharmacokinetics. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bhawthorn_leaf_with_flower%5D&amp;body=Drug%3A%20hawthorn_leaf_with_flower%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_hawthorn_leaf_with_flower%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
