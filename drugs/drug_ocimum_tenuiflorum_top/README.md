<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Ocimum tenuiflorum top&quot;}]"></div>

# Ocimum tenuiflorum top

- **generic name:** Ocimum tenuiflorum top
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14273](https://go.drugbank.com/drugs/DB14273) · **PubChem:** none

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
| 2026-12-12 23:14 | 10:37 | 0/0/0 | 0/0/0 | 0/0/0 | 417,672/12,163 | einfracz / qwen3.8-27b | 13 | 2/11 | 13/0 | 0 |

## Coverage

- **PubMed hits:** 82 matched, 63 returned
- **screened:** 13  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_4 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Giang_2024.pdf` | Giang Le D et al., Essential Oil and Waste Hydrosol of Oci…, Chemistry & biodiversity (2024) | pd | 4 | [10.1002/cbdv.202401161](https://doi.org/10.1002/cbdv.202401161) | [39073007](https://www.ncbi.nlm.nih.gov/pubmed/39073007) | metadata signals extractable PD data (IC50) |
| `Jain_2026.pdf` | Jain D et al., Synergistic evaluation of anti-diabetic…, Journal of biomaterials sci… (2026) | pd | 4 | [10.1080/09205063.2025.2527254](https://doi.org/10.1080/09205063.2025.2527254) | [40660476](https://www.ncbi.nlm.nih.gov/pubmed/40660476) | metadata signals extractable PD data (IC50) |
| `Kanojiya_2015.pdf` | Kanojiya D et al., Anthelmintic activity of Ocimum sanctum…, Research in veterinary scie… (2015) | pd | 4 | [10.1016/j.rvsc.2015.01.017](https://doi.org/10.1016/j.rvsc.2015.01.017) | [25687816](https://www.ncbi.nlm.nih.gov/pubmed/25687816) | metadata signals extractable PD data (EC50) |
| `Venkatesalu_2012.pdf` | Venkatesalu V et al., In vitro anti-plasmodial activity of so…, Parasitology research (2012) | pd | 4 | [10.1007/s00436-012-2834-9](https://doi.org/10.1007/s00436-012-2834-9) | [22290450](https://www.ncbi.nlm.nih.gov/pubmed/22290450) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-12 23:14 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ahmad_2024 | irrelevant | 0 | 0 | The paper describes the antimicrobial and anticancer properties of silver nanoparticles synthesized from Ocimum sanctum extract, containing no pharmacokinetic data for ocimum_tenuiflorum_top. |
| popPK | Ali_2014 | irrelevant | 0 | 0 | The paper studies the biotransformation of finasteride by *Ocimum sanctum* and tyrosinase inhibitory activity, not the pharmacokinetics of *Ocimum tenuiflorum* (top). |
| popPK | Benali_2022 | irrelevant | 0 | 0 | The paper is a review of the biological properties (antibacterial, antioxidant, anticancer) of cirsimaritin, a flavonoid, and does not report pharmacokinetic parameters for ocimum_tenuiflorum_top. |
| popPK | Bharani_2010 | irrelevant | 0 | 0 | The paper investigates the immunomodulatory effects of Morus alba (mulberry) and mentions Ocimum sanctum (not Ocimum tenuiflorum) only as a reference drug, with no pharmacokinetic data reported. |
| popPK | Biju_2026 | irrelevant | 0 | 0 | The paper is a review of bacterial endophytic metabolites and does not contain pharmacokinetic data for Ocimum tenuiflorum. |
| popPK | Chahardoli_2026 | irrelevant | 0 | 0 | The paper describes the synthesis and biological activities of quercetin-stabilized gold nanoparticles, not the pharmacokinetics of ocimum_tenuiflorum_top. |
| popPK | Chaudhary_2020 | irrelevant | 0 | 0 | The paper describes phytochemical and antioxidant profiling of Ocimum sanctum, not the pharmacokinetics of Ocimum tenuiflorum. |
| popPK | Chowdhary_2015 | irrelevant | 0 | 0 | The paper studies fungal endophytes of Ocimum sanctum (a different species) for biocontrol activity, not the pharmacokinetics of ocimum_tenuiflorum_top. |
| popPK | Dash_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ceftriaxone (a comparator drug) in the presence of Ocimum sanctum leaf juice, rather than the pharmacokinetic parameters of the target drug Ocimum tenuiflorum (and it is the wrong Ocimum species). |
| popPK | De_2017 | irrelevant | 0 | 0 | The study focuses on a polyherbal composite (PHC) containing Ocimum sanctum, not ocimum_tenuiflorum_top, and measures the pharmacokinetics of rutin, a different compound. |
| popPK | Devpura_2021 | irrelevant | 0 | 0 | The study is a clinical efficacy trial for Ayurvedic treatments on COVID-19, not a pharmacokinetic study for ocimum_tenuiflorum_top, and mentions Ocimum sanctum instead. |
| popPK | Dhali_2024 | irrelevant | 0 | 0 | The paper is a botanical survey on fungal sensitivity in plants, not a pharmacokinetic study of the drug ocimum_tenuiflorum_top. |
| PGx | Diantini_2023 | not_relevant | 0 | 0 | The paper is a clinical review of plant-based drugs for COVID-19 and does not report pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Dohi_2009 | irrelevant | 0 | 0 | The study focuses on acetylcholinesterase inhibitory activity (pharmacodynamics) of essential oils, not the pharmacokinetics of ocimum_tenuiflorum_top. |
| popPK | Gacche_2011 | irrelevant | 0 | 0 | The paper focuses on in vitro enzymatic inhibition and antioxidant activity, containing no pharmacokinetic parameters for the subject drug. |
| popPK | Ganasoundari_1998 | irrelevant | 0 | 0 | The study is a radioprotection/toxicology investigation in mice assessing chromosomal aberrations and cell survival, containing no pharmacokinetic parameters for Ocimum sanctum (or the specified query drug). |
| popPK | Gautam_2022 | irrelevant | 0 | 0 | The paper is a review of a polyherbal formulation (Ayush Kwath) for immunity and does not report pharmacokinetic parameters for ocimum_tenuiflorum_top. |
| popPK | Giang_2024 | irrelevant | 0 | 0 | The study focuses on chemical composition and larvicidal/anticholinesterase activity of essential oils and hydrosols, reporting no pharmacokinetic parameters (CL, V, ka, etc.) for the drug. |
| popPK | Giri_2021 | irrelevant | 0 | 0 | The paper focuses on the synthesis and characterization of CuInS2 nanoparticles, not the pharmacokinetics of ocimum_tenuiflorum_top. |
| popPK | Govinda_2011 | irrelevant | 0 | 0 | The study evaluates the immunomodulatory effects of Aegle marmelos and Ocimum sanctum in mice, containing no pharmacokinetic data for Ocimum tenuiflorum top. |
| popPK | Halder_2003 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of aldose reductase inhibition and does not report any pharmacokinetic parameters for Ocimum tenuiflorum. |
| popPK | Jain_2024 | irrelevant | 0 | 0 | The study focuses on antibacterial activity and molecular docking of antibiotics and essential oils (including tulsi) against E. coli, and does not report population pharmacokinetic parameters (CL, V, etc.) for ocimum_tenuiflorum_top or its constituents as a subject drug. |
| popPK | Jain_2026 | irrelevant | 0 | 0 | The study investigates anti-diabetic and hypolipidemic activities in vitro and via molecular docking, with no pharmacokinetic parameters reported for Ocimum sanctum (which is not even the specific species Ocimum tenuiflorum mentioned in the prompt, though likely related, it is clearly not a PK study). |
| popPK | Jindal_2023 | irrelevant | 0 | 0 | The paper is an in silico study of phytoconstituents from Piper longum and Ocimum sanctum (a different species than the subject drug Ocimum tenuiflorum), focusing on molecular docking and generic PK predictions, not quantitative PK parameters for the subject drug. |
| popPK | Joseph_2011 | irrelevant | 0 | 0 | The study investigates radioprotection in rats using Ocimum sanctum (a different species/extract than Ocimum tenuiflorum top) and focuses on radioiodine effects on salivary glands, not pharmacokinetic parameters for Ocimum tenuiflorum top. |
| PGx | Joshi_2026 | not_relevant | 0 | 0 | The paper investigates plant metabolic pathways and transcription factors in Ocimum sanctum, not pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of Ocimum tenuiflorum in humans. |
| popPK | Kanojiya_2015 | irrelevant | 0 | 0 | The paper investigates the anthelmintic activity of Ocimum sanctum in sheep and does not report any pharmacokinetic parameters for ocimum_tenuiflorum_top. |
| popPK | Kaur_2015 | irrelevant | 0 | 0 | The study evaluates the antileishmanial efficacy and immunological response of herbal extracts in mice, not the pharmacokinetic parameters of Ocimum tenuiflorum (or O. sanctum). |
| popPK | Kolahalam_2022 | irrelevant | 0 | 0 | The paper describes the synthesis and in-vitro antimicrobial/cytotoxic properties of copper oxide nanoparticles using plant extracts, and contains no pharmacokinetic data for ocimum_tenuiflorum_top. |
| popPK | Kumar_2015 | irrelevant | 0 | 0 | The study evaluates anti-inflammatory and analgesic pharmacological activities in animals, but contains no pharmacokinetic data or parameters for ocimum_tenuiflorum_top. |
| popPK | Kumar_2026 | irrelevant | 0 | 0 | The study is a clinical trial evaluating oral health outcomes (gingivitis, plaque) and explicitly states it did not measure pharmacokinetics or systemic absorption. |
| popPK | Mary_2003 | irrelevant | 0 | 0 | The study evaluates the anti-atherogenic and anti-inflammatory pharmacological effects of a multi-herb formulation, not the population pharmacokinetic parameters of ocimum_tenuiflorum_top. |
| popPK | Muhasaparur_2021 | irrelevant | 0 | 0 | The study measures PK parameters for Withaferin-A (from Withania somnifera), not for ocimum_tenuiflorum_top, which is only a component of the polyherbal mixture. |
| popPK | Nguyen_2017 | irrelevant | 0 | 0 | The paper is a chemistry study on the synthesis and in vitro cytotoxicity of platinum(II) complexes, containing no pharmacokinetic data for Ocimum tenuiflorum or any other drug. |
| popPK | Pandey_2015 | irrelevant | 0 | 0 | The paper studies in-vitro production of betulinic acid from plant callus cultures and does not report any pharmacokinetic parameters (CL, V, etc.) for Ocimum tenuiflorum or any drug. |
| popPK | Patel_2010 | irrelevant | 0 | 0 | The paper studies the immunomodulatory activity of Aegle marmelos extract, with Ocimum sanctum (different from Ocimum tenuiflorum top) used only as a standard comparator, and no pharmacokinetic parameters are reported. |
| popPK | Pathak_2021 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on the anticancer effects of cirsimaritin, a different compound, and contains no pharmacokinetic data for Ocimum tenuiflorum. |
| popPK | Rahiman_2012 | irrelevant | 0 | 0 | The paper reports in vitro antioxidant activity and phenolic content of plant extracts, not pharmacokinetic parameters for Ocimum tenuiflorum. |
| popPK | Raza_2025 | irrelevant | 0 | 0 | The paper is a review of orientin (a different compound) and does not contain pharmacokinetic data for ocimum_tenuiflorum_top. |
| popPK | Sarangi_2017 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of valproate (the comparator drug), not Ocimum sanctum (which is also a different species than the requested Ocimum tenuiflorum). |
| popPK | Sarangi_2020 | irrelevant | 0 | 0 | The pharmacokinetic parameters (CL, Vd, T1/2) reported in the tables are for the subject drugs Carbamazepine (CBZ) and Phenytoin (PHT), not for the Ocimum extract (OSHE), which is the co-administered agent being tested for interactions. |
| popPK | Sati_2025 | irrelevant | 0 | 0 | The paper is a review of silver nanoparticles and does not involve the drug ocimum_tenuiflorum_top or any pharmacokinetic parameters. |
| popPK | Savant_2020 | irrelevant | 0 | 0 | The study investigates the cardioprotective pharmacodynamic effects (ECG, biomarkers, histology) of Ocimum sanctum and Tinospora cordifolia in rats, and does not report any pharmacokinetic parameters (e.g., clearance, volume, half-life) for the drugs. |
| popPK | Segneanu_2026 | irrelevant | 0 | 0 | This is a general review of plant-derived nanocarriers and does not report quantitative pharmacokinetic parameters for ocimum_tenuiflorum_top. |
| popPK | Shah_2026 | irrelevant | 0 | 0 | The study is an in-silico computational analysis of a different plant (Arisaema Jacquemontii Blume) and does not contain pharmacokinetic data for Ocimum tenuiflorum top. |
| popPK | Shamsher_2014 | irrelevant | 0 | 0 | The study focuses on celecoxib pharmacokinetics, with tulsi oil (Ocimum tenuiflorum) acting only as a penetration enhancer, not the subject drug for PK modeling. |
| popPK | Sharad_2026 | irrelevant | 0 | 0 | The paper is an in vitro anticancer study of plant extracts (including Ocimum sanctum) and does not report pharmacokinetic parameters for ocimum_tenuiflorum_top. |
| popPK | Siddique_2014 | irrelevant | 0 | 0 | The study investigates the neuroprotective effects of Ocimum sanctum (a different plant) in Drosophila, with no pharmacokinetic data for Ocimum tenuiflorum top. |
| popPK | Singh_2025 | irrelevant | 0 | 0 | The study is an in-silico virtual screening of phytoconstituents against SARS-CoV-2 targets and does not report quantitative pharmacokinetic parameters for Ocimum tenuiflorum top. |
| popPK | Sonar_2017 | irrelevant | 0 | 0 | The study focuses on the antiviral activity (inhibition of HIV-1 reverse transcriptase) of compounds from Ocimum sanctum, not on the pharmacokinetics of Ocimum tenuiflorum top. |
| popPK | Srinivasan_2026 | irrelevant | 0 | 0 | The study focuses on in silico docking and in vitro anticancer profiling of herbal extracts (including Ocimum sanctum) and does not report quantitative pharmacokinetic parameters for Ocimum tenuiflorum top. |
| popPK | Sudha_2010 | irrelevant | 0 | 0 | The study investigates immunomodulatory activity and does not report any pharmacokinetic parameters for ocimum_tenuiflorum_top. |
| popPK | Taleuzzaman_2021 | irrelevant | 0 | 0 | The paper is a review of eugenol and does not report quantitative pharmacokinetic parameters for ocimum_tenuiflorum_top. |
| popPK | Vasincu_2025 | irrelevant | 0 | 0 | The paper is a review of neuroprotective mechanisms of Ocimum species (specifically O. sanctum and O. basilicum) and does not report pharmacokinetic parameters for Ocimum tenuiflorum. |
| popPK | Venkatesalu_2012 | irrelevant | 0 | 0 | The study reports in vitro anti-plasmodial activity (IC50) for various plants including *Ocimum sanctum*, which is not the target drug (*Ocimum tenuiflorum*), and contains no pharmacokinetic parameters. |
| popPK | Venuprasad_2013 | irrelevant | 0 | 0 | The paper is an in-vitro neuroprotective study on Ocimum sanctum, not a pharmacokinetic study of Ocimum tenuiflorum. |
| popPK | Wahyuningsih_2026 | irrelevant | 0 | 0 | The paper is a review on nanocarrier delivery for diabetic wound healing and does not contain pharmacokinetic data for ocimum_tenuiflorum_top. |
| popPK | Yang_2018 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of Vicenin-2's anti-cancer effects in HT-29 cells and does not report pharmacokinetic parameters for ocimum_tenuiflorum_top. |
| popPK | Zahiruddin_2021 | irrelevant | 0 | 0 | The study investigates the immunomodulatory and metabolomic profile of a polyherbal combination not containing Ocimum tenuiflorum, and does not report any pharmacokinetic parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bocimum_tenuiflorum_top%5D&amp;body=Drug%3A%20ocimum_tenuiflorum_top%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ocimum_tenuiflorum_top%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
