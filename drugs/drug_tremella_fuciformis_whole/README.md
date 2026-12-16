<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Tremella fuciformis whole&quot;}]"></div>

# Tremella fuciformis whole

- **generic name:** Tremella fuciformis whole
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14359](https://go.drugbank.com/drugs/DB14359) · **PubChem:** none

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Wu_2015_AR](drugs/drug_tremella_fuciformis_whole/pd_Wu_2015_AR.md) | aldose reductase ← tremella_fuciformis_whole · inhibition effect | — | Wu T et al., Antidiabetic and antioxidant activities…, International journal of me… (2015) | [10.1615/intjmedmushrooms.v17.i2.40](https://doi.org/10.1615/intjmedmushrooms.v17.i2.40) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 22:44 | 3:15 | 0/0/0 | 1/0/0 | 0/0/0 | 113,096/5,225 | einfracz / qwen3.8-27b | 3 | 0/3 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 20 matched, 19 returned
- **screened:** 3  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_5 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Deng_2020.pdf` | Deng Y et al., Synergistic immunomodulatory effect of…, International journal of bi… (2020) | pd | 4 | [10.1016/j.ijbiomac.2020.09.199](https://doi.org/10.1016/j.ijbiomac.2020.09.199) | [33002533](https://www.ncbi.nlm.nih.gov/pubmed/33002533) | metadata signals extractable PD data (EC50) |
| `Jiang_2026.pdf` | Jiang LQ et al., Preparation, characterization, antioxid…, International journal of bi… (2026) | pd | 4 | [10.1016/j.ijbiomac.2026.152353](https://doi.org/10.1016/j.ijbiomac.2026.152353) | [42070597](https://www.ncbi.nlm.nih.gov/pubmed/42070597) | metadata signals extractable PD data (IC50) |
| `Liu_2019.pdf` | Liu W et al., Chemical Compounds and Antioxidant Acti…, International journal of me… (2019) | pd | 4 | [10.1615/IntJMedMushrooms.2019030099](https://doi.org/10.1615/IntJMedMushrooms.2019030099) | [31002605](https://www.ncbi.nlm.nih.gov/pubmed/31002605) | metadata signals extractable PD data (IC50) |
| `Wang_2016.pdf` | Wang Z et al., Structure elucidation of a non-branched…, Carbohydrate polymers (2016) | pd | 4 | [10.1016/j.carbpol.2016.06.094](https://doi.org/10.1016/j.carbpol.2016.06.094) | [27516247](https://www.ncbi.nlm.nih.gov/pubmed/27516247) | metadata signals extractable PD data (EC50) |
| `Wu_2015.pdf` | Wu T et al., Antidiabetic and antioxidant activities…, International journal of me… (2015) | pd | 4 | [10.1615/intjmedmushrooms.v17.i2.40](https://doi.org/10.1615/intjmedmushrooms.v17.i2.40) | [25746618](https://www.ncbi.nlm.nih.gov/pubmed/25746618) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-12 22:44 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Deng_2020 | irrelevant | 0 | 0 | The paper investigates in-vitro immunomodulatory effects of a polysaccharide mixture, not the pharmacokinetics of tremella_fuciformis_whole. |
| popPK | Ding_2016 | irrelevant | 0 | 0 | The paper reports on the isolation of chemical compounds from *Tremella foliacea* and their in vitro biological activity (cytotoxicity and enzyme inhibition), not the pharmacokinetics of the drug *tremella_fuciformis_whole*. |
| popPK | Guo_2004 | irrelevant | 0 | 0 | The study investigates prebiotic effects on cecal microbiota in chickens, not the pharmacokinetics of tremella_fuciformis_whole. |
| popPK | Jiang_2026 | irrelevant | 0 | 0 | The study focuses on the physicochemical characterization, antioxidant activity, and food application of Tremella fuciformis polysaccharide, containing no pharmacokinetic data. |
| popPK | Liu_2019 | irrelevant | 0 | 0 | The study analyzes the chemical composition and in-vitro antioxidant activity of volatile oil from Tremella fuciformis, reporting no pharmacokinetic parameters. |
| popPK | Liu_2023 | irrelevant | 0 | 0 | The paper is a study on the purification and in-vitro antioxidant/prebiotic activity of polysaccharides from *Tremella sanguinea*, not a pharmacokinetic study of *Tremella fuciformis*. |
| PGx | Senn_2022 | not_relevant | 0 | 0 | The paper discusses environmental microbiology and post-fire ecosystem recovery, not pharmacogenomics or drug pharmacokinetics. |
| PGx | Shen_2026 | not_relevant | 0 | 0 | The paper reports on genome assembly and evolution of Naematelia sinensis, not pharmacogenomic effects on the PK/PD parameters of Tremella fuciformis. |
| popPK | Tong_1994 | irrelevant | 0 | 0 | The paper describes in-vitro cytotoxicity and cell membrane changes, not pharmacokinetic parameters. |
| popPK | Tsai_2003 | irrelevant | 0 | 0 | The paper describes an in vitro chemiluminescence assay for superoxide-scavenging activity and does not report any pharmacokinetic parameters. |
| popPK | Wang_2016 | irrelevant | 0 | 0 | The paper focuses on the chemical structure elucidation and antioxidant activity of a polysaccharide from Tremella sanguinea, which is a different species than Tremella fuciformis, and reports no pharmacokinetic parameters. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The paper reports in-vitro bioactivity assays (IC50) and compound isolation, containing no pharmacokinetic data such as clearance, volume, or half-life for Tremella fuciformis or its constituents. |
| popPK | Wu_2015 | irrelevant | 0 | 0 | The study reports in vitro pharmacological activities (enzyme inhibition and antioxidant capacity), not pharmacokinetic parameters. |
| popPK | Wu_2022 | irrelevant | 0 | 0 | The paper is a study on chemical profiling and antioxidant activity of fermentation metabolites, not a pharmacokinetic study. |
| popPK | Zhang_2025 | irrelevant | 0 | 0 | The study investigates the in vitro effect of Tremella fuciformis polysaccharide on starch digestion and amylase activity, not the pharmacokinetic disposition parameters (CL, V, etc.) of the compound in a biological system. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btremella_fuciformis_whole%5D&amp;body=Drug%3A%20tremella_fuciformis_whole%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tremella_fuciformis_whole%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
