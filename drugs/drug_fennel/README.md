<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Fennel&quot;}]"></div>

# Fennel

- **generic name:** Fennel
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15615](https://go.drugbank.com/drugs/DB15615) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Fennel">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM popPK screen).">in vitro</span> | [Megeressa_2020_MCF_7_viability](drugs/drug_fennel/pd_Megeressa_2020_MCF_7_viability.md) | MCF-7 human breast cancer cell viability biomarker turnover ← fennel nsLTP1 | — | Megeressa M et al., Structural characterization and in vitr…, Scientific reports (2020) | [10.1038/s41598-020-77278-6](https://doi.org/10.1038/s41598-020-77278-6) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 08:19 | 21:12 | 0/0/0 | 1/0/0 | 0/0/0 | 553,538/43,060 | einfracz / qwen3.8-27b | 23 | 15/8 | 23/0 | 0 |

## Coverage

- **PubMed hits:** 85 matched, 77 returned
- **screened:** 23  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_7 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Deghima_2022.pdf` | Deghima A et al., Phenolic profile, safety, antioxidant a…, Food research international… (2022) | pd | 4 | [10.1016/j.foodres.2022.111714](https://doi.org/10.1016/j.foodres.2022.111714) | [36076409](https://www.ncbi.nlm.nih.gov/pubmed/36076409) | metadata signals extractable PD data (IC50) |
| `Ibrahim_2021.pdf` | Ibrahim N et al., A comparative volatilomic characterizat…, Food & function (2021) | pd | 4 | [10.1039/d0fo02897e](https://doi.org/10.1039/d0fo02897e) | [33481979](https://www.ncbi.nlm.nih.gov/pubmed/33481979) | metadata signals extractable PD data (IC50) |
| `Langhammer_2014.pdf` | Langhammer AJ et al., In vitro inhibition of human CYP1A2, CY…, Phytotherapy research : PTR (2014) | pd | 4 | [10.1002/ptr.5037](https://doi.org/10.1002/ptr.5037) | [23843424](https://www.ncbi.nlm.nih.gov/pubmed/23843424) | metadata signals extractable PD data (IC50) |
| `Sabzi_2021.pdf` | Sabzi Nojadeh M et al., Phytochemical profile of fennel essenti…, Natural product research (2021) | pd | 4 | [10.1080/14786419.2020.1741580](https://doi.org/10.1080/14786419.2020.1741580) | [32174182](https://www.ncbi.nlm.nih.gov/pubmed/32174182) | metadata signals extractable PD data (IC50) |
| `Salami_2016.pdf` | Salami M et al., Inhibitory effect of different fennel (…, Food chemistry (2016) | pd | 4 | [10.1016/j.foodchem.2016.06.070](https://doi.org/10.1016/j.foodchem.2016.06.070) | [27451172](https://www.ncbi.nlm.nih.gov/pubmed/27451172) | metadata signals extractable PD data (IC50) |
| `Zahi_2025.pdf` | Zahi A et al., Vasorelaxant effect of fennel seeds (Fo…, Fitoterapia (2025) | pd | 4 | [10.1016/j.fitote.2024.106359](https://doi.org/10.1016/j.fitote.2024.106359) | [39725088](https://www.ncbi.nlm.nih.gov/pubmed/39725088) | metadata signals extractable PD data (Emax) |
| `Zaidi_2007.pdf` | Zaidi SF et al., Inhibition on human liver cytochrome P4…, Journal of agricultural and… (2007) | pd | 4 | [10.1021/jf0713253](https://doi.org/10.1021/jf0713253) | [17988092](https://www.ncbi.nlm.nih.gov/pubmed/17988092) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-15 08:15 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdou_2025 | irrelevant | 0 | 0 | The study focuses on the chemical composition and in vitro/in silico antibacterial activity of fennel essential oil, not on the pharmacokinetic disposition of fennel as a drug. |
| PGx | Ackermann_2025 | not_relevant | 0 | 0 | The paper studies the genotoxicity of estragole (a fennel constituent) in cell models but does not report pharmacogenomic effects on PK or PD parameters. |
| PGx | Ackermann_2026 | not_relevant | 0 | 0 | The paper investigates the formation of DNA adducts from estragole (a fennel constituent) and its correlation with enzyme expression, but does not report a pharmacogenomic effect on a PK or PD parameter of fennel as a drug. |
| popPK | Ait_2026 | irrelevant | 0 | 0 | The study investigates the physicochemical, microbiological, and sensory effects of fennel extract on cheese quality, not the pharmacokinetics of fennel. |
| popPK | Al-Okbi_2018 | irrelevant | 0 | 0 | The study is a pharmacological assessment of health benefits (lipid profile, oxidative stress) in rats, not a pharmacokinetic study reporting disposition parameters for fennel. |
| popPK | Barros_2009 | irrelevant | 0 | 0 | The study evaluates the antioxidant potential and chemical composition of fennel parts in vitro, not its pharmacokinetics. |
| PGx | Batel_2026 | not_relevant | 0 | 0 | The paper investigates the metabolic response of fennel plants to drought stress, not the pharmacogenomics of fennel as a drug in humans. |
| PGx | Bourdakou_2026 | not_relevant | 0 | 0 | The paper investigates food-derived compounds inhibiting CYP2A5/2A6 to modulate nicotine metabolism, not the pharmacokinetics or pharmacodynamics of fennel itself. |
| popPK | Cuenca-León_2022 | irrelevant | 0 | 0 | The paper is a review of phytotherapy for antifungal resistance in dentistry and does not report pharmacokinetic parameters for fennel. |
| popPK | EFSA_2018 | irrelevant | 0 | 0 | The paper discusses the pharmacokinetics of PFOS and PFOA, not fennel. |
| popPK | EFSA_2025 | irrelevant | 0 | 0 | The paper is a toxicological risk assessment of bromide, not a pharmacokinetic study of fennel. |
| popPK | Hwang_2026 | irrelevant | 0 | 0 | The paper is a review of intravaginal formulations for vaginal disorders and does not report pharmacokinetic parameters for fennel. |
| popPK | Imran_2019 | irrelevant | 0 | 0 | The paper is a review of kaempferol's anticancer mechanisms and does not report pharmacokinetic parameters for fennel. |
| popPK | Islam_2022 | irrelevant | 0 | 0 | The paper is a review on immune system rejuvenation and does not contain pharmacokinetic data for fennel. |
| popPK | Iyer_2003 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of estragole (a fennel constituent) metabolism, not a pharmacokinetic study of fennel itself, and reports enzyme kinetics rather than disposition parameters. |
| PGx | Iyer_2003 | not_relevant | 0 | 0 | The paper investigates the metabolism of estragole (a food constituent) and mentions fennel only as a source, but does not report pharmacogenomic effects on the PK/PD of fennel itself. |
| PGx | Khodadadi_2017 | not_relevant | 0 | 0 | The paper investigates drought tolerance mechanisms in fennel plants using proteomics, not the pharmacokinetics or pharmacodynamics of fennel as a drug in humans. |
| PGx | Langhammer_2014 | not_relevant | 0 | 0 | The paper investigates the in vitro CYP2E1 inhibitory potential of fennel on acetaminophen metabolism, not the effect of a gene variant on fennel's pharmacokinetics or pharmacodynamics. |
| PGx | Langhammer_2014_2 | not_relevant | 0 | 0 | The paper reports in vitro CYP inhibition by fennel extracts but does not investigate the effect of human gene variants or genotypes on fennel's pharmacokinetics or pharmacodynamics. |
| popPK | Monien_2019 | irrelevant | 2 | 2 | The study reports urinary excretion kinetics (half-life) of a specific metabolite (AMPAC) from fennel tea components, but does not provide standard population pharmacokinetic parameters (CL, V, Q, ka) for the parent drug fennel itself. |
| popPK | Nureye_2025 | irrelevant | 0 | 0 | The paper is a review of medicinal plants for hypertension and does not report quantitative pharmacokinetic parameters for fennel. |
| popPK | Pereira_2021 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of anti-trypanosomal activity and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for fennel. |
| PGx | Rahimi_2013 | not_relevant | 0 | 0 | The paper is a review of fennel's medicinal properties and drug interactions (e.g., CYP3A4 inhibition) but does not report pharmacogenomic effects (gene variants) on PK/PD parameters. |
| popPK | Rani_2026 | irrelevant | 0 | 0 | The paper is a review of quercetin in burn healing and does not contain pharmacokinetic data for fennel. |
| popPK | Raposo_2024 | irrelevant | 0 | 0 | The paper is a review of anethole (a component of fennel) focusing on anti-cancer mechanisms, and it does not report original quantitative pharmacokinetic parameters for fennel. |
| popPK | Sabzi_2021 | irrelevant | 0 | 0 | The study focuses on the phytochemical profile, antioxidant, and phytotoxic activity of fennel essential oils, containing no pharmacokinetic data. |
| popPK | Shalby_2012 | irrelevant | 0 | 0 | The study investigates the anti-inflammatory and nephroprotective effects of fennel in rats, reporting biochemical markers (creatinine, cytokines) rather than pharmacokinetic parameters (CL, V, ka) for fennel. |
| popPK | Vella_2020 | irrelevant | 0 | 0 | The paper is a chemical analysis (GC-MS) and bioassay study of essential oils, not a pharmacokinetic study, and contains no disposition parameters for fennel. |
| popPK | Yang_2005 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for paeoniflorin (PF), with fennel fruit used only as a co-administered herb to enhance PF bioavailability, not as the subject drug. |
| popPK | Zahi_2025 | irrelevant | 0 | 0 | The study investigates the vasorelaxant and antioxidant effects of fennel extracts on isolated rat arteries and does not report any pharmacokinetic parameters. |
| PGx | Zaidi_2007 | not_relevant | 0 | 0 | The paper investigates the in vitro mechanism-based inhibition of CYP3A4 by fennel constituents, but it does not report any pharmacogenomic effects (gene variants) on the pharmacokinetics or pharmacodynamics of fennel. |
| popPK | Zhu_1999 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for ciprofloxacin, with fennel acting as a co-administered agent to test for drug-drug interactions, not as the subject drug. |
| popPK | Šunić_2024 | irrelevant | 0 | 0 | The paper analyzes the essential oil composition and antioxidant activity of sea fennel (Crithmum maritimum) in vitro, containing no pharmacokinetic data. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfennel%5D&amp;body=Drug%3A%20fennel%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_fennel%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
