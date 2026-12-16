<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Ligilactobacillus Salivarius&quot;}]"></div>

# Ligilactobacillus Salivarius

- **generic name:** Ligilactobacillus Salivarius
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16544](https://go.drugbank.com/drugs/DB16544) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Lactobacillus_salivarius">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Yenuganti_2021_viability](drugs/drug_ligilactobacillus_salivarius/pd_Yenuganti_2021_viability.md) | viability ← ligilactobacillus_salivarius · inhibition effect | — | Yenuganti VR et al., In vitro evaluation of anticancer effec…, Journal of applied microbio… (2021) | [10.1111/jam.15060](https://doi.org/10.1111/jam.15060) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 04:27 | 9:59 | 0/0/0 | 1/0/0 | 0/0/0 | 345,280/7,304 | einfracz / qwen3.8-27b | 11 | 0/11 | 11/0 | 0 |

## Coverage

- **PubMed hits:** 28 matched, 25 returned
- **screened:** 11  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Joyce_2014.pdf` | Joyce SA et al., Regulation of host weight gain and lipi…, Proceedings of the National… (2014) | pgx | 5 | [10.1073/pnas.1323599111](https://doi.org/10.1073/pnas.1323599111) | [24799697](https://www.ncbi.nlm.nih.gov/pubmed/24799697) | metadata signals extractable PGX data (Abcg5) |

<sub>queue written 2026-12-13 04:26 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdelgadir_2024 | irrelevant | 0 | 0 | The paper is a study on the synthesis of silver nanoparticles using Lactobacillus salivarius and their biological activities; it does not contain pharmacokinetic data for Lactobacillus salivarius. |
| popPK | Castelli_2025 | irrelevant | 0 | 0 | The study investigates the efficacy of Lactobacillus salivarius as a probiotic to inhibit pathogen growth in cattle feces, not its pharmacokinetic disposition parameters. |
| popPK | Dewi_2024 | irrelevant | 0 | 0 | The study investigates the antimicrobial efficacy of Lactobacillus salivarius against Salmonella in drinking water and turkey poults, reporting bacterial counts (CFU) rather than pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Dobreva_2024 | irrelevant | 0 | 0 | The study is an in-vitro investigation of probiotic mechanisms (antimicrobial, antioxidant, cytotoxic) and does not report any pharmacokinetic parameters for the bacteria. |
| popPK | EFSA_2026 | irrelevant | 0 | 0 | The paper is an EFSA safety assessment of microbiological agents for food/feed (QPS list update) and does not report any pharmacokinetic parameters for Ligilactobacillus_salivarius. |
| popPK | Jach_2026 | irrelevant | 0 | 0 | The paper is a narrative review of probiotic-plant interactions and does not report population pharmacokinetic parameters (CL, V, etc.) for Lactobacillus salivarius. |
| popPK | Jimenez-Trigos_2022 | irrelevant | 0 | 0 | The paper is an in-vitro microbiological study characterizing the antimicrobial activity of lactic acid bacteria against Salmonella, not a pharmacokinetic study of L. salivarius. |
| PGx | Joyce_2014 | not_relevant | 0 | 0 | The paper studies the metabolic effects of a bacterial enzyme (bile salt hydrolase) on the host, not the pharmacokinetics or pharmacodynamics of the probiotic *Ligilactobacillus salivarius* itself. |
| popPK | Kaczmarczyk_2022 | irrelevant | 0 | 0 | The paper is a clinical study on the metabolic and microbiota effects of a probiotic intervention in humans, not a pharmacokinetic study reporting disposition parameters for ligilactobacillus_salivarius. |
| PGx | Lan_2025 | not_relevant | 0 | 0 | The paper discusses a gene-microbe interaction in chickens affecting fat deposition, not the pharmacokinetics or pharmacodynamics of ligilactobacillus_salivarius as a therapeutic drug. |
| popPK | Li_2022 | irrelevant | 0 | 0 | The study focuses on the enzymatic inhibition of Lactobacillus salivarius bile salt hydrolase (lsBSH) by amentoflavone, reporting IC50 and Ki values for enzyme activity, but does not report any pharmacokinetic parameters (CL, V, t1/2, etc.) for the drug or the bacterium. |
| PGx | Pan_2023 | not_relevant | 0 | 0 | The paper investigates tryptophan metabolism in lactic acid bacteria (microbial pharmacology/microbiome), not the pharmacokinetics or pharmacodynamics of a drug in humans based on human genetic variants. |
| popPK | Ranmeechai_2026 | irrelevant | 0 | 0 | The study is an in-vitro fermentation and bioactivity assay, not a pharmacokinetic study, and reports no disposition parameters for ligilactobacillus_salivarius. |
| popPK | Slanzon_2022 | irrelevant | 0 | 0 | The paper is a microbiome study of calves and reports no pharmacokinetic parameters for *Ligilactobacillus salivarius* (or *Lactobacillus salivarius* as a drug). |
| popPK | Soto_2016 | irrelevant | 0 | 0 | The study evaluates the immunological and haematological effects of a probiotic mixture containing *Lactobacillus salivarius* in calves, not the pharmacokinetic parameters of the bacterium itself. |
| PGx | Suzuki_2012 | not_relevant | 0 | 0 | The paper is a clinical trial regarding a probiotic intervention, not a pharmacogenomic study. |
| popPK | Tsai_2025 | irrelevant | 0 | 0 | The study investigates the clinical efficacy of a probiotic on neonatal jaundice and gut microbiome diversity, not the pharmacokinetics or quantitative disposition parameters of the bacterial strain. |
| popPK | Vera_2009 | irrelevant | 0 | 0 | The paper describes the molecular characterization and mechanism of action of a bacteriocin produced by Lactobacillus salivarius, not the pharmacokinetics of the bacterium itself. |
| popPK | Wang_2010 | irrelevant | 0 | 0 | The paper describes a pharmacodynamic study of intestinal motility, not pharmacokinetics, and Lactobacillus salivarius is used as a negative control. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The study focuses on the immunological and microbiological effects of *Ligilactobacillus salivarius* on atopic dermatitis in mice, not its pharmacokinetic disposition parameters (CL, V, ka, etc.). |
| popPK | Wu_2026 | irrelevant | 0 | 0 | The study is a microbiological trial measuring Salmonella Pullorum shedding and cecal microbiota composition in chickens, not a pharmacokinetic study of L. salivarius. |
| popPK | Yang_2024 | irrelevant | 0 | 0 | The paper is an in-vitro functional study on probiotic fermentation of peanuts and contains no pharmacokinetic data for the subject drug. |
| popPK | Yenuganti_2021 | irrelevant | 0 | 0 | The study is an in-vitro evaluation of anticancer effects and does not report pharmacokinetic parameters. |
| popPK | Yuksekdag_2025 | irrelevant | 0 | 0 | The paper studies the antimicrobial, anti-biofilm, and antioxidant properties of silver nanoparticles synthesized using Ligilactobacillus salivarius postbiotics, and contains no pharmacokinetic data for the bacterium. |
| popPK | Yuzbasioglu_2026 | irrelevant | 0 | 0 | The study focuses on genotoxicity and cytotoxicity of silver nanoparticles synthesized using *Ligilactobacillus salivarius* postbiotics, and contains no pharmacokinetic data or disposition parameters for the organism itself. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bligilactobacillus_salivarius%5D&amp;body=Drug%3A%20ligilactobacillus_salivarius%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ligilactobacillus_salivarius%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
