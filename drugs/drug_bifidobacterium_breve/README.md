<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Bifidobacterium breve&quot;}]"></div>

# Bifidobacterium breve

- **generic name:** Bifidobacterium breve
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16549](https://go.drugbank.com/drugs/DB16549) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Bifidobacterium_breve">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span> | [Chen_2023_PASI](drugs/drug_bifidobacterium_breve/pd_Chen_2023_PASI.md) | cumulative score ← bifidobacterium_breve · direct sigmoid Emax (Hill) effect | — | Chen X et al., Dose-Response Efficacy and Mechanisms o…, Nutrients (2023) | [10.3390/nu15081952](https://doi.org/10.3390/nu15081952) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span> | [Chen_2023_ear_thickness](drugs/drug_bifidobacterium_breve/pd_Chen_2023_ear_thickness.md) | ear thickness ← bifidobacterium_breve · direct sigmoid Emax (Hill) effect | — | Chen X et al., Dose-Response Efficacy and Mechanisms o…, Nutrients (2023) | [10.3390/nu15081952](https://doi.org/10.3390/nu15081952) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span> | [Chen_2023_histological_score](drugs/drug_bifidobacterium_breve/pd_Chen_2023_histological_score.md) | histological score ← bifidobacterium_breve · direct sigmoid Emax (Hill) effect | — | Chen X et al., Dose-Response Efficacy and Mechanisms o…, Nutrients (2023) | [10.3390/nu15081952](https://doi.org/10.3390/nu15081952) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 01:26 | 6:25 | 0/0/0 | 3/0/0 | 0/0/0 | 177,219/7,818 | einfracz / qwen3.8-27b | 5 | 0/5 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 33 matched, 26 returned
- **screened:** 5  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Asefa_2026 | irrelevant | 0 | 0 | The study characterizes the composition and in vitro bioactivity of postbiotics, not the pharmacokinetics of bifidobacterium breve. |
| PGx | Bottacini_2018 | not_relevant | 0 | 0 | The paper investigates the genomic determinants of carbohydrate metabolism and phenotype in Bifidobacterium breve, but does not report on how human gene variants affect the pharmacokinetics or pharmacodynamics of bifidobacterium_breve as a drug. |
| popPK | Chen_2023 | irrelevant | 0 | 0 | The study is a pharmacodynamic/efficacy investigation of a probiotic in mice, reporting dose-response for psoriasis symptoms and microbiome changes, but it does not report any quantitative pharmacokinetic parameters (CL, V, Ka, T1/2) for the organism. |
| popPK | EFSA_2026 | irrelevant | 0 | 0 | The paper is a regulatory safety assessment (QPS) of microorganisms and contains no pharmacokinetic data or studies. |
| popPK | Garcia-Mauriño_2025 | irrelevant | 0 | 0 | This is a microbiome/epidemiological cohort study investigating associations between gut microbiota composition and respiratory infections, not a pharmacokinetic study of Bifidobacterium breve. |
| popPK | Gu_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacological effects of Coptis chinensis and Bifidobacterium breve on Alzheimer's disease in mice (behavioral, histological, and molecular markers), containing no pharmacokinetic data or disposition parameters for B. breve. |
| popPK | Ishii_2021 | irrelevant | 0 | 0 | The study investigates the neuroprotective effects and mechanistic impact of *Bifidobacterium breve* on hippocampal memory in mice, not its pharmacokinetic disposition parameters. |
| popPK | Islam_2022 | irrelevant | 0 | 0 | The paper is a review of immune system rejuvenation measures against coronavirus and does not contain any pharmacokinetic data or parameters for bifidobacterium_breve. |
| popPK | Jach_2026 | irrelevant | 0 | 0 | This is a narrative review on probiotic-phytochemical synergy and antimicrobial mechanisms; it contains no pharmacokinetic studies or quantitative disposition parameters for bifidobacterium_breve. |
| PGx | Kan_2020 | not_relevant | 0 | 0 | The paper investigates the ecological adaptation and genotypic similarity of Bifidobacterium strains in mothers and infants, not the effect of human gene variants on the pharmacokinetics or pharmacodynamics of Bifidobacterium breve as a therapeutic agent. |
| popPK | Moawad_2025 | irrelevant | 0 | 0 | The paper studies the antimicrobial effects of cobalt oxide nanoparticles on Bifidobacterium breve, not the pharmacokinetics of bifidobacterium_breve. |
| popPK | Ren_2018 | irrelevant | 0 | 0 | This is an immunological study investigating the anti-allergic effects of Bifidobacterium breve on allergic rhinitis in mice, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Rigo-Adrover_2019 | irrelevant | 0 | 0 | The study investigates the protective effects of Bifidobacterium breve C50 in a rotavirus infection model in rats, focusing on clinical symptoms and immune response rather than pharmacokinetic parameters. |
| popPK | Solito_2021 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the metabolic effects (insulin sensitivity) of a probiotic, not a pharmacokinetic study reporting disposition parameters like clearance or volume of distribution. |
| popPK | Sondergaard_2016 | irrelevant | 0 | 0 | The paper is an in-vitro microbiology study measuring the antibacterial IC50 of fungal metabolites against *Bifidobacterium breve*, not a pharmacokinetic study of bifidobacterium_breve as a drug. |
| popPK | Tremblay_2021 | irrelevant | 0 | 0 | The study assesses microbiota composition and safety, not pharmacokinetic parameters (CL, V, ka) of Bifidobacterium breve. |
| popPK | Valvaikar_2024 | irrelevant | 0 | 0 | The study focuses on the neuroprotective and mechanistic effects of the probiotic in a rat model, reporting behavioral and biochemical parameters rather than quantitative population pharmacokinetic parameters. |
| PGx | Wang_2026 | not_relevant | 0 | 0 | The paper focuses on the identification and safety of probiotic strains, containing no data on pharmacokinetics or pharmacodynamics of bifidobacterium_breve as a drug. |
| popPK | Wu_2019 | irrelevant | 0 | 0 | The paper studies the metabolism of the drug pedunculoside, with bifidobacterium_breve acting as a metabolic agent (enzyme/bacteria) rather than the subject drug. |
| popPK | Yang_2020 | irrelevant | 0 | 0 | The paper is an in vitro transcriptomic and mechanistic study on the antibacterial effect of Bifidobacterium breve on C. difficile, containing no pharmacokinetic data or disposition parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbifidobacterium_breve%5D&amp;body=Drug%3A%20bifidobacterium_breve%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_bifidobacterium_breve%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
