<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L-Homoserine&quot;}]"></div>

# L-Homoserine

- **generic name:** L-Homoserine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB04193](https://go.drugbank.com/drugs/DB04193) · **PubChem:** [CID 12647](https://pubchem.ncbi.nlm.nih.gov/compound/12647)
- **molar mass:** 119.1192 g/mol (C4H9NO3) — DrugBank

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
| 2026-12-15 17:12 | 10:26 | 0/0/0 | 0/0/0 | 0/0/0 | 452,336/11,485 | einfracz / qwen3.8-27b | 11 | 9/2 | 11/0 | 0 |

## Coverage

- **PubMed hits:** 85 matched, 72 returned
- **screened:** 11  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Liu_2027.pdf` | Liu Z et al., A bacillomycin D lipopeptide controls A…, Microbiological research (2027) | pd | 4 | [10.1016/j.micres.2026.128779](https://doi.org/10.1016/j.micres.2026.128779) | [42981906](https://www.ncbi.nlm.nih.gov/pubmed/42981906) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-15 17:11 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Alkim_2022 | not_relevant | 0 | 0 | The paper studies the metabolic toxicity and growth effects of L-homoserine in E. coli, not the pharmacokinetics or pharmacodynamics of L-homoserine as a drug in humans. |
| popPK | Anyanwu_2019 | irrelevant | 0 | 0 | The study investigates the antidiabetic effects of a plant extract in rats and does not report pharmacokinetic parameters for l_homoserine. |
| popPK | Aridgides_2026 | irrelevant | 0 | 0 | The paper is a microbiology/immunology study on Pseudomonas aeruginosa and cystic fibrosis macrophages, with no pharmacokinetic data for L-homoserine. |
| popPK | Bainton_1992 | irrelevant | 0 | 0 | The paper describes the role of N-(3-oxohexanoyl)-L-homoserine lactone as a bacterial quorum-sensing molecule regulating antibiotic production, not the pharmacokinetics of the drug L-homoserine. |
| popPK | Bedi_2016 | irrelevant | 0 | 0 | The paper studies Pseudomonas aeruginosa infection and PPAR-gamma signaling, not the pharmacokinetics of L-homoserine. |
| popPK | Berney_2015 | irrelevant | 0 | 0 | The paper is a mechanistic study on Mycobacterium tuberculosis genetics and metabolism, not a pharmacokinetic study of L-homoserine. |
| popPK | Bhardwaj_2025 | irrelevant | 0 | 0 | The paper is a computational study on thiazole derivatives as LasR inhibitors for Pseudomonas aeruginosa and does not report pharmacokinetic parameters for l_homoserine. |
| popPK | Brennan_2014 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of gefitinib and irinotecan, not l_homoserine. |
| popPK | Bulitta_2009 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of ceftazidime against Pseudomonas aeruginosa and does not involve l_homoserine. |
| popPK | Calumby_2025 | irrelevant | 0 | 0 | The paper describes the antimicrobial and cytotoxic properties of fungal metabolites from Trichoderma afroharzianum and does not involve the drug l_homoserine or any pharmacokinetic modeling. |
| popPK | Cao_2026 | irrelevant | 0 | 0 | The study investigates TAS2R38 gene expression in chronic rhinosinusitis and does not report pharmacokinetic parameters for l-homoserine. |
| popPK | Carey_2023 | irrelevant | 0 | 0 | The paper is an in-vitro immunology study on CFTR and T2R signaling, not a pharmacokinetic study of L-homoserine. |
| popPK | Chen_2010 | irrelevant | 0 | 0 | The paper describes an immunoassay for detecting quorum sensing molecules (homoserine lactones) in bacteria, not the pharmacokinetics of the drug L-homoserine. |
| popPK | Chen_2010_2 | irrelevant | 0 | 0 | The paper describes the development of antibodies for detecting bacterial quorum sensing molecules (homoserine lactones), not the pharmacokinetics of the drug L-homoserine. |
| popPK | Chhabra_2003 | irrelevant | 0 | 0 | The paper studies synthetic analogues of a bacterial quorum sensing molecule (N-(3-oxododecanoyl)-L-homoserine lactone) for immune modulation, not the pharmacokinetics of the drug L-homoserine. |
| popPK | Chun_2004 | irrelevant | 0 | 0 | The paper studies the inactivation of a bacterial quorum-sensing molecule (3OC12-HSL) by human airway epithelia, not the pharmacokinetics of the drug L-homoserine. |
| popPK | Conway_2004 | irrelevant | 0 | 0 | The paper studies bacterial clearance in mice and mentions homoserine lactone (a signaling molecule), not the pharmacokinetics of the drug L-homoserine. |
| popPK | Crabbé_2008 | irrelevant | 0 | 0 | The paper studies Pseudomonas aeruginosa biofilms and mentions l-homoserine lactone (a bacterial signaling molecule) only in the context of quorum sensing, not as a pharmacokinetic subject. |
| popPK | Devarajan_2013 | irrelevant | 0 | 0 | The paper studies the role of PON2 in hydrolyzing a bacterial quorum-sensing molecule (N-(3-oxododecanoyl)-l-homoserine lactone) in an infection model, not the pharmacokinetics of the drug L-homoserine. |
| popPK | Devillier_2015 | irrelevant | 0 | 0 | The paper is a review of bitter taste receptor pharmacology in airways and does not report pharmacokinetic parameters for L-homoserine. |
| popPK | Di_2021 | irrelevant | 0 | 0 | The study investigates the pharmacological effects of the bacterial quorum sensing molecule PQS, not the pharmacokinetics of l-homoserine. |
| popPK | Du_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of remdesivir in rats, and l-homoserine is only mentioned as a potential metabolomic biomarker, not as the subject drug for PK parameter estimation. |
| popPK | Felmlee_2010 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of gamma-hydroxybutyric acid (GHB) in rats, not l_homoserine. |
| popPK | Fischer_2025 | irrelevant | 0 | 0 | The paper studies RM2-based GRPR ligands where homoserine is used as a structural modification (amino acid substitution), not as the subject drug for pharmacokinetic parameter extraction. |
| popPK | Freund_2018 | irrelevant | 0 | 0 | The paper studies the activation of bitter taste receptors by bacterial quinolones and acyl-homoserine lactones, not the pharmacokinetics of L-homoserine. |
| popPK | Frie_2020 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of nicotine and cotinine in rats, not l_homoserine. |
| popPK | Gangneux_2019 | irrelevant | 0 | 0 | no_text gate: only 297 chars of text extracted (&lt; 400) |
| popPK | Günther_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of radiolabeled bombesin derivatives (peptides) in mice, where homoserine is merely a structural substitution, not the subject drug. |
| popPK | Hasenoehrl_2019 | irrelevant | 0 | 0 | The paper is a mechanistic study on Mycobacterium tuberculosis metabolism and does not report pharmacokinetic parameters for L-homoserine. |
| popPK | Holden_1999 | irrelevant | 0 | 0 | The paper discusses bacterial quorum sensing and cyclic dipeptides, not the pharmacokinetics of the drug L-homoserine. |
| popPK | Jach_2026 | irrelevant | 0 | 0 | The paper is a review on probiotics and phytochemicals for antimicrobial resistance and does not contain pharmacokinetic data for l-homoserine. |
| popPK | Jaiyesimi_2021 | irrelevant | 0 | 0 | The paper is a microbiological metabolomics study of Burkholderia cenocepacia and does not report pharmacokinetic parameters for l_homoserine. |
| popPK | Kelley_1977 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of DL-alanosine, and L-homoserine is only mentioned as an inhibitor of transport in an in-vitro cell line, not as the subject drug. |
| popPK | Kong_2008 | irrelevant | 0 | 0 | The paper is an in-vitro enzyme inhibition and crystallographic study of juglone against H. pylori enzymes, not a pharmacokinetic study of L-homoserine. |
| popPK | Kong_2008_2 | irrelevant | 0 | 0 | The paper is an in-vitro enzymatic study of a bacterial enzyme (CGS) and its inhibitors, not a pharmacokinetic study of l-homoserine disposition. |
| popPK | Krasteva_2012 | irrelevant | 0 | 0 | The paper studies the respiratory response to a quorum sensing molecule (3-OxoC12-HSL) in mice and does not report pharmacokinetic parameters for L-homoserine. |
| popPK | Kuang_2011 | irrelevant | 0 | 0 | The paper is a microbiology study on Pseudomonas aeruginosa virulence and quorum sensing, not a pharmacokinetic study of L-homoserine. |
| PGx | Lee_2009 | not_relevant | 0 | 0 | The paper discusses bacterial quorum sensing and biofilm formation, not human pharmacogenomics or the pharmacokinetics/pharmacodynamics of L-homoserine as a drug. |
| popPK | Lee_2012 | irrelevant | 0 | 0 | The paper investigates the role of the T2R38 taste receptor in respiratory defense and mentions homoserine lactone (a bacterial signaling molecule) but does not report pharmacokinetic parameters for the drug L-homoserine. |
| popPK | Lee_2013 | irrelevant | 0 | 0 | The paper is a review of bitter taste receptors in respiratory infections and does not report pharmacokinetic parameters for L-homoserine. |
| popPK | Lee_2014 | irrelevant | 0 | 0 | The paper studies innate immune responses to bacterial quorum-sensing molecules (acyl homoserine lactone) in mice, not the pharmacokinetics of the drug L-homoserine. |
| popPK | Lee_2026 | irrelevant | 0 | 0 | The paper describes in vitro biochemical assays of an enzyme variant in a microbe and does not report pharmacokinetic parameters for L-homoserine. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper focuses on antimicrobial strategies and quorum sensing inhibitors for Pseudomonas aeruginosa, not the pharmacokinetics of l-homoserine. |
| popPK | Liu_2027 | irrelevant | 0 | 0 | no_text gate: only 127 chars of text extracted (&lt; 400) |
| popPK | Luo_2026 | irrelevant | 0 | 0 | The paper is a microbiology study on Klebsiella pneumoniae virulence and biofilm formation, not a pharmacokinetic study of L-homoserine. |
| popPK | Manson_2020 | irrelevant | 0 | 0 | The paper focuses on the design and biochemical characterization of LasR antagonists for quorum sensing in Pseudomonas aeruginosa, not the pharmacokinetics of l-homoserine. |
| popPK | Mariano_2026 | irrelevant | 0 | 0 | The study focuses on bacterial quorum-sensing molecules (e.g., C6-homoserine lactone) in septic shock, not the pharmacokinetics of the drug L-homoserine. |
| popPK | Mok_2020 | irrelevant | 0 | 0 | The paper studies vanillin as a quorum sensing inhibitor in Pseudomonas aeruginosa and does not report pharmacokinetic parameters for l_homoserine. |
| popPK | Okella_2022 | irrelevant | 0 | 0 | The paper studies antimicrobial peptides (ACAPs) from African catfish, not the drug l_homoserine. |
| popPK | P_2026 | irrelevant | 0 | 0 | The paper is a review of medical implants and biofilm infections, containing no pharmacokinetic data for l_homoserine. |
| popPK | Papaneophytou_2026 | irrelevant | 0 | 0 | The paper is a review on phytochemical quorum-sensing inhibitors in bacteria and does not report pharmacokinetic parameters for L-homoserine. |
| PGx | Pope_2026 | not_relevant | 0 | 0 | The paper studies bacterial quorum sensing and gene expression in Pseudomonas aeruginosa, not human pharmacogenomics or the pharmacokinetics/pharmacodynamics of L-homoserine as a drug. |
| popPK | Pu_2021 | irrelevant | 0 | 0 | The paper studies the role of the bitter receptor TAS2R138 in neutrophils during infection, where L-homoserine lactone is a bacterial virulence signal, not a pharmacokinetic study of the drug L-homoserine. |
| popPK | Qu_2024 | irrelevant | 0 | 0 | The paper is a microbiology study on bacterial quorum sensing using SERS, and l_homoserine is only mentioned as part of the name of a signaling molecule (C6-HSL), not as a drug subject to pharmacokinetic analysis. |
| popPK | Rasmussen_2006 | irrelevant | 0 | 0 | The paper discusses quorum-sensing inhibitors and N-acyl homoserine lactones (bacterial signaling molecules), not the pharmacokinetics of the drug L-homoserine. |
| popPK | Rekowski_2025 | irrelevant | 0 | 0 | The paper is a methodological guide (CONSORT-DEFINE) for reporting early-phase clinical trials and does not contain pharmacokinetic data for l_homoserine. |
| popPK | Saddam_2026 | irrelevant | 0 | 0 | The paper is a review of herbal nanomaterials for urinary tract infections and does not contain pharmacokinetic data for l_homoserine. |
| popPK | Shaikh_2026 | irrelevant | 0 | 0 | The paper is a computational study on marine-derived compounds targeting bacterial AHL synthase, not a pharmacokinetic study of L-homoserine. |
| popPK | Song_2010 | irrelevant | 0 | 0 | The paper studies the effect of Panax ginseng on Pseudomonas aeruginosa quorum sensing and does not report pharmacokinetic parameters for L-homoserine. |
| popPK | Soulère_2026 | irrelevant | 0 | 0 | The paper describes the synthesis and biological evaluation of L-homoserine lactone derivatives as quorum sensing inhibitors, not the pharmacokinetics of the drug L-homoserine. |
| popPK | Stacy_2012 | irrelevant | 0 | 0 | The paper studies quorum sensing in bacteria using N-acyl homoserine lactones, not the pharmacokinetics of the drug L-homoserine. |
| popPK | Tagen_2010 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of irinotecan and SN-38 in mice, not l_homoserine. |
| popPK | Vogel_2022 | irrelevant | 0 | 0 | The paper studies the effect of the enzyme PvdQ on Acinetobacter baumannii biofilms and does not report pharmacokinetic parameters for l-homoserine. |
| popPK | Wang_2024 | irrelevant | 0 | 0 | The study focuses on the efficacy of a quorum-quenching enzyme against periodontitis in rats and does not report pharmacokinetic parameters for l-homoserine. |
| popPK | Wu_2004 | irrelevant | 0 | 0 | The paper studies furanones in a mouse lung infection model and does not report pharmacokinetic parameters for l_homoserine. |
| popPK | Zhao_2026 | irrelevant | 0 | 0 | The paper is a review on quorum sensing in Pseudomonas aeruginosa and does not report pharmacokinetic parameters for L-homoserine. |
| popPK | van_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of quinpirole and the pharmacodynamic response of various biomarkers (including L-homoserine) to quinpirole, rather than the disposition parameters of L-homoserine itself. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bl_homoserine%5D&amp;body=Drug%3A%20l_homoserine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_l_homoserine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
