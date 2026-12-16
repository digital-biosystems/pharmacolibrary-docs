<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Moringa oleifera leaf&quot;}]"></div>

# Moringa oleifera leaf

- **generic name:** Moringa oleifera leaf
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14362](https://go.drugbank.com/drugs/DB14362) · **PubChem:** none

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM popPK screen).">in vitro</span> | [Assaye_2025_ATC_proliferation](drugs/drug_moringa_oleifera_leaf/pd_Assaye_2025_ATC_proliferation.md) | Proliferation of anaplastic thyroid carcinoma cells ← Moringa oleifera leaf extract · direct sigmoid Emax (Hill) effect | — | Assaye MA et al., Antiproliferative activity of Moringa o…, Scientific reports (2025) | [10.1038/s41598-025-33559-6](https://doi.org/10.1038/s41598-025-33559-6) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM popPK screen).">in vitro</span> | [Assaye_2025_LA_proliferation](drugs/drug_moringa_oleifera_leaf/pd_Assaye_2025_LA_proliferation.md) | Proliferation of lung adenocarcinoma cells ← Moringa oleifera leaf extract · direct sigmoid Emax (Hill) effect | — | Assaye MA et al., Antiproliferative activity of Moringa o…, Scientific reports (2025) | [10.1038/s41598-025-33559-6](https://doi.org/10.1038/s41598-025-33559-6) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 07:32 | 19:14 | 0/0/0 | 2/0/0 | 0/0/0 | 450,813/45,045 | einfracz / qwen3.8-27b | 20 | 5/15 | 20/0 | 0 |

## Coverage

- **PubMed hits:** 65 matched, 62 returned
- **screened:** 18  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_4 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Adisakwattana_2011.pdf` | Adisakwattana S et al., Alpha-glucosidase inhibitory activity a…, European review for medical… (2011) | pd | 4 |  | [21780550](https://www.ncbi.nlm.nih.gov/pubmed/21780550) | metadata signals extractable PD data (IC50) |
| `Gattani_2026.pdf` | Gattani RR et al., In-vitro development and characterizati…, BMC complementary medicine… (2026) | pd | 4 | [10.1186/s12906-026-05391-6](https://doi.org/10.1186/s12906-026-05391-6) | [42458393](https://www.ncbi.nlm.nih.gov/pubmed/42458393) | metadata signals extractable PD data (IC50) |
| `Gomes_2024.pdf` | Gomes OJS et al., Fortified chocolate mousse with powder…, Food chemistry (2024) | pd | 4 | [10.1016/j.foodchem.2023.138338](https://doi.org/10.1016/j.foodchem.2023.138338) | [38194794](https://www.ncbi.nlm.nih.gov/pubmed/38194794) | metadata signals extractable PD data (IC50) |
| `Vongsak_2013.pdf` | Vongsak B et al., In vitro inhibitory effects of Moringa…, Natural product communicati… (2013) | pd | 4 |  | [24427941](https://www.ncbi.nlm.nih.gov/pubmed/24427941) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-13 07:30 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Aldi_2026 | irrelevant | 0 | 0 | The study is a toxicology assessment of renal function (creatinine clearance as a renal biomarker) and does not report pharmacokinetic parameters (CL, V, t1/2, ka) for the extract. |
| popPK | Ao_2024 | irrelevant | 0 | 0 | The study focuses on the synthesis and antibacterial activity of nanoparticles, not the pharmacokinetics of moringa_oleifera_leaf. |
| popPK | Barkat_2025 | irrelevant | 0 | 0 | The paper is a comprehensive review of nutritional and medicinal significance, not an original study reporting quantitative pharmacokinetic disposition parameters for moringa_oleifera_leaf. |
| popPK | Bhattacharya_2024 | irrelevant | 0 | 0 | The study is an in silico investigation of a phytochemical (Glucomoringin) from Moringa oleifera, not a pharmacokinetic study of the drug moringa_oleifera_leaf, and it does not report quantitative disposition parameters for the leaf extract. |
| popPK | Boudjema_2025 | irrelevant | 0 | 0 | The study is a toxicological and antioxidant efficacy study, not a pharmacokinetic study, and contains no disposition parameters for the drug. |
| popPK | Calderón-Montaño_2011 | irrelevant | 0 | 0 | The paper is a review of the flavonoid kaempferol, not a pharmacokinetic study of Moringa oleifera leaf, and no quantitative PK parameters for Moringa oleifera are provided. |
| PGx | Ceci_2024 | not_relevant | 0 | 0 | The paper analyzes metabolomics and antioxidant activity in C2C12 myotubes based on the geographical origin of the plant, and does not investigate human pharmacogenomics or how genetic variants affect the pharmacokinetics/pharmacodynamics of moringa leaf. |
| popPK | Chen_2026 | irrelevant | 0 | 0 | The study investigates the antifungal and agronomic effects of nanoparticles synthesized with Moringa oleifera leaf extract, not the pharmacokinetics of the leaf itself. |
| popPK | Cheraghi_2017 | irrelevant | 2 | 0 | The study reports pharmacokinetic parameters (Cmax, Kel, t1/2, Ka, AUC) for the specific metabolite N, α-L-rhamnopyranosyl vincosamide (VR), not for Moringa oleifera leaf extract itself, and the specific numeric values are not provided in the text. |
| popPK | Eyarefe_2015 | irrelevant | 0 | 0 | The study is a wound healing efficacy trial assessing exudation and contraction, not a pharmacokinetic study reporting disposition parameters. |
| popPK | González-Trujano_2018 | irrelevant | 0 | 0 | The study evaluates anticonvulsive activity (behavioral and EEG) rather than pharmacokinetic parameters such as clearance or volume of distribution. |
| popPK | Gupta_2010 | irrelevant | 0 | 0 | The study is an immunomodulatory/toxicology study in mice reporting hematological parameters, not a pharmacokinetic study with disposition parameters for Moringa oleifera. |
| popPK | Jam_2026 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of Moringa oleifera leaf's senolytic properties on cell lines and does not report any pharmacokinetic parameters. |
| popPK | Khan_2019 | irrelevant | 0 | 0 | The study is an in silico docking and computational ADME prediction study, not a pharmacokinetic study reporting quantitative disposition parameters for the drug moringa_oleifera_leaf. |
| popPK | Khan_2022 | irrelevant | 0 | 0 | The paper is an in vitro and in silico study focusing on osteogenic differentiation and molecular docking, reporting no quantitative pharmacokinetic parameters (CL, V, t1/2) for moringa_oleifera_leaf. |
| popPK | Khusro_2020 | irrelevant | 0 | 0 | This is an in silico docking study focusing on drug-likeness and binding energy, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, etc.) for the subject drug. |
| popPK | Kiani_2023 | irrelevant | 0 | 0 | The paper is a phytochemical profiling and in-silico prediction study of plant extracts, not a pharmacokinetic study measuring disposition parameters for moringa oleifera leaf as a drug. |
| popPK | Kota_2024 | irrelevant | 0 | 0 | The paper describes the synthesis and material characterization of carbon dots using Moringa oleifera leaves, not the pharmacokinetics of the plant extract itself. |
| popPK | Li_2019 | irrelevant | 3 | 0 | The study reports pharmacokinetics for gastrodigenin rhamnopyranoside from Moringa seeds, not the specific subject drug moringa_oleifera_leaf, and the abstract contains no quantitative disposition parameters (CL, V, ka, t1/2). |
| popPK | Lopez-Teros_2017 | irrelevant | 2 | 0 | The study models the pharmacokinetics of retinol/vitamin A derived from moringa leaves, not the pharmacokinetics of the moringa_oleifera_leaf drug entity itself, and no numeric PK parameters for the leaf extract are present. |
| popPK | Mahajan_2010 | irrelevant | 0 | 0 | The study assesses immunosuppressive activity (leukocyte counts, hypersensitivity) rather than pharmacokinetic parameters. |
| popPK | Masarkar_2025 | irrelevant | 0 | 0 | The study focuses on in silico molecular docking and DFT analyses, not in vivo/in vitro pharmacokinetic parameter determination (CL, V, etc.). |
| popPK | Mbougnia_2026 | irrelevant | 0 | 0 | The paper is a systematic review of in-vitro cytotoxicity (IC50) of African plants in cancer cell lines, reporting no pharmacokinetic parameters for Moringa oleifera. |
| popPK | Monera-Penduka_2017 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of nevirapine, not Moringa oleifera, which is only a co-administered herbal agent to test for drug interactions. |
| PGx | Monera_2008 | not_relevant | 0 | 0 | The paper reports CYP3A4 inhibition by the plant extract, but does not investigate the effect of a gene variant on the pharmacokinetics or pharmacodynamics of Moringa oleifera. |
| popPK | Murali_2022 | irrelevant | 0 | 0 | The paper discusses Moringa oleifera seeds as a coagulant for water treatment and does not involve pharmacokinetic studies or drug disposition. |
| popPK | Nafiu_2019 | irrelevant | 0 | 0 | The study investigates the nephroprotective effects of Moringa oleifera seed extract on gentamicin-induced kidney injury, not the pharmacokinetics of Moringa oleifera leaf. |
| popPK | Olawoye_2018 | irrelevant | 0 | 0 | The study investigates the effect of moringa_oleifera_leaf as an interacting agent on the pharmacokinetics of amodiaquine, not the pharmacokinetic parameters of moringa_oleifera_leaf itself. |
| popPK | Pattanaik_2025 | irrelevant | 0 | 0 | This is a review article focusing on ethnopharmacology and pathophysiology, containing no original quantitative pharmacokinetic parameter values for Moringa oleifera. |
| popPK | Perumalsamy_2024 | irrelevant | 0 | 0 | This is a review on nanoparticle synthesis using Moringa oleifera as a reagent, not a pharmacokinetic study of the leaf extract itself. |
| popPK | Saleem_2026 | irrelevant | 0 | 0 | The paper is an in-silico study focusing on molecular docking and dynamics, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, etc.) for moringa_oleifera_leaf. |
| popPK | Setiyowati_2026 | irrelevant | 0 | 0 | The study focuses on hepatotoxicity and gene expression in rats, explicitly stating that pharmacokinetic and bioavailability studies were not performed. |
| popPK | Wang_2025_2 | irrelevant | 0 | 0 | The study focuses on Moringa oleifera seeds, not the leaf specified as the target drug, and does not report pharmacokinetic parameters for moringa_oleifera_leaf. |
| popPK | Xiao_2026 | irrelevant | 0 | 0 | The paper is a review focusing on antibacterial and anti-inflammatory activities, noting that pharmacokinetic studies are a gap in the literature, and contains no quantitative PK parameters. |
| popPK | Xiao_2026_2 | irrelevant | 0 | 0 | The paper is a review of antimicrobial mechanisms and food applications of Moringa seed peptides, not a pharmacokinetic study. |
| popPK | Yu_2026 | irrelevant | 0 | 0 | This is a review of neuroprotective mechanisms and contains no quantitative pharmacokinetic parameters for moringa_oleifera_leaf. |
| popPK | Zubair_2025 | irrelevant | 0 | 0 | The study focuses on the antifungal properties of copper oxide nanoparticles synthesized using Moringa oleifera leaves, not on the pharmacokinetics of Moringa oleifera leaf as a drug. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmoringa_oleifera_leaf%5D&amp;body=Drug%3A%20moringa_oleifera_leaf%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_moringa_oleifera_leaf%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
