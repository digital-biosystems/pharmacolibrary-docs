<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Kale&quot;}]"></div>

# Kale

- **generic name:** Kale
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14564](https://go.drugbank.com/drugs/DB14564) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Kale">Wikipedia</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| phylloquinone | metabolite | 450.707 | C31H46O2 | PubChem | [5284607](https://pubchem.ncbi.nlm.nih.gov/compound/5284607) | Novotny_2010 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Novotny_2010_reference](drugs/drug_kale/Kale_Novotny2010_reference.md) | — | 1-compartment (no model) | 1 | Novotny JA et al., Vitamin K absorption and kinetics in hu…, The British journal of nutr… (2010) | [10.1017/S0007114510001182](https://doi.org/10.1017/S0007114510001182) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 20:48 | 19:48 | 1/0/0 | 0/0/0 | 0/0/0 | 584,659/76,405 | einfracz / qwen3.8-27b | 21 | 9/12 | 21/0 | 0 |

## Coverage

- **PubMed hits:** 52 matched, 45 returned
- **screened:** 20  ·  **relevant:** 0
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `An_2007.pdf` | An YJ et al., Decreased toxicity to terrestrial plant…, Environmental toxicology an… (2007) | pd | 4 | [10.1897/06-434r1.1](https://doi.org/10.1897/06-434r1.1) | [17702346](https://www.ncbi.nlm.nih.gov/pubmed/17702346) | metadata signals extractable PD data (EC50) |
| `Ngai_2004.pdf` | Ngai PH et al., A napin-like polypeptide with translati…, The journal of peptide rese… (2004) | pd | 4 | [10.1111/j.1399-3011.2004.00186.x](https://doi.org/10.1111/j.1399-3011.2004.00186.x) | [15485558](https://www.ncbi.nlm.nih.gov/pubmed/15485558) | metadata signals extractable PD data (IC50) |
| `Oliveira_2026.pdf` | Oliveira TCG et al., Integrating sustainability and nutritio…, Food & function (2026) | pd | 4 | [10.1039/d6fo00309e](https://doi.org/10.1039/d6fo00309e) | [42473823](https://www.ncbi.nlm.nih.gov/pubmed/42473823) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-12 20:47 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Amusat_2026 | irrelevant | 0 | 0 | The paper is a review regarding the bioavailability and delivery systems of lutein, not a pharmacokinetic study of kale. |
| popPK | An_2007 | irrelevant | 0 | 0 | The study investigates the ecotoxicity of MTBE and TBA on plant growth, where kale is a test organism, not a pharmacokinetic study of kale as a drug. |
| PGx | Bai_2026 | not_relevant | 0 | 0 | The paper reports on plant metabolomics and gene expression in kale sprouts, not human pharmacogenomics or pharmacokinetics/pharmacodynamics. |
| PGx | Barry_1985 | not_relevant | 0 | 0 | The study investigates maternal nutrition and fetal growth in ewes, not pharmacogenomic effects of kale on PK/PD parameters. |
| popPK | Boncler_2017 | irrelevant | 0 | 0 | The paper reports in-vitro cytotoxicity data (AUOC scores) for kale leaf extract on cell lines, not pharmacokinetic parameters. |
| popPK | Brendel_2018 | irrelevant | 0 | 0 | The study assesses ecotoxicology of heterocyclic aromatic hydrocarbons, where kale is only mentioned as a matrix in which contaminants were found, not as a subject drug for PK analysis. |
| popPK | Calderón-Montaño_2011 | irrelevant | 0 | 0 | The paper is a review of the flavonoid kaempferol, and "kale" is merely listed as a food source for kaempferol, not the subject drug. |
| popPK | Carneiro_2023 | irrelevant | 0 | 0 | The paper is a review of the plant genus Justicia (botanical name) and does not study the drug kale (cruciferous vegetable) or report any pharmacokinetic parameters. |
| PGx | Chen_2026 | not_relevant | 0 | 0 | The paper reports on the cloning and function of a male sterility gene in Chinese kale (a vegetable), not the effect of a genetic variant on the pharmacokinetics or pharmacodynamics of the vegetable as a drug. |
| popPK | Chidawanyika_2025 | irrelevant | 0 | 0 | This is an entomological study on plant volatiles and parasitoid behavior, not a pharmacokinetic study of the drug kale. |
| popPK | Conaway_2002 | irrelevant | 0 | 0 | The paper is a review of isothiocyanates found in kale and other vegetables, not a pharmacokinetic study of the drug "kale" itself. |
| popPK | Cvrčková_2015 | irrelevant | 0 | 0 | The study examines plant tissue response to plant growth regulators (sucrose, cytokinins, auxins) and does not involve the pharmacokinetics of the drug kale (which is not a standard pharmaceutical agent in this context). |
| popPK | Das_2022 | irrelevant | 0 | 0 | The paper is a nanotechnology study using kale extract to synthesize silver nanoparticles and testing their in vitro biological activity, containing no pharmacokinetic data for the drug kale. |
| popPK | EFSA_2020 | irrelevant | 0 | 0 | The paper is a risk assessment of nitrate and nitrite in feed, not a pharmacokinetic study of the drug kale. |
| popPK | El-Saadony_2026 | irrelevant | 0 | 0 | The paper is a general review of flavonoids and does not contain any pharmacokinetic data for kale or its specific metabolites. |
| popPK | Friedrich_2013 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of linagliptin, not kale. |
| popPK | Gangneux_2019 | irrelevant | 0 | 0 | no_text gate: only 297 chars of text extracted (&lt; 400) |
| PGx | Gonnella_2019 | not_relevant | 0 | 0 | The study focuses on iodine biofortification in Brassica genotypes and is unrelated to pharmacogenomics or pharmacokinetics/pharmacodynamics of drugs. |
| popPK | Goyal_2022 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for vancomycin, not kale. |
| popPK | Graefe-Mody_2012 | irrelevant | 0 | 0 | The study reports pharmacokinetics for linagliptin, not kale. |
| popPK | Hongsibsong_2020 | irrelevant | 0 | 0 | The paper describes the development of an immunoassay for detecting chlorpyrifos residues in vegetables (including kale), not the pharmacokinetics of the drug kale. |
| PGx | Ishihara_2025 | not_relevant | 0 | 0 | The paper studies metabolic responses in kale plants (a vegetable) under different growth conditions, not the pharmacokinetics or pharmacodynamics of a drug in humans or animals based on genetic variants. |
| popPK | Islam_2022 | irrelevant | 0 | 0 | The paper is a review on immune system strengthening and nutrition for COVID-19, mentioning kale only as a food source for vitamins, with no pharmacokinetic data for the drug kale. |
| popPK | Jia_2023 | irrelevant | 0 | 0 | The paper is a review of traditional Chinese medicines for gastric mucosal injury and mentions kale only as a source of the compound β-carotene; it contains no pharmacokinetic data or disposition parameters for kale. |
| popPK | Kale_2014 | irrelevant | 0 | 0 | The paper is a profile of an individual named Prashant Kale and a general discussion of bioanalytical challenges, not a study of the drug kale. |
| popPK | Lin_2008 | irrelevant | 0 | 0 | The study characterizes the biochemical and biological properties (antifungal, antiproliferative activity) of a peptide isolated from kale seeds, and contains no pharmacokinetic data or disposition parameters for kale. |
| popPK | Modi_2024 | irrelevant | 0 | 0 | The paper is a review on mitochondria-targeted antioxidant therapies for traumatic brain injury and does not contain pharmacokinetic data for kale. |
| popPK | Ngai_2004 | irrelevant | 0 | 0 | The paper describes the biochemical characterization of a polypeptide isolated from kale seeds, not the pharmacokinetics of the drug kale. |
| popPK | Novotny_2010 | irrelevant | 1 | 1 | The study measures the pharmacokinetics of phylloquinone (Vitamin K1) derived from kale, not kale as a pharmaceutical drug; while compartmental modeling was used, the subject compound is a nutrient, not the drug 'kale' in a PK context. |
| popPK | Oliveira_2026 | irrelevant | 0 | 0 | no_text gate: only 125 chars of text extracted (&lt; 400) |
| popPK | Rachwał_2023 | irrelevant | 0 | 0 | The paper is an in-vitro cytotoxicity and gene expression study on cancer cells, not a pharmacokinetic study reporting disposition parameters for kale. |
| popPK | Rebello_2022 | irrelevant | 0 | 0 | The paper is a systematic review of modelling techniques for inhaled drugs and does not focus on kale or provide specific quantitative PK parameters for it. |
| popPK | Sharpee_2016 | irrelevant | 0 | 0 | The paper is a conference program for computational neuroscience and contains no data regarding the pharmacokinetics of the drug kale. |
| popPK | Shimojo_2018 | irrelevant | 0 | 0 | The paper focuses on a probiotic modulating the bioavailability of a phytochemical in a vegetable, not the pharmacokinetics of a drug named kale. |
| popPK | Sorokina_2020 | irrelevant | 0 | 0 | The paper is a review of natural products databases and contains no pharmacokinetic data or quantitative disposition parameters for kale. |
| popPK | Sotelo_2016 | irrelevant | 0 | 0 | The paper is a plant breeding and genetics study on glucosinolate content in kale, not a pharmacokinetic study. |
| popPK | Stevens_2023 | irrelevant | 0 | 0 | The paper is a systematic review of flavonoid nanoparticle delivery systems focused on anti-inflammatory cytokine effects, not a pharmacokinetic study of kale, and contains no PK parameters for kale. |
| PGx | Szutowska_2021 | not_relevant | 0 | 0 | The paper studies bacterial fermentation of kale juice, not human pharmacogenomics or drug pharmacokinetics. |
| popPK | Talath_2026 | irrelevant | 0 | 0 | The paper is a review of natural supplements (phytochemicals) in breast cancer; kale is only mentioned as a dietary source of quercetin, and there are no pharmacokinetic parameters for kale. |
| popPK | Yamasaki_2011 | irrelevant | 1 | 0 | The study measures the pharmacokinetics of the drug acetaminophen (AA) to assess the effect of kale as a food/co-administered agent, rather than reporting disposition parameters for kale itself. |
| PGx | Yamasaki_2012 | not_relevant | 0 | 0 | The paper investigates the effect of kale ingestion on drug metabolism in rats, not how a gene variant affects the pharmacokinetics or pharmacodynamics of kale. |
| PGx | Yin_2015 | not_relevant | 0 | 0 | The paper analyzes plant genotypic effects on glucoraphanin biosynthesis in kale, not human pharmacogenomics or PK/PD parameters of a drug. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bkale%5D&amp;body=Drug%3A%20kale%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_kale%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-12 20:43 UTC</sub>
