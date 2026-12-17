<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Recombinant soluble human CD4&quot;}]"></div>

# Recombinant soluble human CD4

- **generic name:** Recombinant soluble human CD4
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB17782](https://go.drugbank.com/drugs/DB17782) · **PubChem:** none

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
| 2026-12-14 17:56 | 8:13 | 0/0/0 | 0/0/0 | 0/0/0 | 216,835/7,568 | einfracz / qwen3.8-27b | 5 | 0/5 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 27 matched, 47 returned
- **screened:** 6  ·  **relevant:** 2
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_6 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Kahn_1990.pdf` | Kahn JO et al., The safety and pharmacokinetics of reco…, Annals of internal medicine (1990) | popPK | 9 | [10.7326/0003-4819-112-4-](https://doi.org/10.7326/0003-4819-112-4-) | [2297204](https://pubmed.ncbi.nlm.nih.gov/2297204) | The study reports PK parameters (Vd, CL, bioavailability) for rCD4 in humans, but specific numeric values for Vd and CL are not provided in the text, only qualitative descriptions and bioavailability percentages. |
| `Shearer_1995.pdf` | Shearer WT et al., Transport of recombinant human CD4-immu…, Clinical and diagnostic lab… (1995) | popPK | 9 | [10.1128/cdli.2.3.281-285.1995](https://doi.org/10.1128/cdli.2.3.281-285.1995) | [7664172](https://pubmed.ncbi.nlm.nih.gov/7664172) | The study reports quantitative pharmacokinetic parameters (half-lives, concentrations) for recombinant soluble human CD4 (rCD4-IgG) in humans. |
| `Hepburn_1995.pdf` | Hepburn TW et al., Renal catabolism of recombinant human s…, Drug metabolism and disposi… (1995) | popPK | 8 |  | [8654191](https://pubmed.ncbi.nlm.nih.gov/8654191) | The study reports pharmacokinetic analysis and tissue distribution data for recombinant soluble CD4 in rats, but specific numeric values for clearance, volume, or half-life are not explicitly listed in the provided text. |
| `Hodges_1991.pdf` | Hodges TL et al., Phase 1 study of recombinant human CD4-…, Antimicrobial agents and ch… (1991) | popPK | 8 | [10.1128/AAC.35.12.2580](https://doi.org/10.1128/AAC.35.12.2580) | [1810192](https://pubmed.ncbi.nlm.nih.gov/1810192) | The study reports qualitative PK findings (small volume, prolonged half-life, variable absorption) and peak concentrations, but specific numeric values for clearance, volume, or half-life are not provided in the text. |
| `Husson_1992.pdf` | Husson RN et al., Phase I study of continuous-infusion so…, The Journal of pediatrics (1992) | popPK | 8 | [10.1016/s0022-3476(05)81161-8](https://doi.org/10.1016/s0022-3476(05)81161-8) | [1357124](https://pubmed.ncbi.nlm.nih.gov/1357124) | The study is a Phase I PK study of recombinant soluble CD4 in humans, but the provided evidence contains only qualitative descriptions (e.g., "levels increased proportionately") without specific numeric PK parameters like clearance or volume. |
| `Pardridge_1992.pdf` | Pardridge WM et al., Transport of recombinant CD4 through th…, The Journal of pharmacology… (1992) | popPK | 8 |  | [1602382](https://pubmed.ncbi.nlm.nih.gov/1602382) | The study reports quantitative pharmacokinetic parameters (half-life, volume of distribution) for recombinant CD4 in rats. |

<sub>queue written 2026-12-14 17:56 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Agrawal_2012 | irrelevant | 0 | 0 | The paper describes in vitro synthesis and activity of HIV integrase inhibitors, not the pharmacokinetics of recombinant soluble human CD4. |
| popPK | Arvinte_1990 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of binding affinity and aggregation, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Burstyn_1996 | irrelevant | 0 | 0 | The paper is a review of viral removal strategies and does not report pharmacokinetic parameters for recombinant soluble CD4. |
| popPK | Byrn_1989 | irrelevant | 0 | 0 | The paper describes in vitro antiviral activity and mechanism of action, not pharmacokinetic disposition parameters. |
| popPK | Chamow_1994 | irrelevant | 0 | 0 | The study focuses on CD4-IgG (an immunoadhesin), not recombinant soluble human CD4, and reports qualitative persistence changes rather than quantitative PK parameters for the target drug. |
| popPK | Chen_2016 | irrelevant | 0 | 0 | The study focuses on a CD4-antibody fusion protein (4Dm2m), not the drug recombinant_soluble_human_cd4. |
| popPK | Clerici_1993 | irrelevant | 0 | 0 | The study focuses on in vitro immunological effects (T helper cell function) rather than pharmacokinetic disposition parameters. |
| popPK | DeVico_2007 | irrelevant | 0 | 0 | The paper is an immunology study on HIV vaccine efficacy in macaques and does not report pharmacokinetic parameters for recombinant soluble human CD4. |
| popPK | Dereuddre-Bosquet_2012 | irrelevant | 2 | 0 | The study focuses on the antiviral efficacy of a miniCD4 mimetic (M48U1) rather than recombinant soluble human CD4, and while it mentions PK assessment, no quantitative PK parameters (CL, V, t1/2) for the subject drug are provided in the text. |
| popPK | Ghetie_1990 | irrelevant | 0 | 0 | The study focuses on the preparation and characterization of rCD4-ricin conjugates, not the pharmacokinetics of recombinant soluble human CD4 itself, and no PK parameters are provided. |
| popPK | Griffin_1993 | irrelevant | 0 | 0 | The paper is an immunological study of measles that mentions soluble CD4 as a biomarker but does not report pharmacokinetic parameters for recombinant soluble human CD4. |
| popPK | Hepburn_1995 | relevant | 8 | 2 | The study reports pharmacokinetic analysis and tissue distribution data for recombinant soluble CD4 in rats, but specific numeric values for clearance, volume, or half-life are not explicitly listed in the provided text. |
| popPK | Hodges_1991 | relevant | 8 | 2 | The study reports qualitative PK findings (small volume, prolonged half-life, variable absorption) and peak concentrations, but specific numeric values for clearance, volume, or half-life are not provided in the text. |
| popPK | Husson_1992 | relevant | 8 | 0 | The study is a Phase I PK study of recombinant soluble CD4 in humans, but the provided evidence contains only qualitative descriptions (e.g., "levels increased proportionately") without specific numeric PK parameters like clearance or volume. |
| popPK | Kahn_1990 | relevant | 9 | 2 | The study reports PK parameters (Vd, CL, bioavailability) for rCD4 in humans, but specific numeric values for Vd and CL are not provided in the text, only qualitative descriptions and bioavailability percentages. |
| popPK | Katayama_2001 | irrelevant | 0 | 0 | The study measures serum levels of soluble CD4 (sCD4) as an immunological biomarker in hepatitis C patients, not the pharmacokinetics of recombinant soluble human CD4 as a drug. |
| popPK | Kidd_1992 | irrelevant | 0 | 0 | The paper investigates flow cytometric interference of rCD4-IgG on CD4+ lymphocyte counts, not the pharmacokinetic disposition parameters (CL, V, etc.) of the drug. |
| popPK | Li_2023 | irrelevant | 0 | 0 | The paper focuses on HIV reservoir depletion and ISR signaling in CD4+ T cells, containing no pharmacokinetic data for recombinant soluble human CD4. |
| popPK | Luo_2026 | irrelevant | 0 | 0 | The paper describes the mechanism of action and efficacy of a fusion protein (15x sCD4-Fc) in reducing HIV reservoirs, but does not report pharmacokinetic parameters (CL, V, t1/2) for recombinant soluble human CD4. |
| popPK | López-Huertas_2017 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics of Maraviroc (MVC) on HIV-1 latency in vitro and does not report pharmacokinetic parameters for recombinant soluble human CD4. |
| popPK | López-Huertas_2019 | irrelevant | 0 | 0 | The paper is a cross-sectional study on HIV-1 viral reservoir size in HIV/HCV co-infected patients and does not report pharmacokinetic parameters for recombinant soluble human CD4. |
| popPK | Martínez-Román_2020 | irrelevant | 0 | 0 | The paper investigates viral splicing and transcription in HIV/HCV coinfected patients and does not report pharmacokinetic parameters for recombinant soluble human CD4. |
| popPK | Moore_1994 | irrelevant | 0 | 0 | The paper studies the development of anti-gp120 antibody responses in HIV-infected humans and does not report pharmacokinetic parameters for recombinant soluble human CD4. |
| popPK | Osburne_1999 | irrelevant | 0 | 0 | The paper describes the production and purification of the protein in E. coli, not its pharmacokinetics in a biological subject. |
| popPK | Qian_1992 | irrelevant | 2 | 0 | The study focuses on the pharmacokinetics of ddC, with soluble CD4 acting as a co-administered agent, and no specific numeric PK parameters for soluble CD4 are provided in the evidence. |
| popPK | Reeves_1993 | irrelevant | 0 | 0 | The paper is an immunology study analyzing antibody responses in mice, not a pharmacokinetic study, and contains no PK parameters. |
| popPK | Rezaei_2018 | irrelevant | 0 | 0 | The paper is a mechanistic study on HIV latency in T cells and does not report pharmacokinetic parameters for recombinant soluble human CD4. |
| popPK | Sanhajariya_2020 | irrelevant | 1 | 1 | The paper is an in silico simulation of snake venom pharmacokinetics, and rCD4 is only listed in a supplementary table as a reference protein for allometric scaling, not as the subject of the study. |
| popPK | Schacker_1995 | irrelevant | 2 | 0 | The abstract mentions linear pharmacokinetics but provides no quantitative disposition parameters (CL, V, t1/2) in the evidence. |
| popPK | Scheerens_2011 | irrelevant | 0 | 0 | The study evaluates MTRX1011A, a monoclonal antibody, not recombinant soluble human CD4. |
| popPK | Schooley_1990 | irrelevant | 2 | 0 | The study mentions pharmacokinetics and serum levels but provides no quantitative PK parameters (CL, V, t1/2) in the evidence, only qualitative statements about concentration ranges. |
| popPK | Sekigawa_1990 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on HIV syncytium formation and does not report any pharmacokinetic parameters for recombinant soluble CD4. |
| popPK | Sinclair_1997 | irrelevant | 0 | 0 | The paper is a review that qualitatively discusses the pharmacokinetics of rsCD4 but does not report any quantitative disposition parameters (CL, V, t1/2 values) in the provided text. |
| popPK | Snyder_1995 | irrelevant | 0 | 0 | The paper describes the generation of transgenic rabbits expressing human CD4 for HIV research and does not report any pharmacokinetic parameters for recombinant soluble human CD4. |
| popPK | Suzuki_2014 | irrelevant | 0 | 0 | The study investigates the turnover of viral receptors and gp120 immune complexes on CD4+ T cells, not the pharmacokinetics of recombinant soluble human CD4 as a drug. |
| popPK | Till_1990 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of the cytotoxicity of immunoconjugates, not a pharmacokinetic study, and reports no disposition parameters. |
| popPK | Ushijima_1994 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of antiviral efficacy and does not report any pharmacokinetic parameters for recombinant soluble human CD4. |
| popPK | Valere_1995 | irrelevant | 2 | 0 | The study describes a transgenic mouse model for continuous protein secretion and reports qualitative detection of sCD4 in sera, but it does not provide quantitative pharmacokinetic parameters (CL, V, ka, etc.) for the drug. |
| popPK | Watanabe_1992 | irrelevant | 0 | 0 | The study focuses on the immunological response (antibody elicitation) to recombinant soluble CD4 in chimpanzees, not on the pharmacokinetic disposition parameters of the drug. |
| popPK | Wu_2004 | irrelevant | 0 | 0 | The paper describes the mechanism of HIV-1 inhibition by salivary agglutinin (gp340) and its interaction with gp120, containing no pharmacokinetic data for recombinant soluble human CD4. |
| popPK | Yamaguchi_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of S-531011 (an anti-CCR8 monoclonal antibody), not recombinant soluble human CD4. |
| popPK | de_1995 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of a CD3 x CD19 bispecific antibody, not recombinant soluble human CD4, which is only mentioned as a biomarker that did not change. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Brecombinant_soluble_human_cd4%5D&amp;body=Drug%3A%20recombinant_soluble_human_cd4%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_recombinant_soluble_human_cd4%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
