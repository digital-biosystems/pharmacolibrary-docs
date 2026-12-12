<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Bifidobacterium bifidum&quot;}]"></div>

# Bifidobacterium bifidum

- **generic name:** Bifidobacterium bifidum
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16538](https://go.drugbank.com/drugs/DB16538) · **PubChem:** none
- **groups:** approved, investigational, withdrawn

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Bifidobacterium_bifidum">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from keyword rules on the title and abstract — no LLM answer yet).">human + animal</span> | [Zhang_2024_BMD](drugs/drug_bifidobacterium_bifidum/pd_Zhang_2024_BMD.md) | bone mineral density ← Bifidobacterium bifidum · stimulation effect | — | Zhang J et al., Food & function (2024) | [10.1039/d3fo05212e](https://doi.org/10.1039/d3fo05212e) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from keyword rules on the title and abstract — no LLM answer yet).">human + animal</span> | [Zhang_2024_BV_TV](drugs/drug_bifidobacterium_bifidum/pd_Zhang_2024_BV_TV.md) | bone volume/total volume ratio ← Bifidobacterium bifidum · stimulation effect | — | Zhang J et al., Food & function (2024) | [10.1039/d3fo05212e](https://doi.org/10.1039/d3fo05212e) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from keyword rules on the title and abstract — no LLM answer yet).">human + animal</span> | [Zhang_2024_Tb_N](drugs/drug_bifidobacterium_bifidum/pd_Zhang_2024_Tb_N.md) | trabecular number ← Bifidobacterium bifidum · stimulation effect | — | Zhang J et al., Food & function (2024) | [10.1039/d3fo05212e](https://doi.org/10.1039/d3fo05212e) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-11 15:57 | 9:38 | 0/0/0 | 3/0/0 | 0/0/0 | 259,524/8,819 | einfracz / qwen3.8-27b | 9 | 0/9 | 9/0 | 0 |

## Coverage

- **PubMed hits:** 61 matched, 44 returned
- **screened:** 9  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Erkaya_2015.pdf` | Erkaya T et al., Bioactivity of water soluble extracts a…, The Journal of dairy resear… (2015) | pd | 4 | [10.1017/S0022029914000703](https://doi.org/10.1017/S0022029914000703) | [25592630](https://www.ncbi.nlm.nih.gov/pubmed/25592630) | metadata signals extractable PD data (IC50) |
| `Gonzalez-Gonzalez_2013.pdf` | Gonzalez-Gonzalez C et al., Novel probiotic-fermented milk with ang…, International journal of fo… (2013) | pd | 4 | [10.1016/j.ijfoodmicro.2013.09.002](https://doi.org/10.1016/j.ijfoodmicro.2013.09.002) | [24135669](https://www.ncbi.nlm.nih.gov/pubmed/24135669) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-11 15:57 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Apan_2026 | irrelevant | 0 | 0 | The paper is a scoping review on dietary supplements in pregnancy and contains no pharmacokinetic data for *Bifidobacterium bifidum*. |
| popPK | Avendaño-Pérez_2015 | irrelevant | 0 | 0 | The study focuses on microbial interactions and the survival/growth of *Salmonella Typhimurium* in gut microbiota models, containing no pharmacokinetic parameters for *Bifidobacterium bifidum*. |
| PGx | Bondarenko_2009 | not_relevant | 0 | 0 | The paper describes the immobilization of bacteria on sorbent beads and does not report any pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Dang_2025 | irrelevant | 0 | 0 | The study focuses on gut microbiome signatures predicting 5-ASA efficacy in ulcerative colitis and does not report pharmacokinetic parameters for *Bifidobacterium bifidum*. |
| popPK | EFSA_2026 | irrelevant | 0 | 0 | The paper is a regulatory safety assessment (QPS list update) for microorganisms and does not contain any pharmacokinetic studies or quantitative PK parameters for bifidobacterium_bifidum. |
| popPK | Gustin_2025 | irrelevant | 0 | 0 | The paper investigates gastrointestinal microbiome signatures (including Bifidobacterium) associated with malaria parasite levels, not the pharmacokinetics of bifidobacterium_bifidum as a drug. |
| popPK | Hussein_2026 | irrelevant | 0 | 0 | The paper is a systematic review of the herbal plant Orostachys japonica and contains no data on bifidobacterium_bifidum pharmacokinetics. |
| popPK | Jach_2026 | irrelevant | 0 | 0 | This is a narrative review on antimicrobial mechanisms and contains no quantitative pharmacokinetic parameter data. |
| popPK | Joshi_2019 | irrelevant | 0 | 0 | The paper investigates the antimicrobial and prebiotic effects of a pomegranate extract on bacteria, containing no pharmacokinetic parameters (CL, V, etc.) for Bifidobacterium bifidum. |
| popPK | Kaczmarczyk_2022 | irrelevant | 0 | 0 | The study is a microbiome analysis of gut flora in humans and does not report pharmacokinetic parameters (such as clearance or volume) for the probiotic organism itself. |
| PGx | Kan_2020 | not_relevant | 0 | 0 | The study analyzes carbohydrate utilization and genetic similarity of Bifidobacterium strains, which is a microbiology/physiology study, not a pharmacogenomic analysis of a drug's PK or PD. |
| popPK | Leiva-Castro_2025 | irrelevant | 0 | 0 | This is a systematic review of nutraceuticals in rheumatoid arthritis and does not report quantitative pharmacokinetic parameters for Bifidobacterium bifidum. |
| PGx | Lu_2021 | not_relevant | 0 | 0 | The paper analyzes the comparative genomics of Bifidobacterium bifidum strains, not the pharmacogenomics of a drug's PK or PD. |
| popPK | Marteau_1997 | irrelevant | 0 | 0 | The study measures the survival of bacteria in an in-vitro/in-vivo model, which is not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, etc.) for the bacteria as a drug. |
| popPK | Nuñez_2023 | irrelevant | 0 | 0 | The paper describes the development of an E. coli biosensor for quantifying fucose, not the pharmacokinetics of bifidobacterium_bifidum. |
| popPK | Obrador_2026 | irrelevant | 0 | 0 | This is a review on radiation countermeasures and does not contain any pharmacokinetic data or models for Bifidobacterium bifidum. |
| popPK | Perunova_2010 | irrelevant | 0 | 0 | The study investigates the effects of chemical analogues on the growth and biofilm formation of Bifidobacterium bifidum in a microbiological setting, not the pharmacokinetics of bifidobacterium_bifidum as a drug. |
| PGx | Samarra_2025 | not_relevant | 0 | 0 | The paper describes metabolic capabilities and antibiotic resistance of gut bacteria (Bifidobacterium bifidum) and does not report a pharmacogenomic effect on the pharmacokinetics or pharmacodynamics of a drug. |
| PGx | Vatanen_2019 | not_relevant | 0 | 0 | The paper discusses early life gut microbiome dynamics and strain diversity (including Bifidobacterium bifidum), but it does not report any pharmacokinetic or pharmacodynamic parameters, drug responses, or gene variant effects on drug metabolism. |
| PGx | Wang_2024 | not_relevant | 0 | 0 | The paper reports the role of *Bifidobacterium bifidum* as a gut bacterium in modulating *Voriconazole* metabolism, not as a drug, and does not report pharmacogenomic effects. |
| PGx | Wang_2024_2 | not_relevant | 0 | 0 | The paper studies the interaction between host genetics (FUT2) and the persistence of the probiotic Bifidobacterium infantis, but the specific strain Bifidobacterium bifidum is noted as not utilizing the relevant glycans and showing no genetic effect, and B. bifidum is a probiotic rather than a drug with PK/PD parameters in this context. |
| popPK | Yip_2023 | irrelevant | 0 | 0 | The study focuses on the microbiome ecology of carbapenem-resistant Enterobacteriaceae and does not contain any pharmacokinetic data for bifidobacterium_bifidum. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbifidobacterium_bifidum%5D&amp;body=Drug%3A%20bifidobacterium_bifidum%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_bifidobacterium_bifidum%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
