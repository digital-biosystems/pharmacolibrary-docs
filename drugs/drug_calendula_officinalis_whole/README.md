<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Calendula officinalis whole&quot;}]"></div>

# Calendula officinalis whole

- **generic name:** Calendula officinalis whole
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14315](https://go.drugbank.com/drugs/DB14315) · **PubChem:** none

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Azizli_2026_cell_viability](drugs/drug_calendula_officinalis_whole/pd_Azizli_2026_cell_viability.md) | cell viability ← Calendula officinalis oil · direct sigmoid Emax (Hill) effect | — | Azizli E et al., Dose-Dependent Cytotoxicity of Calendul…, The Journal of craniofacial… (2026) | [10.1097/SCS.0000000000012571](https://doi.org/10.1097/SCS.0000000000012571) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Manhas_2026_2_WC](drugs/drug_calendula_officinalis_whole/pd_Manhas_2026_2_WC.md) | wound closure biomarker turnover ← calendula_officinalis_whole | — | Manhas D et al., Polyherbal gel formulation with Solanum…, Journal of biomaterials app… (2026) | [10.1177/08853282251374422](https://doi.org/10.1177/08853282251374422) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 21:00 | 8:16 | 0/0/0 | 2/0/0 | 0/0/0 | 376,146/10,266 | einfracz / qwen3.8-27b | 10 | 2/8 | 10/0 | 0 |

## Coverage

- **PubMed hits:** 47 matched, 45 returned
- **screened:** 10  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Nikmehr_2014.pdf` | Nikmehr B et al., In vitro anti-leishmanial activity of m…, Chinese journal of natural… (2014) | pd | 4 | [10.1016/S1875-5364(14)60066-2](https://doi.org/10.1016/S1875-5364(14)60066-2) | [24969522](https://www.ncbi.nlm.nih.gov/pubmed/24969522) | metadata signals extractable PD data (IC50) |
| `Sekhara_2025.pdf` | Sekhara I et al., Calendula arvensis L. extracts: GC-MS a…, Pakistan journal of pharmac… (2025) | pd | 4 | [10.36721/PJPS.2025.38.4.REG.13113.1](https://doi.org/10.36721/PJPS.2025.38.4.REG.13113.1) | [40761059](https://www.ncbi.nlm.nih.gov/pubmed/40761059) | metadata signals extractable PD data (IC50) |
| `Zaki_2021.pdf` | Zaki AA et al., New sesquiterpene glycoside ester with…, Natural product research (2021) | pd | 4 | [10.1080/14786419.2020.1747457](https://doi.org/10.1080/14786419.2020.1747457) | [32237889](https://www.ncbi.nlm.nih.gov/pubmed/32237889) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-12 20:59 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | A_2020 | irrelevant | 0 | 0 | This is a pharmacodynamic study (antimicrobial, reparative, anti-inflammatory) on a gel containing Aloe vera and Oak bark, where Calendula ointment serves only as a comparator, and no pharmacokinetic parameters are reported. |
| popPK | Abudunia_2017 | irrelevant | 0 | 0 | The study investigates the in-vitro antimicrobial, antioxidant, and cytotoxic activities of *Calendula arvensis* extracts, reporting no pharmacokinetic parameters or disposition data. |
| popPK | Abutaha_2019 | irrelevant | 0 | 0 | The paper is an in-vitro cytotoxicity study on a different plant species (Calendula arvensis) and does not report pharmacokinetic parameters for Calendula officinalis. |
| popPK | Al-Saleem_2018 | irrelevant | 0 | 0 | The paper reports phytochemical analysis, antimicrobial, and antitumor activities, containing no pharmacokinetic parameters. |
| popPK | Aydin_2024 | irrelevant | 0 | 0 | The study focuses on the synthesis of nanoparticles and in vitro antioxidant/wound healing properties, not pharmacokinetics. |
| popPK | Azizli_2026 | irrelevant | 0 | 0 | The study is an in-vitro cytotoxicity assay measuring cell viability (IC50), not a pharmacokinetic study reporting disposition parameters like clearance, volume, or half-life. |
| popPK | Bashir_2006 | irrelevant | 0 | 0 | The study describes in-vitro spasmolytic and spasmogenic mechanisms in isolated gut preparations and does not report pharmacokinetic parameters. |
| popPK | Bednarczyk-Cwynar_2026 | irrelevant | 0 | 0 | The paper studies oleanolic acid derivatives and does not investigate the pharmacokinetics of calendula_officinalis_whole. |
| popPK | Bilušić_2024 | irrelevant | 0 | 0 | The study is an in-vitro analysis of flavonoids and antioxidant/antiproliferative activity, containing no pharmacokinetic data. |
| popPK | Cordova_2002 | irrelevant | 0 | 0 | The study investigates the antioxidant properties of a Calendula extract in vitro and contains no pharmacokinetic parameters. |
| popPK | El-Sawy_2024 | irrelevant | 0 | 0 | The study investigates the antibacterial and antibiofilm properties of plant extracts (including Calendula officinalis) against foodborne pathogens, containing no pharmacokinetic parameters. |
| popPK | Elias_1990 | irrelevant | 0 | 0 | The paper reports on the antimutagenic activity of isolated saponins using an in vitro Salmonella assay, not the pharmacokinetics of the whole drug. |
| popPK | Grati_2022 | irrelevant | 0 | 0 | The paper is a phytochemical and antioxidant activity study of *Calendula aegyptiaca* (not *C. officinalis* whole) and contains no pharmacokinetic parameters. |
| popPK | Gravina_2022 | irrelevant | 0 | 0 | The paper is a metabolomics study analyzing the chemical composition (fatty acids, phospholipids) of plant extracts, not a pharmacokinetic study. |
| PGx | Gómez_2019 | not_relevant | 0 | 0 | The paper discusses the mechanism of action of marigold extract in cancer cells but does not report any pharmacogenomic analysis or specific gene variants affecting PK/PD parameters. |
| popPK | Hwang_2026 | irrelevant | 0 | 0 | The paper is a review of intravaginal formulations that does not focus on calendula officinalis or report pharmacokinetic parameters for it. |
| popPK | Kadowaki_2023 | irrelevant | 0 | 0 | The paper is a study on the isolation of compounds and their in-vitro inhibitory activity against COMT, containing no pharmacokinetic data for the whole plant or its constituents. |
| popPK | Koyama_2026 | irrelevant | 0 | 0 | This is a general review of plant-derived products for dementia and does not contain pharmacokinetic data for Calendula officinalis. |
| popPK | Lehbili_2017 | irrelevant | 0 | 0 | The paper focuses on the phytochemical isolation and antibacterial/cytotoxic activity of saponins, containing no pharmacokinetic data for the plant extract. |
| popPK | Manhas_2026 | irrelevant | 0 | 0 | The study focuses on Moringa oleifera for wound healing, using Calendula only as a comparator agent, with no PK parameters reported. |
| popPK | Manhas_2026_2 | irrelevant | 0 | 0 | The study evaluates a polyherbal gel for wound healing and uses Calendula only as a comparator, containing no pharmacokinetic parameters for calendula_officinalis_whole. |
| popPK | Martins_2023 | irrelevant | 0 | 0 | The study focuses on chemical characterization, bioactivity, and toxicity of plant extracts, containing no pharmacokinetic parameters for calendula_officinalis_whole. |
| popPK | Miguel_2016 | irrelevant | 0 | 0 | The paper focuses on chemical characterization and in-vitro bioactive properties, not pharmacokinetics. |
| popPK | Milenković_2025 | irrelevant | 0 | 0 | The paper is a botanical/phytochemical study examining plant growth and antioxidant properties, not a pharmacokinetic study. |
| popPK | Naseriyeh_2022 | irrelevant | 0 | 0 | The study focuses on the formulation, characterization, and in vitro release of a calendula-containing hydrogel, reporting no population pharmacokinetic parameters (CL, V, etc.) for the drug. |
| popPK | Nikmehr_2014 | irrelevant | 0 | 0 | This is an in vitro anti-leishmanial activity study reporting IC50 values, containing no pharmacokinetic parameters such as clearance, volume of distribution, or half-life. |
| popPK | Olennikov_2017 | irrelevant | 0 | 0 | The paper describes in-vitro chemical composition and acetylcholinesterase inhibition assays, containing no pharmacokinetic parameters for calendula_officinalis_whole. |
| popPK | Pitaloka_2024 | irrelevant | 0 | 0 | The paper is a review of ursolic acid for tuberculosis and does not mention calendula_officinalis_whole or report any PK parameters for it. |
| popPK | Qi_2025 | irrelevant | 0 | 0 | The paper discusses herbicide resistance in a plant (Arctotheca calendula) and contains no pharmacokinetic data for the drug calendula_officinalis_whole. |
| popPK | Samra_2022 | irrelevant | 0 | 0 | The paper reports antimicrobial and antiprotozoal activities (IC50 values) of a specific isolated compound from Calendula officinalis, not population pharmacokinetic parameters for the whole plant or its constituents in vivo. |
| popPK | Sekhara_2025 | irrelevant | 0 | 0 | no_text gate: only 133 chars of text extracted (&lt; 400) |
| popPK | Siakavella_2020 | irrelevant | 0 | 0 | The paper is a materials science/nanotechnology study characterizing silver nanoparticles synthesized with calendula extract, not a pharmacokinetic study of calendula officinalis whole plant as a drug. |
| popPK | Ukiya_2006 | irrelevant | 0 | 0 | The paper reports isolation and in vitro/cytotoxic screening of compounds from Calendula officinalis, with no pharmacokinetic or disposition parameters. |
| popPK | Wahyuningsih_2026 | irrelevant | 0 | 0 | The paper is a review on nanocarrier delivery systems for diabetic wounds and does not report pharmacokinetic parameters for calendula_officinalis_whole. |
| popPK | Wang_2023 | irrelevant | 0 | 0 | The study investigates neuroprotective effects and molecular docking in zebrafish, reporting no pharmacokinetic parameters (CL, V, etc.) for Calendula officinalis. |
| popPK | Yanza_2026 | irrelevant | 0 | 0 | The paper is a meta-analysis of in vitro rumen fermentation studies focusing on saponin effects on VFA and methane, not a pharmacokinetic study of Calendula officinalis. |
| popPK | Zaki_2021 | irrelevant | 0 | 0 | The paper reports on the isolation of sesquiterpene glycosides and their antiprotozoal activity, containing no pharmacokinetic parameters or disposition data for the whole plant. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcalendula_officinalis_whole%5D&amp;body=Drug%3A%20calendula_officinalis_whole%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_calendula_officinalis_whole%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
