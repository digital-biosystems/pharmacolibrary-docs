<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Muplestim&quot;}]"></div>

# Muplestim

- **generic name:** Muplestim
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12431](https://go.drugbank.com/drugs/DB12431) · **PubChem:** none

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
| 2026-12-15 12:49 | 14:08 | 0/0/0 | 0/0/0 | 0/0/0 | 566,586/12,362 | einfracz / qwen3.8-27b | 11 | 6/5 | 11/0 | 0 |

## Coverage

- **PubMed hits:** 157 matched, 79 returned
- **screened:** 11  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_6 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Bacon_1990.pdf` | Bacon K et al., Induction of in vitro human lymphocyte…, Cytokine (1990) | pd | 4 | [10.1016/1043-4666(90)90003-c](https://doi.org/10.1016/1043-4666(90)90003-c) | [1716485](https://www.ncbi.nlm.nih.gov/pubmed/1716485) | metadata signals extractable PD data (IC50) |
| `Musiychuk_2013.pdf` | Musiychuk K et al., Plant-produced human recombinant erythr…, Stem cells and development (2013) | pd | 4 | [10.1089/scd.2012.0489](https://doi.org/10.1089/scd.2012.0489) | [23517237](https://www.ncbi.nlm.nih.gov/pubmed/23517237) | metadata signals extractable PD data (EC50) |
| `Nathan_1989.pdf` | Nathan CF, Respiratory burst in adherent human neu…, Blood (1989) | pd | 4 |  | [2462939](https://www.ncbi.nlm.nih.gov/pubmed/2462939) | metadata signals extractable PD data (EC50) |
| `Paquette_1988.pdf` | Paquette RL et al., Recombinant gibbon interleukin-3 acts s…, Blood (1988) | pd | 4 |  | [2453230](https://www.ncbi.nlm.nih.gov/pubmed/2453230) | metadata signals extractable PD data (sigmoid) |
| `Shinar_1990.pdf` | Shinar DM et al., The effect of hemopoietic growth factor…, Endocrinology (1990) | pd | 4 | [10.1210/endo-126-3-1728](https://doi.org/10.1210/endo-126-3-1728) | [2407522](https://www.ncbi.nlm.nih.gov/pubmed/2407522) | metadata signals extractable PD data (EC50) |
| `Zardini_1997.pdf` | Zardini DM et al., Human umbilical cord blood-derived eosi…, Journal of immunological me… (1997) | pd | 4 | [10.1016/s0022-1759(97)00055-0](https://doi.org/10.1016/s0022-1759(97)00055-0) | [9236909](https://www.ncbi.nlm.nih.gov/pubmed/9236909) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-15 12:48 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bacon_1990 | irrelevant | 0 | 0 | The paper investigates in vitro lymphocyte migration induced by cytokines (IL-3, IL-4, IL-6) and does not involve the drug muplestim or any pharmacokinetic parameters. |
| popPK | Berdel_1989 | irrelevant | 0 | 0 | The paper is an in-vitro study on the effect of growth factors on tumor cell clonal growth and does not report pharmacokinetic parameters for muplestim. |
| popPK | Biagi_2001 | irrelevant | 0 | 0 | The paper describes lentiviral transduction of leukemia cells and contains no pharmacokinetic data for muplestim. |
| popPK | Boulad_2022 | irrelevant | 0 | 0 | The paper describes a gene therapy trial for beta-thalassemia and does not contain any pharmacokinetic data for muplestim. |
| popPK | Braess_2001 | irrelevant | 0 | 0 | The study focuses on cytosine arabinoside (AraC) pharmacodynamics in AML and does not involve muplestim. |
| popPK | Budel_1993 | irrelevant | 0 | 0 | The paper investigates the in vitro effects of mast cell growth factor on leukemia cells and does not report pharmacokinetic parameters for muplestim. |
| popPK | Cattaneo_1996 | irrelevant | 0 | 0 | The paper describes cell signaling mechanisms in CNS progenitor cells and does not involve the drug muplestim or any pharmacokinetic parameters. |
| popPK | Chen_1988 | irrelevant | 0 | 0 | The paper investigates the immunological effects of Interleukin-3 on mouse macrophages and does not involve the drug muplestim or any pharmacokinetic analysis. |
| popPK | Chorążewska_2026 | irrelevant | 0 | 0 | The paper describes a protein-drug conjugate (TriFHS-MMAE) for pancreatic cancer and does not mention or study the drug muplestim. |
| popPK | Crapper_1984 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of a T-cell lymphokine (PSF) in mice, not the drug muplestim. |
| popPK | Dai_1995 | irrelevant | 0 | 0 | The paper studies the effects of interferon gamma and stem cell factor on human erythroid progenitors in vitro and does not involve muplestim or any pharmacokinetic parameters. |
| popPK | Dainiak_1988 | irrelevant | 0 | 0 | The paper investigates the effect of acetylated LDL on hematopoietic growth factor release from endothelial cells and contains no pharmacokinetic data for muplestim. |
| popPK | Emanuel_1991 | irrelevant | 0 | 0 | The paper is an in-vitro study on hematopoietic progenitors and growth factor hypersensitivity, containing no pharmacokinetic data for muplestim. |
| popPK | Fischer_2001 | irrelevant | 0 | 0 | The paper is an in-vitro study on melatonin's effect on reactive oxygen species and does not involve muplestim or any pharmacokinetic parameters. |
| popPK | Fritzer_1993 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of tiazofurin and GM-CSF in HL-60 cells and does not involve muplestim or report any pharmacokinetic parameters. |
| popPK | Geissler_1990 | irrelevant | 0 | 0 | The paper describes in vitro biochemical activity of thiazolidine-diones as tyrosine kinase inhibitors and does not involve muplestim or any pharmacokinetic parameters. |
| popPK | Guida_2007 | irrelevant | 0 | 0 | The paper studies sorafenib's activity against KIT/PDGFR mutants in vitro and is unrelated to muplestim pharmacokinetics. |
| popPK | Gunn_1997 | irrelevant | 0 | 0 | The paper discusses the immunogenicity of recombinant human interleukin-3 (rhIL-3), not the drug muplestim. |
| popPK | Haak-Frendscho_1988 | irrelevant | 0 | 0 | The paper studies the histamine-releasing activity of cytokines (IL-3, GM-CSF) on basophils and does not involve the drug muplestim or any pharmacokinetic parameters. |
| PGx | Hahn_1991 | not_relevant | 0 | 0 | The paper studies the effect of ras oncogenes on cytokine induction by a calcium ionophore (A23187), not the pharmacokinetics or pharmacodynamics of muplestim. |
| popPK | Hao_2022 | irrelevant | 0 | 0 | The paper describes a deep learning framework for toxicity prediction (DTox) and does not contain any pharmacokinetic data or parameters for muplestim. |
| popPK | Hartnell_1992 | irrelevant | 0 | 0 | The paper is an in-vitro immunology study on eosinophils and cytokines, unrelated to the pharmacokinetics of muplestim. |
| popPK | Hatfield_1992 | irrelevant | 0 | 0 | The paper studies the immunological effects of rapamycin and FK506 on mast cells and does not involve the drug muplestim or any pharmacokinetic parameters. |
| popPK | Hauswirth_2007 | irrelevant | 0 | 0 | The paper investigates the immunological effects of Interleukin-3 on basophils and does not contain any pharmacokinetic data for muplestim. |
| popPK | Hesse_2021 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics and pharmacodynamics of irinotecan, not muplestim. |
| popPK | Hodgkin_1987 | irrelevant | 0 | 0 | The paper studies the mechanism of action of cyclosporine on T cells and does not involve muplestim or any pharmacokinetic parameters. |
| popPK | Hovgaard_1995 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of recombinant human interleukin-3 (rhIL-3), not muplestim. |
| popPK | Hu_2011 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of sorafenib in mice, not muplestim. |
| popPK | Jiang_2004 | irrelevant | 0 | 0 | The paper describes a molecular biology study on FLT3 mutations in leukemia and does not involve the drug muplestim or any pharmacokinetic analysis. |
| popPK | Kaplan_1991 | irrelevant | 0 | 0 | The paper describes the isolation and characterization of histamine-releasing factors and has no relation to the pharmacokinetics of muplestim. |
| popPK | Kumari_2025 | irrelevant | 0 | 0 | The paper is a review of the plant Dioscorea oppositifolia and its phytochemicals, containing no pharmacokinetic data for the drug muplestim. |
| popPK | Kurimoto_1991 | irrelevant | 0 | 0 | The paper studies the immunological effects of interleukin 3 on basophils and does not involve the drug muplestim or any pharmacokinetic parameters. |
| popPK | Lakhtina_1999 | irrelevant | 0 | 0 | The paper describes an ELISA method for GM-CSF and does not involve muplestim or any pharmacokinetic parameters. |
| popPK | Lauta_2000 | irrelevant | 0 | 0 | The paper is a general review of synthetic peptides and does not mention muplestim or provide any pharmacokinetic parameters. |
| popPK | Lee_2004 | irrelevant | 0 | 0 | The paper studies cytokine-dendrimer conjugates (hIL-3) and explicitly states that pharmacokinetic data was not obtained or is not applicable to the subject drug muplestim. |
| PGx | Lee_2004 | not_relevant | 0 | 0 | The paper discusses dendrimer-cytokine conjugates and does not report pharmacogenomic effects on the PK or PD of muplestim. |
| popPK | Li_2019 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics of Siwu Decoction in mice and does not involve muplestim or any pharmacokinetic parameters. |
| popPK | Liger_1997 | irrelevant | 0 | 0 | The paper describes the construction and cytotoxic activity of diphtheria toxin-IL-3 fusion proteins, not the pharmacokinetics of muplestim. |
| popPK | Ma_2013 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics and efficacy of LY2784544 (a JAK2 inhibitor), not muplestim. |
| popPK | Maeda_2005 | irrelevant | 0 | 0 | The paper is a mechanistic study on TEL-FGFR3 fusion in leukemia and does not report pharmacokinetic parameters for muplestim. |
| popPK | Malli_2016 | irrelevant | 0 | 0 | The paper describes the functional characterization of a TPR-FGFR1 fusion protein in a myeloproliferative syndrome and does not contain any pharmacokinetic data for muplestim. |
| popPK | McBride_1994 | irrelevant | 0 | 0 | The paper is a study on cancer gene therapy using interleukin-3 in mice and does not involve the drug muplestim or any pharmacokinetic analysis. |
| popPK | McWherter_1999 | irrelevant | 0 | 0 | The paper describes the engineering and in vitro biological activity of myelopoietin (MPO) variants, not the pharmacokinetics of muplestim. |
| popPK | Miller_1999 | irrelevant | 0 | 0 | The study focuses on the hematological activity and immunogenicity of PIXY321, not the pharmacokinetics of muplestim. |
| popPK | Mirza_1997 | irrelevant | 0 | 0 | The paper describes in vitro mitogenic responses of cell lines to tryptases and PAR-2, containing no pharmacokinetic data for muplestim. |
| popPK | Moldenhauer_2015 | irrelevant | 0 | 0 | The paper describes the expansion of endothelial progenitor cells using Interleukin-3 and does not involve the drug muplestim or any pharmacokinetic analysis. |
| popPK | Murakami_1995 | irrelevant | 0 | 0 | The paper is an in-vitro immunology study on mouse mast cells and eicosanoid synthesis, containing no pharmacokinetic data for muplestim. |
| popPK | Musiychuk_2013 | irrelevant | 0 | 0 | The paper describes the production and in vitro biological activity of erythropoietin and other growth factors, not the pharmacokinetics of muplestim. |
| popPK | Nagata_2017 | irrelevant | 0 | 0 | The paper describes the development and characterization of a monoclonal antibody against the DP2 receptor in mice, containing no pharmacokinetic data for muplestim. |
| popPK | Nathan_1989 | irrelevant | 0 | 0 | The paper studies the respiratory burst of human neutrophils in response to colony-stimulating factors and does not involve the drug muplestim or any pharmacokinetic parameters. |
| popPK | Nishimaki_1999 | irrelevant | 0 | 0 | The paper investigates the mechanism of vitamin K2-induced apoptosis in a cell line and does not report pharmacokinetic parameters for muplestim. |
| popPK | Novitzky_1999 | irrelevant | 0 | 0 | The paper describes in vitro cell culture experiments regarding growth factor sensitivity in aplastic anemia and does not report pharmacokinetic parameters for muplestim. |
| popPK | OConnor_2020 | irrelevant | 0 | 0 | The paper is a study on the immunological and febrile responses to the 4CMenB vaccine in infants and mice, and does not contain any pharmacokinetic data for muplestim. |
| popPK | Oh_2026 | irrelevant | 0 | 0 | The paper is an in-vitro study on ALK kinase variants and TKI resistance, unrelated to the pharmacokinetics of muplestim. |
| popPK | Paquette_1988 | irrelevant | 0 | 0 | no_text gate: only 102 chars of text extracted (&lt; 400) |
| popPK | Péléraux_1990 | irrelevant | 0 | 0 | The paper studies the binding and degradation of interleukin 3 and GM-CSF in mouse cells, which is unrelated to the pharmacokinetics of muplestim. |
| popPK | Ren_2026 | irrelevant | 0 | 0 | The paper describes a protocol for differentiating stem cells into macrophages and contains no pharmacokinetic data for muplestim. |
| popPK | Rossio_1986 | irrelevant | 0 | 0 | The paper studies calcium mobilization by interleukins in cell lines and does not involve muplestim or pharmacokinetics. |
| popPK | Sahovic_1988 | irrelevant | 0 | 0 | The paper studies the effects of 4-hydroperoxycyclophosphamide on murine hemopoietic progenitors in vitro and does not involve muplestim or any pharmacokinetic parameters. |
| popPK | Schuh_1999 | irrelevant | 0 | 0 | The paper discusses GM-CSF and PIXY321, not muplestim, and contains no pharmacokinetic data. |
| popPK | Shelton_2003 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on kinase inhibitors in hematopoietic cells and does not involve the drug muplestim or any pharmacokinetic parameters. |
| popPK | Shinar_1990 | irrelevant | 0 | 0 | The paper is a mechanistic study on osteoclast generation in mouse bone marrow cultures and does not involve the drug muplestim or any pharmacokinetic analysis. |
| popPK | Smith_2024 | irrelevant | 0 | 0 | The paper is a review of preclinical efficacy testing in pediatric cancer models and does not report pharmacokinetic parameters for muplestim. |
| popPK | Sobrino_2023 | irrelevant | 0 | 0 | The paper describes a gene therapy clinical trial for chronic granulomatous disease and does not report pharmacokinetic parameters for muplestim. |
| popPK | Su_2010 | irrelevant | 0 | 0 | The paper describes the characterization of a diphtheria toxin-interleukin-3 fusion protein (DTIL3K116W) for leukemia treatment, not the pharmacokinetics of muplestim. |
| popPK | Tsai_2006 | irrelevant | 0 | 0 | The paper is a preclinical immunology study on murine prostate cancer and does not involve the drug muplestim or any pharmacokinetic analysis. |
| popPK | Urieto_2004 | irrelevant | 0 | 0 | The paper describes the production and characterization of a recombinant diphtheria fusion toxin (DT388IL3), not the pharmacokinetics of muplestim. |
| popPK | Vannucchi_1988 | irrelevant | 0 | 0 | The paper describes an in vitro method for measuring megakaryocyte proliferation using serotonin incorporation and does not report pharmacokinetic parameters for muplestim. |
| popPK | Vogt_2000 | irrelevant | 0 | 0 | The paper studies the antitumor activity of SC-alphaalphadelta9, not the pharmacokinetics of muplestim. |
| popPK | Wisniewski_2002 | irrelevant | 0 | 0 | The paper studies tyrosine kinase inhibitors (PD173955, imatinib) in cell lines and does not involve the drug muplestim or its pharmacokinetics. |
| PGx | Yang_2025 | not_relevant | 0 | 0 | The paper investigates the association between APOE genotypes and inflammatory markers/cognition in MCI, and does not involve the drug muplestim or its pharmacokinetics/pharmacodynamics. |
| popPK | Yuan_2012 | irrelevant | 0 | 0 | The paper investigates the immunotoxic effects of microcystins in rabbits and does not involve the drug muplestim or its pharmacokinetics. |
| popPK | Zardini_1997 | irrelevant | 0 | 0 | The paper describes in vitro eosinophil function and is unrelated to the pharmacokinetics of muplestim. |
| PGx | de_2023 | not_relevant | 0 | 0 | The paper is a review on the genetic and epigenetic regulation of the innate immune response to gout and does not report pharmacogenomic effects on the PK or PD of muplestim. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmuplestim%5D&amp;body=Drug%3A%20muplestim%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_muplestim%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
