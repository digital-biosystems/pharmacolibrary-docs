<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Wormwood&quot;}]"></div>

# Wormwood

- **generic name:** Wormwood
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14291](https://go.drugbank.com/drugs/DB14291) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Wormwood">Wikipedia</a></small></p>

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
| 2026-12-13 01:19 | 17:14 | 0/0/0 | 0/0/0 | 0/0/0 | 634,605/11,796 | einfracz / qwen3.8-27b | 23 | 1/22 | 23/0 | 0 |

## Coverage

- **PubMed hits:** 62 matched, 61 returned
- **screened:** 21  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Lakićević_2020.pdf` | Lakićević SH et al., An insight into chemical composition an…, Natural product research (2020) | pd | 4 | [10.1080/14786419.2018.1516219](https://doi.org/10.1080/14786419.2018.1516219) | [30445879](https://www.ncbi.nlm.nih.gov/pubmed/30445879) | metadata signals extractable PD data (EC50) |
| `Shaikenov_2001.pdf` | Shaikenov TE et al., Arglabin-DMA, a plant derived sesquiter…, Oncology reports (2001) | pd | 4 | [10.3892/or.8.1.173](https://doi.org/10.3892/or.8.1.173) | [11115593](https://www.ncbi.nlm.nih.gov/pubmed/11115593) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-13 01:18 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Aćimović_2022 | irrelevant | 0 | 0 | The paper is an in-vitro study of the chemical composition and antimicrobial/antioxidant activity of Dracocephalum moldavica (Moldavian dragonhead) essential oil and hydrolate, not a pharmacokinetic study of wormwood. |
| popPK | Banu_2026 | irrelevant | 0 | 0 | The paper is a computational study (molecular docking/MD) of phytochemicals from Mikania cordata, not a pharmacokinetic study of wormwood. |
| popPK | Batiha_2020 | irrelevant | 0 | 0 | The paper is a review of the bioactive compounds and pharmacological activities of wormwood, but it does not present original quantitative pharmacokinetic parameter values (CL, V, ka, etc.) for the drug. |
| popPK | Bolatkyzy_2025 | irrelevant | 0 | 0 | The paper is a review of phytochemical composition and pharmacological activities of medicinal plants for skin disorders, containing no pharmacokinetic data or parameters for wormwood. |
| popPK | Classen_1999 | irrelevant | 4 | 2 | The paper discusses artemether (a derivative of sweet wormwood) in dogs and includes qualitative PK descriptions and concentration data in Table 2, but lacks the specific quantitative PK parameters (CL, V, Q, ka, half-life) required for extraction, which are likely in figures not provided or not calculated. |
| popPK | Cuenca-León_2022 | irrelevant | 0 | 0 | The paper is a review on phytotherapy for antifungal resistance and mentions wormwood only in a table listing plants with antifungal activity, containing no pharmacokinetic data. |
| popPK | Cui_2009 | irrelevant | 0 | 0 | The paper is a review discussing the history, mechanisms of action, and resistance of artemisinin, with no quantitative pharmacokinetic parameters reported. |
| popPK | Cutter_2025 | irrelevant | 0 | 0 | The paper is a review of sesquiterpenes for cancer and neurodegenerative diseases and does not provide population pharmacokinetic parameters for the drug wormwood. |
| popPK | Diaz_2024 | irrelevant | 0 | 0 | The paper reports in-vitro bioactivities (antifungal, antifeedant, nematicidal) of fungal compounds isolated from wormwood, not the pharmacokinetics of wormwood itself. |
| PGx | Efferth_2006 | not_relevant | 1 | 0 | This is a broad review of artemisinin mechanisms in cancer cells and does not report specific pharmacogenomic effects on a PK or PD parameter. |
| PGx | Efferth_2007 | not_relevant | 1 | 0 | The paper discusses gene variants associated with antitumor sensitivity/resistance to artemisinin, but it is a general review of molecular mechanisms rather than a report on specific PK/PD parameters or quantitative pharmacogenomic effects. |
| popPK | Gnanaselvan_2024 | irrelevant | 0 | 0 | The study performs in silico pharmacokinetic predictions (drug-likeness) for a single phytocompound (THIF) from Artemisia absinthium, not a population pharmacokinetic study of the drug wormwood itself with quantitative disposition parameters. |
| popPK | Gordi_2005 | irrelevant | 0 | 0 | The study focuses on artemisinin, not wormwood, as the subject drug. |
| PGx | Hernandez_2022 | not_relevant | 1 | 0 | The paper is a narrative review focused on drug-drug interactions, and while it mentions CYP2B6/3A4 genetics in the introduction, it does not report or quantify specific pharmacogenomic effects on PK parameters. |
| popPK | Kern_2021 | irrelevant | 0 | 0 | The paper models viral kinetics of SARS-CoV-2 and uses artemisinin (a component of sweet wormwood) only as a simulated treatment agent based on external PK models; it does not report original pharmacokinetic parameters for wormwood or artemisinin itself. |
| popPK | Koyama_2026 | irrelevant | 0 | 0 | The paper is a review of plant-derived natural products for dementia and does not report pharmacokinetic parameters for wormwood. |
| popPK | Krebs_2010 | irrelevant | 0 | 0 | This is a clinical efficacy trial for IgA nephropathy that reports clinical outcomes (proteinuria, blood pressure) rather than pharmacokinetic disposition parameters. |
| popPK | Lachenmeier_2008 | irrelevant | 0 | 0 | The paper is a toxicological and historical review discussing the effects of absinthe and thujone, but it does not report any quantitative pharmacokinetic parameters (CL, V, ka, etc.) for wormwood or its constituents. |
| popPK | Lachenmeier_2010 | irrelevant | 0 | 0 | The paper is a toxicological risk assessment regarding thujone limits, not a pharmacokinetic study reporting disposition parameters for wormwood. |
| popPK | Lakićević_2020 | irrelevant | 0 | 0 | This study analyzes the chemical composition and antioxidant activity of wine infused with wormwood, not its pharmacokinetics. |
| popPK | Mazzari_2022 | irrelevant | 0 | 0 | This is an in-vitro study assessing effects on CYP3A4, P-gp, and glutathione, not a pharmacokinetic study reporting disposition parameters for wormwood. |
| popPK | Mbougnia_2026 | irrelevant | 0 | 0 | The paper is a systematic review of in-vitro cytotoxicity (IC50) of African plants against cancer cells and does not report pharmacokinetic parameters (CL, V, t1/2) for wormwood. |
| popPK | Sagar_2006 | irrelevant | 0 | 0 | The paper is a review of anti-angiogenic properties of herbs and does not report any quantitative pharmacokinetic parameters for wormwood. |
| popPK | Sagar_2006_2 | irrelevant | 0 | 0 | The paper is a review on angiogenesis and natural health products, mentioning wormwood only as an anti-angiogenic herb without any pharmacokinetic data. |
| popPK | Serri_2025 | irrelevant | 0 | 0 | The study is an in vitro investigation of gallstone dissolution using sesame, olive, psyllium, and dandelion, and does not report pharmacokinetic parameters for wormwood. |
| popPK | Shinyuy_2023 | irrelevant | 2 | 1 | This is a review article summarizing secondary metabolites and general pharmacokinetics of Artemisia species, but it does not report original quantitative PK parameters (CL, V, etc.) for "wormwood" as a single subject drug, nor does it provide extractable numeric model parameters for a specific study. |
| popPK | Singh_2008 | irrelevant | 0 | 0 | The paper investigates the phytotoxicity (weed-killing properties) of Artemisia scoparia constituents in plants, not pharmacokinetics in humans or animals. |
| popPK | Singh_2009 | irrelevant | 0 | 0 | The study focuses on the phytotoxicity and chemical composition of essential oil in weeds, not on the pharmacokinetics of wormwood in a biological host. |
| popPK | Villanueva_2025 | irrelevant | 0 | 0 | The paper is an agricultural study on the use of wormwood as a botanical repellent for potato moths, reporting no pharmacokinetic data. |
| popPK | Yance_2006 | irrelevant | 0 | 0 | The paper is a narrative review on the integrative cancer management and antiangiogenic properties of natural health products, including Artemisia annua (Chinese wormwood), but it contains no pharmacokinetic studies or quantitative disposition parameters. |
| popPK | Yu_2023 | irrelevant | 2 | 0 | This is a review article focusing on chemical composition and biological activities, with only a passing mention of pharmacokinetics and no quantitative PK parameter values provided in the evidence. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bwormwood%5D&amp;body=Drug%3A%20wormwood%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_wormwood%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
