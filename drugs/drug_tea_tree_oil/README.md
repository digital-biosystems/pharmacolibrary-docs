<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Tea tree oil&quot;}]"></div>

# Tea tree oil

- **generic name:** Tea tree oil
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11218](https://go.drugbank.com/drugs/DB11218) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Tea_tree_oil">Wikipedia</a></small></p>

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
| 2026-12-12 19:02 | 9:14 | 0/0/0 | 0/0/0 | 0/0/0 | 408,033/7,950 | einfracz / qwen3.8-27b | 13 | 2/11 | 13/0 | 0 |

## Coverage

- **PubMed hits:** 55 matched, 52 returned
- **screened:** 13  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_6 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Sankaranarayanan_2026.pdf` | Sankaranarayanan P et al., In vitro and in silico validation of th…, In silico pharmacology (2026) | pd | 5 | [10.1007/s40203-026-00610-x](https://doi.org/10.1007/s40203-026-00610-x) | [41930245](https://www.ncbi.nlm.nih.gov/pubmed/41930245) | metadata signals extractable PD data (IC50) |
| `Boukari_2026.pdf` | Boukari W et al., Broad Spectrum Activities of Essential…, Plant disease (2026) | pd | 4 | [10.1094/PDIS-12-25-2549-RE](https://doi.org/10.1094/PDIS-12-25-2549-RE) | [41975581](https://www.ncbi.nlm.nih.gov/pubmed/41975581) | metadata signals extractable PD data (EC50) |
| `Liu_2025.pdf` | Liu Y et al., High-adhesion antimicrobial composite c…, Food chemistry (2025) | pd | 4 | [10.1016/j.foodchem.2024.142007](https://doi.org/10.1016/j.foodchem.2024.142007) | [39549515](https://www.ncbi.nlm.nih.gov/pubmed/39549515) | metadata signals extractable PD data (EC50) |
| `Liu_2026.pdf` | Liu Y et al., Transforming agricultural waste into in…, Pest management science (2026) | pd | 4 | [10.1002/ps.71328](https://doi.org/10.1002/ps.71328) | [42808653](https://www.ncbi.nlm.nih.gov/pubmed/42808653) | metadata signals extractable PD data (EC50) |
| `Mills_2004.pdf` | Mills C et al., Inhibition of acetylcholinesterase by T…, The Journal of pharmacy and… (2004) | pd | 4 | [10.1211/0022357022773](https://doi.org/10.1211/0022357022773) | [15025863](https://www.ncbi.nlm.nih.gov/pubmed/15025863) | metadata signals extractable PD data (IC50) |
| `Peixoto_2024.pdf` | Peixoto PMC et al., Fungicide potential of citronella and t…, Natural product research (2024) | pd | 4 | [10.1080/14786419.2023.2184358](https://doi.org/10.1080/14786419.2023.2184358) | [36855252](https://www.ncbi.nlm.nih.gov/pubmed/36855252) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-12 19:02 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Alkhanjaf_2022 | irrelevant | 0 | 0 | The study focuses on formulation development (thermosensitive gel) and antifungal efficacy (fungal clearance), not the pharmacokinetic disposition parameters (CL, V, etc.) of tea tree oil. |
| popPK | Bisht_2022 | irrelevant | 0 | 0 | The paper is a review of Glycyrrhiza glabra (liquorice) and does not mention or provide pharmacokinetic data for tea_tree_oil. |
| popPK | Boukari_2026 | irrelevant | 0 | 0 | The paper is an agricultural study on antifungal efficacy in blueberries and contains no pharmacokinetic data or disposition parameters. |
| popPK | Bowler_2010 | irrelevant | 0 | 0 | This is an epidemiological study on MRSA decolonization that uses tea tree oil as a topical antimicrobial agent, with no pharmacokinetic data or disposition parameters reported. |
| popPK | Chambino_2026 | irrelevant | 0 | 0 | The study is an in-vitro antimicrobial activity assessment (MIC/IC50) and does not report pharmacokinetic parameters. |
| popPK | Chooluck_2012 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of terpinen-4-ol (a metabolite/constituent) from plai oil (*Zingiber cassumunar*), not tea tree oil. |
| popPK | Chou_2025 | irrelevant | 0 | 0 | The paper is a review of PBPK modeling software and methods, mentioning various drugs and phytochemicals like resveratrol, but contains no specific pharmacokinetic data or quantitative parameters for tea tree oil. |
| popPK | Dryden_2004 | irrelevant | 0 | 0 | The study is a clinical trial assessing the efficacy of tea tree oil for MRSA clearance, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Fu_2026 | irrelevant | 0 | 0 | The paper is a single-cell eQTL mapping study of lung tissue related to lung cancer genetics and contains no pharmacokinetic data for tea tree oil. |
| popPK | Harmansa_2023 | irrelevant | 0 | 0 | The study investigates the antiparasitic efficacy of tea tree oil on fish parasites, reporting mortality and efficacy rates rather than pharmacokinetic parameters (CL, V, etc.). |
| popPK | Herdiana_2025 | irrelevant | 0 | 0 | The paper is a review of nanoparticle delivery systems for gout arthritis and does not contain any pharmacokinetic data or quantitative disposition parameters for tea tree oil. |
| popPK | Ireland_2012 | irrelevant | 0 | 0 | The paper reports on the mechanism of action (cytotoxicity and immune response) of tea tree oil in mice, not its pharmacokinetic parameters. |
| popPK | Kojima_2011 | irrelevant | 0 | 0 | The study focuses on diagnostic imaging for ocular demodicosis and does not report any pharmacokinetic parameters for tea tree oil. |
| popPK | Li_2016 | irrelevant | 0 | 0 | The study is a pharmacodynamic and formulation analysis for pneumonia treatment, reporting therapeutic efficacy and antimicrobial activity rather than quantitative pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Liu_2025 | irrelevant | 0 | 0 | The study focuses on antimicrobial coating and fruit preservation, containing no pharmacokinetic data for tea tree oil. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | This is a formulation and biological activity study focused on pesticide delivery mechanisms, not a pharmacokinetic study reporting disposition parameters like clearance or volume of distribution. |
| PGx | Martín-Pérez_2021 | not_relevant | 0 | 0 | The paper evaluates the in vitro antimicrobial efficacy and cytotoxicity of tea tree oil but contains no data on pharmacogenomics, gene variants, or individual differences in pharmacokinetics/pharmacodynamics. |
| popPK | May_2000 | irrelevant | 0 | 0 | The study is an in-vitro time-kill antimicrobial study, not a pharmacokinetic study. |
| popPK | Mirza_2013 | irrelevant | 1 | 0 | The study is a formulation and efficacy evaluation (fungal clearance) of a dual-loaded gel, not a pharmacokinetic study of tea tree oil, and no quantitative PK parameters are provided. |
| popPK | Mondello_2003 | irrelevant | 0 | 0 | The study focuses on in vitro MICs and in vivo antifungal efficacy in a rat model, not on the pharmacokinetic disposition of tea tree oil. |
| popPK | Mondello_2006 | irrelevant | 0 | 0 | This study investigates the antifungal activity and clearance of Candida species from the vaginal tract, not the pharmacokinetic disposition parameters (CL, V, etc.) of the drug itself. |
| popPK | Rathod_2022 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the therapeutic efficacy and safety of an essential oil blend for COVID-19 symptoms, and it does not report any pharmacokinetic parameters (CL, V, etc.) for tea tree oil. |
| popPK | Sailer_1998 | irrelevant | 0 | 0 | The paper is a review of clinical uses (antiseptic, antimicrobial) and explicitly states that dose-response/PK studies are lacking; it contains no quantitative pharmacokinetic parameters. |
| popPK | Salamat_2026 | irrelevant | 0 | 0 | The paper is a review of chitosan hydrogels and does not mention tea tree oil or provide any pharmacokinetic parameters. |
| popPK | Sharma_2023 | irrelevant | 3 | 0 | The study mentions a pharmacokinetic assessment but does not report any quantitative disposition parameters (CL, V, t1/2, etc.) for tea tree oil; it focuses on physicochemical and in-vitro biological properties. |
| popPK | Sharma_2025 | irrelevant | 0 | 0 | The paper reviews lotilaner, not tea_tree_oil (terpinen-4-ol is only mentioned as a comparator wipe). |
| popPK | Souza_2024 | irrelevant | 0 | 0 | The study investigates the cytotoxic and anti-platelet activities of gamma-terpinene (a component) rather than the pharmacokinetic parameters of the full tea tree oil matrix. |
| popPK | Surendran_2021 | irrelevant | 0 | 0 | The paper is a review of β-myrcene, a different chemical compound, and does not report pharmacokinetic parameters for tea tree oil. |
| popPK | Talath_2026 | irrelevant | 0 | 0 | The paper is a review of natural supplements (curcumin, quercetin, etc.) in breast cancer and does not contain any data, model, or parameters for tea_tree_oil. |
| popPK | Taneja_2023 | irrelevant | 0 | 0 | The paper focuses on green tea and kratom-drug interactions and does not report pharmacokinetic parameters for tea_tree_oil. |
| PGx | Torres_2019 | not_relevant | 0 | 0 | The paper investigates bacterial resistance mechanisms to tea tree oil in Staphylococcus aureus, not human pharmacogenomics. |
| popPK | Tsao_2010 | irrelevant | 0 | 0 | The study investigates the antimicrobial efficacy and mechanism of action of tea tree oil in a murine infection model, not its pharmacokinetic disposition parameters. |
| popPK | Villapiano_2026 | irrelevant | 0 | 0 | This is a review on food-grade oils and green excipients in nanoemulsion formulation, not a pharmacokinetic study reporting quantitative disposition parameters for tea tree oil. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btea_tree_oil%5D&amp;body=Drug%3A%20tea_tree_oil%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tea_tree_oil%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
