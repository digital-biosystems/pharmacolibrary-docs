<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Ascophyllum nodosum&quot;}]"></div>

# Ascophyllum nodosum

- **generic name:** Ascophyllum nodosum
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16591](https://go.drugbank.com/drugs/DB16591) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Ascophyllum">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Attjioui_2021_maltase](drugs/drug_ascophyllum_nodosum/pd_Attjioui_2021_maltase.md) | maltase activity biomarker turnover ← Ascophyllum nodosum | — | Attjioui M et al., Comparison of edible brown algae extrac…, Journal of nutritional scie… (2021) | [10.1017/jns.2020.56](https://doi.org/10.1017/jns.2020.56) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Attjioui_2021_sucrase](drugs/drug_ascophyllum_nodosum/pd_Attjioui_2021_sucrase.md) | sucrase activity biomarker turnover ← Ascophyllum nodosum | — | Attjioui M et al., Comparison of edible brown algae extrac…, Journal of nutritional scie… (2021) | [10.1017/jns.2020.56](https://doi.org/10.1017/jns.2020.56) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 21:13 | 13:12 | 0/0/0 | 2/0/0 | 0/0/0 | 390,417/41,900 | einfracz / qwen3.8-27b | 13 | 7/6 | 13/0 | 0 |

## Coverage

- **PubMed hits:** 41 matched, 35 returned
- **screened:** 13  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_4 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Austin_2018.pdf` | Austin C et al., Extracts from the edible seaweed, Ascop…, Food & function (2018) | pd | 4 | [10.1039/c7fo01690e](https://doi.org/10.1039/c7fo01690e) | [29243753](https://www.ncbi.nlm.nih.gov/pubmed/29243753) | metadata signals extractable PD data (IC50) |
| `Kim_2014.pdf` | Kim KT et al., Alpha-amylase and alpha-glucosidase inh…, Phytochemistry (2014) | pd | 4 | [10.1016/j.phytochem.2013.12.003](https://doi.org/10.1016/j.phytochem.2013.12.003) | [24388677](https://www.ncbi.nlm.nih.gov/pubmed/24388677) | metadata signals extractable PD data (IC50) |
| `Liu_2016.pdf` | Liu B et al., Edible seaweed as future functional foo…, Food chemistry (2016) | pd | 4 | [10.1016/j.foodchem.2016.02.001](https://doi.org/10.1016/j.foodchem.2016.02.001) | [26948583](https://www.ncbi.nlm.nih.gov/pubmed/26948583) | metadata signals extractable PD data (IC50) |
| `Zhang_2007.pdf` | Zhang J et al., Antidiabetic properties of polysacchari…, Canadian journal of physiol… (2007) | pd | 4 | [10.1139/Y07-105](https://doi.org/10.1139/Y07-105) | [18066114](https://www.ncbi.nlm.nih.gov/pubmed/18066114) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-12 21:09 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ahmad_2021 | irrelevant | 0 | 0 | The paper describes in-vitro anti-inflammatory activities (cytokine inhibition) of fucoidan extracts, including one from Ascophyllum nodosum, but contains no pharmacokinetic parameters. |
| popPK | Aleixandre_2022 | irrelevant | 0 | 0 | The paper is an in-vitro study on the enzyme inhibition properties of seaweed extracts, not a pharmacokinetic study, and reports no disposition parameters. |
| popPK | Apostolidis_2010 | irrelevant | 0 | 0 | The study is an in-vitro investigation of enzymatic inhibition and antioxidant activity, not a pharmacokinetic study. |
| popPK | Attjioui_2021 | irrelevant | 0 | 0 | The study is an in-vitro enzyme inhibition assay (IC50/Ki) of seaweed extracts on maltase/sucrase and does not report any pharmacokinetic parameters (CL, V, t1/2, etc.) for ascophyllum_nodosum. |
| popPK | Austin_2018 | irrelevant | 0 | 0 | The paper reports in-vitro lipase inhibition data (IC50) for Ascophyllum nodosum extracts, not pharmacokinetic disposition parameters. |
| popPK | Belanche_2016 | irrelevant | 0 | 0 | This is an in vitro study on rumen fermentation effects of Ascophyllum nodosum, not a pharmacokinetic study. |
| popPK | Chater_2016 | irrelevant | 0 | 0 | The paper reports in vitro lipase inhibition (IC50) and polyphenol content, which are not pharmacokinetic parameters (CL, V, t1/2) for Ascophyllum nodosum. |
| popPK | DellAversana_2021 | irrelevant | 0 | 0 | The study investigates the agricultural effects of Ascophyllum nodosum extracts as biostimulants on tomato plants, reporting plant physiology and metabolite data rather than pharmacokinetic parameters. |
| PGx | Goyal_2023 | not_relevant | 0 | 0 | The paper investigates the agricultural effects of seaweed extract on Brassica juncea under drought stress and contains no pharmacogenomic data or PK/PD parameters. |
| popPK | Hejna_2024 | irrelevant | 0 | 0 | The study investigates in vitro antibacterial and antioxidant properties of Ascophyllum nodosum extracts, not its pharmacokinetics. |
| popPK | Hejna_2026 | irrelevant | 0 | 0 | The study is an in vitro immunomodulatory assay measuring cytokine secretion in porcine macrophages, not a pharmacokinetic study of ascophyllum nodosum. |
| popPK | Kim_2014 | irrelevant | 0 | 0 | The paper investigates the in-vitro enzymatic inhibition activity of fucoidan, not the pharmacokinetics of Ascophyllum nodosum. |
| popPK | Liu_2016 | irrelevant | 0 | 0 | The paper investigates in vitro antioxidant and enzyme inhibitory properties of seaweed extracts, not pharmacokinetic parameters. |
| popPK | Lordan_2013 | irrelevant | 0 | 0 | The study reports in-vitro enzyme inhibition data (IC50) for Ascophyllum nodosum, not pharmacokinetic disposition parameters (CL, V, ka, etc.). |
| PGx | Makonya_2025 | not_relevant | 0 | 0 | The paper studies the agronomic effects of a biostimulant on raspberry plants, not the pharmacokinetics or pharmacodynamics of a drug in humans or animals influenced by genetic variants. |
| popPK | Mega_2024 | irrelevant | 0 | 0 | The paper investigates the antiviral mechanism and efficacy of an *Ascophyllum nodosum* extract against influenza virus, but does not report any pharmacokinetic parameters (CL, V, ka, etc.) for the drug. |
| popPK | Newton_2021 | irrelevant | 0 | 0 | The paper is a nutritional study on dairy cows measuring mineral concentrations in milk and feed, not a pharmacokinetic study of Ascophyllum nodosum. |
| popPK | Newton_2023 | irrelevant | 0 | 0 | The study investigates the effect of Ascophyllum nodosum on milk mineral concentrations and hematological parameters in dairy cattle, not the pharmacokinetic parameters (CL, V, ka, etc.) of the seaweed itself. |
| popPK | Obiedallah_2024 | irrelevant | 0 | 0 | The paper is an in vitro formulation and cytotoxicity study for a novel antituberculosis agent using fucoidan as a coating agent, reporting no pharmacokinetic parameters for Ascophyllum nodosum. |
| popPK | Obluchinskaya_2022 | irrelevant | 0 | 0 | The paper is an in-vitro study on the chemical composition and anti-inflammatory/antioxidant activity of fucoidans from seaweeds, containing no pharmacokinetic parameters (CL, V, ka, etc.) for Ascophyllum nodosum. |
| popPK | Pereira_2021 | irrelevant | 0 | 0 | This is a review article on the dietary and therapeutic potential of seaweeds in neurodegenerative diseases, lacking any pharmacokinetic studies or data for Ascophyllum nodosum. |
| popPK | Rosales-Mendoza_2020 | irrelevant | 0 | 0 | The paper is a review on algal biotechnology for antiviral production and does not contain pharmacokinetic studies or parameters for Ascophyllum nodosum. |
| popPK | Satessa_2020 | irrelevant | 0 | 0 | The study investigates the effects of dietary Ascophyllum nodosum on piglet growth performance and gut health, not its pharmacokinetic parameters. |
| PGx | Seyed_2023 | not_relevant | 0 | 0 | The paper studies plant stress physiology (salinity tolerance in roses) and does not report any human pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters for Ascophyllum nodosum. |
| popPK | Shi_2024 | irrelevant | 0 | 0 | The study focuses on the antiviral and anti-inflammatory mechanisms of fucoidan in vitro and in hamsters, reporting no pharmacokinetic parameters (CL, V, etc.). |
| popPK | Singh_2024 | irrelevant | 0 | 0 | The paper focuses on in silico network pharmacology and molecular docking of a specific compound (fucosterol) from Ascophyllum nodosum, not pharmacokinetic modeling or quantitative disposition parameters. |
| popPK | Sugumaran_2022 | irrelevant | 0 | 0 | The paper is a systematic review on the antineoplastic properties and mechanisms of marine-derived compounds, containing no pharmacokinetic parameters for Ascophyllum nodosum. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The study is an in-vitro molecular interaction assay measuring binding affinity (IC50) to antithrombin, not a pharmacokinetic study reporting disposition parameters for ascophyllum nodosum. |
| popPK | Zhang_2007 | irrelevant | 0 | 0 | no_text gate: only 121 chars of text extracted (&lt; 400) |
| popPK | Čmiková_2025 | irrelevant | 0 | 0 | The study focuses on chemical composition and in-vitro bioactivity (antioxidant/antibacterial), not pharmacokinetics. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bascophyllum_nodosum%5D&amp;body=Drug%3A%20ascophyllum_nodosum%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ascophyllum_nodosum%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
