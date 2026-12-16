<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Lactobacillus casei&quot;}]"></div>

# Lactobacillus casei

- **generic name:** Lactobacillus casei
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16541](https://go.drugbank.com/drugs/DB16541) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Lactobacillus_casei">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Maleki_2026_MTT](drugs/drug_lactobacillus_casei/pd_Maleki_2026_MTT.md) | cell viability ← L. casei supernatant · direct Emax (saturable) effect | — | Maleki R et al., Alginate-whey protein/chitosan microenc…, BMC cancer (2026) | [10.1186/s12885-026-16834-1](https://doi.org/10.1186/s12885-026-16834-1) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 12:22 | 19:58 | 0/0/0 | 0/1/0 | 0/0/0 | 700,838/21,157 | einfracz / qwen3.8-27b | 17 | 0/17 | 17/0 | 0 |

## Coverage

- **PubMed hits:** 137 matched, 112 returned
- **screened:** 15  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_10 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Sommer_1985.pdf` | Sommer P et al., Lactate dehydrogenase from Streptococcu…, Infection and immunity (1985) | pd | 5 | [10.1128/iai.47.2.489-495.1985](https://doi.org/10.1128/iai.47.2.489-495.1985) | [3917978](https://www.ncbi.nlm.nih.gov/pubmed/3917978) | metadata signals extractable PD data (sigmoid) |
| `Dermengiu_2022.pdf` | Dermengiu NE et al., A dark purple multifunctional ingredien…, Journal of food science (2022) | pd | 4 | [10.1111/1750-3841.16315](https://doi.org/10.1111/1750-3841.16315) | [36124384](https://www.ncbi.nlm.nih.gov/pubmed/36124384) | metadata signals extractable PD data (IC50) |
| `Dragacevic_2020.pdf` | Dragacevic L et al., ELLSA based profiling of surface glycos…, Glycoconjugate journal (2020) | pd | 4 | [10.1007/s10719-019-09898-8](https://doi.org/10.1007/s10719-019-09898-8) | [31823247](https://www.ncbi.nlm.nih.gov/pubmed/31823247) | metadata signals extractable PD data (IC50) |
| `Gaikwad_2014.pdf` | Gaikwad S et al., Growth promoting effects of some lichen…, Journal of food science and… (2014) | pd | 4 | [10.1007/s13197-012-0785-x](https://doi.org/10.1007/s13197-012-0785-x) | [25328204](https://www.ncbi.nlm.nih.gov/pubmed/25328204) | metadata signals extractable PD data (IC50) |
| `Mouafo_2021.pdf` | Mouafo HT et al., Biological properties and structural ch…, Biotechnology and applied b… (2021) | pd | 4 | [10.1002/bab.1966](https://doi.org/10.1002/bab.1966) | [32497351](https://www.ncbi.nlm.nih.gov/pubmed/32497351) | metadata signals extractable PD data (IC50) |
| `Obaroakpo_2019.pdf` | Obaroakpo JU et al., α-Glucosidase and ACE dual inhibitory p…, Food chemistry (2019) | pd | 4 | [10.1016/j.foodchem.2019.124985](https://doi.org/10.1016/j.foodchem.2019.124985) | [31279127](https://www.ncbi.nlm.nih.gov/pubmed/31279127) | metadata signals extractable PD data (IC50) |
| `Rhoades_2005.pdf` | Rhoades JR et al., Caseinoglycomacropeptide inhibits adhes…, Journal of dairy science (2005) | pd | 4 | [10.3168/jds.S0022-0302(05)73029-0](https://doi.org/10.3168/jds.S0022-0302(05)73029-0) | [16162518](https://www.ncbi.nlm.nih.gov/pubmed/16162518) | metadata signals extractable PD data (IC50) |
| `Sah_2016.pdf` | Sah BN et al., Effect of pineapple waste powder on pro…, Journal of food science and… (2016) | pd | 4 | [10.1007/s13197-015-2100-0](https://doi.org/10.1007/s13197-015-2100-0) | [27570295](https://www.ncbi.nlm.nih.gov/pubmed/27570295) | metadata signals extractable PD data (IC50) |
| `Sahingil_2024.pdf` | Sahingil D et al., Determination of the effects of proteol…, Journal of food science and… (2024) | pd | 4 | [10.1007/s13197-023-05846-5](https://doi.org/10.1007/s13197-023-05846-5) | [38196707](https://www.ncbi.nlm.nih.gov/pubmed/38196707) | metadata signals extractable PD data (IC50) |
| `Wu_2013.pdf` | Wu Z et al., Angiotensin I-converting enzyme inhibit…, Journal of the science of f… (2013) | pd | 4 | [10.1002/jsfa.5894](https://doi.org/10.1002/jsfa.5894) | [23015408](https://www.ncbi.nlm.nih.gov/pubmed/23015408) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-12 12:21 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | ANTON_1959 | not_relevant | 0 | 0 | The paper describes a bacterial genetic variant (Lactobacillus casei) regarding thymine biosynthesis, not a human pharmacogenomic effect on the PK/PD of a drug. |
| popPK | Alvarez_2001 | irrelevant | 0 | 0 | The study investigates the immunological effect of Lactobacillus casei on infection prevention in mice and does not report any pharmacokinetic parameters for the organism. |
| popPK | Anderson_1989 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of pyridoxine (Vitamin B6), not lactobacillus casei, which is used here only as a microbiological assay method for measuring vitamin levels. |
| popPK | Apan_2026 | irrelevant | 0 | 0 | The paper is a scoping review on dietary supplements in pregnancy and does not report pharmacokinetic parameters for Lactobacillus casei. |
| popPK | Atici_2025 | irrelevant | 0 | 0 | The study is a mechanistic investigation of SIRT1 in a mouse model of Kawasaki disease using Lactobacillus casei as an immunogen, not a pharmacokinetic study of the bacterium itself. |
| popPK | Atici_2026 | irrelevant | 0 | 0 | The study focuses on the immunopathology and complement signaling mechanisms of the Lactobacillus casei cell wall extract (LCWE) as a disease model, not on the quantitative pharmacokinetic disposition (CL, V, ka) of the drug itself. |
| popPK | Atici_2026_2 | irrelevant | 0 | 0 | The study investigates the pathogenesis and treatment of vasculitis using a *Lactobacillus casei* cell wall extract (LCWE) as an immune stimulus, not the pharmacokinetics of the drug *Lactobacillus casei*. |
| popPK | Balusamy_2026 | irrelevant | 0 | 0 | The study is an in vitro microbiology analysis of anthraquinones' effects on bacteria, with no pharmacokinetic data for Lactobacillus casei. |
| popPK | Bardají_2016 | irrelevant | 0 | 0 | The study is an in-vitro antimicrobial and chemical characterization study of Copaifera reticulata oleoresin against bacteria, including Lactobacillus casei as a test pathogen, and contains no pharmacokinetic data. |
| popPK | Chen_2015 | irrelevant | 0 | 0 | The paper describes the anti-proliferative and antimicrobial activities of an antimicrobial peptide (KL15) derived from Lactobacillus casei sequences, not the pharmacokinetics of the bacterium itself. |
| PGx | Chen_2026 | not_relevant | 0 | 0 | The paper describes an animal vaccine study using L. casei as a vector and does not report human pharmacogenomic effects on drug PK/PD parameters. |
| popPK | Crossner_1984 | irrelevant | 0 | 0 | The study measures oral microbial counts in saliva, not the pharmacokinetics of a drug dose of Lactobacillus casei. |
| popPK | Dansky_1987 | irrelevant | 0 | 0 | Lactobacillus casei is used as a microbiological assay organism to measure folate levels, not as the subject drug for pharmacokinetic analysis. |
| popPK | Dantas_2021 | irrelevant | 0 | 0 | The paper is a review of okra (Abelmoschus esculentus) mucilage and does not mention lactobacillus_casei or report pharmacokinetic parameters. |
| popPK | DeGraw_1982 | irrelevant | 0 | 0 | The paper discusses the synthesis and antitumor activity of deazaminopterins, using Lactobacillus casei only as a biological system for enzyme inhibition assays, not as the subject of a pharmacokinetic study. |
| popPK | Dermengiu_2022 | irrelevant | 0 | 0 | The study focuses on the food science and functional properties of blueberry pomace containing Lactobacillus casei, not on the pharmacokinetics of the bacterium itself. |
| popPK | Desrouillères_2020 | irrelevant | 0 | 0 | The study evaluates the anticancer activity of Lactobacillus cell walls and cranberry juice fractions in vitro, containing no pharmacokinetic data. |
| popPK | Dragacevic_2020 | irrelevant | 0 | 0 | The paper describes lectin binding to microorganisms (specifically Lactobacillus casei DG) for surface glycosylation profiling, not the pharmacokinetics of the drug lactobacillus_casei. |
| popPK | El-Batal_2021 | irrelevant | 0 | 0 | The paper investigates the synthesis and biological activities of glutathione selenium nano-incorporation, not the pharmacokinetics of lactobacillus_casei. |
| popPK | Eslaminejad_2022 | irrelevant | 0 | 0 | The paper investigates clotrimazole as the subject drug using Lactobacillus casei ghosts as a delivery vector, rather than characterizing the pharmacokinetics of Lactobacillus casei itself. |
| popPK | Faryabi_2026 | irrelevant | 0 | 0 | This is an in-vitro microbiological study assessing the antifungal activity of Lactobacillus casei supernatant against Candida, not a pharmacokinetic study of lactobacillus_casei as a drug. |
| popPK | Gaikwad_2014 | irrelevant | 0 | 0 | The study is in-vitro and measures growth promotion of the probiotic Lactobacillus casei, not the pharmacokinetic disposition parameters of a drug called lactobacillus_casei. |
| popPK | Galdeano_2004 | irrelevant | 0 | 0 | The study investigates the interaction of probiotic bacteria with the gut immune system and persistence via electron microscopy, not pharmacokinetic parameters. |
| popPK | Gangjee_1994 | irrelevant | 0 | 0 | The study reports in-vitro enzymatic inhibition of Lactobacillus casei DHFR, not the pharmacokinetics of lactobacillus_casei as a drug. |
| popPK | Gangjee_1995 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on thymidylate synthase inhibitors where *Lactobacillus casei* is only mentioned as a source of enzyme for in vitro IC50 testing, not as a subject of pharmacokinetic study. |
| popPK | Gangjee_1995_2 | irrelevant | 0 | 0 | The paper investigates the in-vitro antifolate activity of synthetic chemical compounds using Lactobacillus casei as a biological assay source (enzyme donor), rather than studying the pharmacokinetics of Lactobacillus casei itself. |
| popPK | Gangjee_1996 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study evaluating enzyme inhibition (IC50) and cellular potency, not a pharmacokinetic study, and Lactobacillus casei is only used as a source of enzyme (TS) or a biological system for potency testing, not as the subject for PK parameter measurement. |
| popPK | Gangjee_1999 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on antifolate inhibitors of thymidylate synthase; Lactobacillus casei is used as a biological assay source for the enzyme, not as a subject drug for pharmacokinetic evaluation. |
| popPK | Gangjee_2000 | irrelevant | 0 | 0 | The paper studies antifolate compounds and their inhibition of enzymes (DHFR, TS) in Lactobacillus casei and other species, but does not report pharmacokinetic parameters for the drug lactobacillus_casei. |
| popPK | Gao_2026 | irrelevant | 0 | 0 | This is an immunology study on an engineered probiotic's protective effects in fish, not a pharmacokinetic study of lactobacillus_casei. |
| popPK | Guitard_2006 | irrelevant | 0 | 0 | The study investigates the immunological effects of Lactobacillus casei on parasite infection in rats, not the pharmacokinetic disposition parameters (CL, V, t1/2) of the probiotic itself. |
| popPK | HOGAN_1964 | irrelevant | 0 | 0 | no_text gate: only 84 chars of text extracted (&lt; 400) |
| popPK | Hjortshøj_1978 | irrelevant | 0 | 0 | Lactobacillus casei is used as a microbiological assay reagent for measuring folate, not as the subject drug for pharmacokinetic analysis. |
| popPK | Huang_2022 | irrelevant | 0 | 0 | This is an in-vitro nanotoxicology study examining the effects of nanoparticles on Lactobacillus casei growth and gene expression, not a pharmacokinetic study of the bacterium as a drug. |
| popPK | Islam_2022 | irrelevant | 0 | 0 | The paper is a review on immune system rejuvenation and contains no pharmacokinetic data for Lactobacillus casei. |
| popPK | Jach_2026 | irrelevant | 0 | 0 | This is a narrative review on probiotic-plant bioactive interactions and antimicrobial mechanisms; it does not report pharmacokinetic parameters (CL, V, ka) for Lactobacillus casei. |
| popPK | Joshi_2019 | irrelevant | 0 | 0 | The paper is a review of the enzyme CysK (O-acetylserine sulfhydrylase) in bacterial physiology and does not contain any pharmacokinetic data for lactobacillus_casei. |
| popPK | Jung_2020 | irrelevant | 0 | 0 | The paper investigates the immunological adjuvant effects of heat-killed Lactobacillus casei, not the pharmacokinetics of the bacterium itself. |
| popPK | Kamdeu_2012 | irrelevant | 0 | 0 | The paper is a cost-consequence analysis of a probiotic formula, not a pharmacokinetic study, and contains no PK parameters for Lactobacillus casei. |
| popPK | Kato_1983 | irrelevant | 0 | 0 | The study examines immunological effects (macrophage activation) in mice and does not report any pharmacokinetic parameters for Lactobacillus casei. |
| popPK | Kawana_2014 | irrelevant | 0 | 0 | The paper describes a clinical immunology study focusing on immune response (ELISPOT) and pathological outcomes, reporting no pharmacokinetic parameters for Lactobacillus casei. |
| popPK | Ke_2024 | irrelevant | 0 | 0 | The paper is an in vitro study on polysaccharide structure and probiotic adhesion, containing no pharmacokinetic data for Lactobacillus casei. |
| popPK | Khasenbekova_2013 | irrelevant | 0 | 0 | The study investigates the therapeutic effect of a probiotic consortium on periodontitis inflammation in rats and does not report any pharmacokinetic parameters (e.g., clearance, volume, half-life) for Lactobacillus casei. |
| popPK | Kiil_1979 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of folates (pteroylmonoglutamate/triglutamate) in dogs, using *Lactobacillus casei* merely as a diagnostic assay organism, not as the subject drug. |
| popPK | Le_2011 | irrelevant | 0 | 0 | The paper reviews sugar metabolism and virulence factors in enterobacteria (E. coli), not the pharmacokinetics of Lactobacillus casei. |
| popPK | Lee_1990 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of leucovorin's effect on the enzyme Lactobacillus casei thymidylate synthase, not a pharmacokinetic study of the bacterium lactobacillus_casei as a drug. |
| popPK | Leiva-Castro_2025 | irrelevant | 0 | 0 | The paper is a systematic review of nutraceuticals (including probiotics) for rheumatoid arthritis, but it contains no pharmacokinetic studies or quantitative PK parameters for *Lactobacillus casei*. |
| popPK | Li_2019 | irrelevant | 0 | 0 | The paper studies ACE-inhibitory peptides produced by fermentation with Lactobacillus casei, focusing on in-vitro activity and molecular docking rather than the pharmacokinetic parameters of the bacterium itself. |
| popPK | Li_2024 | irrelevant | 0 | 0 | The study investigates the pathophysiology of IgA nephropathy in mice using Lactobacillus casei cell wall extract as an inducer, not the pharmacokinetics of Lactobacillus casei. |
| popPK | Lin_2020 | irrelevant | 0 | 0 | The paper is a correction for a clinical trial investigating the efficacy of Lactobacillus casei as a probiotic for gastrointestinal adverse reactions, not a pharmacokinetic study. |
| popPK | Lin_2020_2 | irrelevant | 0 | 0 | The study investigates the immunological and metabolic effects of probiotics in H. pylori-infected mice, but does not report any pharmacokinetic parameters (CL, V, etc.) for Lactobacillus casei. |
| popPK | Lin_2020_3 | irrelevant | 0 | 0 | The study is a clinical efficacy trial for gastrointestinal adverse events, not a pharmacokinetic study reporting quantitative disposition parameters. |
| popPK | Lindenbaum_1964 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of folic acid, using L. casei only as a microbiological assay for serum folate levels, not as the subject drug. |
| popPK | Liu_2020 | irrelevant | 0 | 0 | The study focuses on food fermentation and lactic acid production characteristics, not pharmacokinetics. |
| popPK | Long_2026 | irrelevant | 0 | 0 | The paper focuses on the bioactive peptides derived from pecan nut cake fermented with L. casei, not on the pharmacokinetics of the L. casei organism itself. |
| popPK | Maleki_2026 | irrelevant | 0 | 0 | The study focuses on the microencapsulation, gastrointestinal survival (viability), and in-vitro anticancer effects of L. casei, not on pharmacokinetic parameters like clearance or volume of distribution. |
| popPK | Matuskova_2017 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of amiodarone (a different drug) to assess the effect of Lactobacillus casei, rather than measuring the PK parameters of Lactobacillus casei itself. |
| popPK | McGuire_1987 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of leucovorin, and *Lactobacillus casei* is only used as a biological assay organism to measure folate concentrations, not as the subject drug. |
| popPK | McGuire_1988 | irrelevant | 0 | 0 | Lactobacillus casei is used as a microbiological assay agent for measuring folate concentrations, not as the subject drug for pharmacokinetic analysis. |
| popPK | Mehta_1977 | irrelevant | 0 | 0 | Lactobacillus casei is used as a biological assay agent for detecting folates, not as the subject drug for which pharmacokinetic parameters are reported. |
| popPK | Michels_2021 | irrelevant | 0 | 0 | This is an in-vitro immunology study measuring cytokine levels and oxidative markers, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Modi_2013 | irrelevant | 0 | 0 | The paper is an in vitro study on plant extracts and uses Lactobacillus casei only as a viability/safety test organism, not as a subject for pharmacokinetic parameter estimation. |
| PGx | Monedero_2001 | not_relevant | 0 | 0 | The paper studies a metabolic mutation in Lactobacillus casei affecting carbon metabolism, not the pharmacokinetics or pharmacodynamics of a drug. |
| PGx | Monedero_2008 | not_relevant | 0 | 0 | The paper describes fundamental microbial physiology (maltose transport regulation in Lactobacillus casei) and does not investigate human or animal pharmacogenomics (gene variants affecting drug response). |
| popPK | Mouafo_2021 | irrelevant | 0 | 0 | no_text gate: only 146 chars of text extracted (&lt; 400) |
| popPK | Muñoz_2024 | irrelevant | 0 | 0 | The paper describes the antibiotic lolamicin and its effects on the microbiome in mice, with no data on the pharmacokinetics of lactobacillus_casei. |
| popPK | Nagino_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of soy isoflavones (genistein, daidzein), using Lactobacillus casei only as a fermentation agent to modify the beverage, not as the subject drug. |
| popPK | Nair_1987 | irrelevant | 0 | 0 | The paper describes the synthesis and enzyme inhibition (IC50) of folate analogues in *Lactobacillus casei*, which is a microbiological assay/biological evaluation, not a pharmacokinetic study of *L. casei* itself. |
| popPK | Nair_1989 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on folate analogues using *Lactobacillus casei* as a microbial enzyme source for in-vitro inhibition assays, not a pharmacokinetic study of lactobacillin. |
| popPK | Nakazawa_1983 | irrelevant | 0 | 0 | Lactobacillus casei is used as a bioassay method to measure folic acid levels, not as the subject drug for pharmacokinetic analysis. |
| popPK | Obaroakpo_2019 | irrelevant | 0 | 0 | The study investigates enzymatic inhibitory activities (in vitro) of protein hydrolysates in yoghurt fermented with Lactobacillus casei, not the pharmacokinetics of Lactobacillus casei itself. |
| popPK | Obrador_2026 | irrelevant | 0 | 0 | The paper is a review of radiomitigators for radiation injury and does not report any pharmacokinetic parameters for Lactobacillus casei. |
| popPK | Olechno_2025 | irrelevant | 0 | 0 | The paper is a review of mucoadhesive drug delivery systems for oral candidiasis and does not contain pharmacokinetic data for lactobacillus_casei. |
| popPK | Perdigon_1986 | irrelevant | 0 | 0 | The study investigates the immunological effects of oral Lactobacillus administration in mice and does not report any pharmacokinetic parameters. |
| popPK | Perdigon_1986_2 | irrelevant | 0 | 0 | The paper investigates macrophage activation and immune response (in vitro/in vivo functional assays) rather than pharmacokinetic disposition parameters (CL, V, ka) for Lactobacillus casei. |
| popPK | Piper_1986 | irrelevant | 0 | 0 | The paper is a chemical synthesis and biological activity study of antifolate analogues; Lactobacillus casei is used as a biological test system (for DHFR and growth), not as the subject drug for PK parameter measurement. |
| popPK | Piper_1988 | irrelevant | 0 | 0 | The paper describes the synthesis and enzymatic activity of antifolate analogues, using Lactobacillus casei only as a source of enzymes, not as the subject of pharmacokinetic analysis. |
| popPK | Racedo_2006 | irrelevant | 0 | 0 | The paper reports immunological and microbiological outcomes in mice, not quantitative pharmacokinetic parameters for the probiotic itself. |
| popPK | Ramström_2004 | irrelevant | 0 | 0 | The paper describes in vitro enzyme inhibition assays targeting histidine-containing protein kinase in bacteria, not the pharmacokinetics of Lactobacillus casei. |
| popPK | Rhoades_2005 | irrelevant | 0 | 0 | no_text gate: only 107 chars of text extracted (&lt; 400) |
| popPK | Ribeiro_1991 | irrelevant | 0 | 0 | Lactobacillus casei is a bacterial strain used as a test organism for an in-vitro antibacterial study, not the subject of a pharmacokinetic study. |
| popPK | Rundegren_1986 | irrelevant | 0 | 0 | The study investigates salivary agglutinins and their reactivity to oral bacteria, with Lactobacillus casei used as a bacterial strain for agglutination assays, not as a drug for pharmacokinetic analysis. |
| popPK | Sah_2014 | irrelevant | 0 | 0 | The paper is an in vitro functional study on bioactive peptides in yogurt, not a pharmacokinetic study of lactobacillus_casei as a drug. |
| popPK | Sah_2016 | irrelevant | 0 | 0 | The study focuses on the prebiotic effect of pineapple powder on bacterial growth (cfu) and functional food properties, not the pharmacokinetics of L. casei as a drug. |
| popPK | Sahingil_2024 | irrelevant | 0 | 0 | The paper is a food science study on cheese bioactivity and proteolysis, not a pharmacokinetic study of the drug lactobacillus_casei. |
| popPK | Sahu_2026 | irrelevant | 0 | 0 | The paper is a review of Candida albicans pathogenesis and treatments, containing no pharmacokinetic data for Lactobacillus casei. |
| popPK | Shahriari_2019 | irrelevant | 0 | 0 | The study is an in-vitro microbiological assay measuring the antibacterial inhibition zones of a dental material against Lactobacillus casei, not a pharmacokinetic study of the bacterium as a drug. |
| PGx | Shimizu-Kadota_1987 | not_relevant | 0 | 0 | The paper investigates the genetic properties of a lactose plasmid in Lactobacillus casei and is unrelated to pharmacogenomics of a drug's PK/PD parameters. |
| popPK | Shojania_1975 | irrelevant | 0 | 0 | The study investigates folate metabolism and is unrelated to the drug lactobacillus_casei. |
| popPK | Sommer_1985 | irrelevant | 0 | 0 | The paper is a biochemical study on lactate dehydrogenase enzymes, not a pharmacokinetic study of the bacteria *Lactobacillus casei* as a drug. |
| popPK | Spears_1988 | irrelevant | 0 | 0 | The paper describes pharmacodynamic methods for thymidylate synthase inhibition by fluoropyrimidines, using L. casei only as a reagent/reference enzyme, not as a subject drug. |
| popPK | Suo_2017 | irrelevant | 0 | 0 | The paper studies the effect of PFOS on intestinal immunity and bacterial dysbiosis, not the pharmacokinetics of Lactobacillus casei. |
| popPK | Tayyab_2025 | irrelevant | 0 | 0 | The paper is a review on probiotic-vaccine synergy in fish aquaculture and contains no pharmacokinetic data or quantitative disposition parameters for Lactobacillus casei. |
| popPK | Thorndike_1990 | irrelevant | 0 | 0 | The paper describes in vitro enzyme inhibition kinetics (IC50) of Lactobacillus casei enzymes, not pharmacokinetic parameters (CL, V, etc.) of L. casei as a drug subject. |
| popPK | Tkaczenko_2026 | irrelevant | 0 | 0 | The paper is a narrative review on beetroot fermentation and does not contain pharmacokinetic data for *Lactobacillus casei*. |
| popPK | Tremblay_2021 | irrelevant | 0 | 0 | The study assesses microbiota composition and safety, not the pharmacokinetic parameters (clearance, volume, etc.) of Lactobacillus casei. |
| popPK | Tsai_2015 | irrelevant | 0 | 0 | The study investigates the cytotoxic and apoptotic mechanisms of antimicrobial peptides derived from Lactobacillus casei, not the pharmacokinetics of the bacterium itself. |
| popPK | Venturelli_2024 | irrelevant | 0 | 0 | The paper is an in-vitro structural and thermodynamic study of enzyme binding (thymidylate synthase) involving *Lactobacillus casei* as a host organism, not a pharmacokinetic study of the drug *Lactobacillus casei*. |
| popPK | Villena_2005 | irrelevant | 0 | 0 | The study investigates the immunological effects of Lactobacillus casei on infection resistance in mice, containing no pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Villena_2009 | irrelevant | 0 | 0 | The study investigates the immunological effects of Lactobacillus casei on pneumococcal infection in mice and does not report any pharmacokinetic parameters (e.g., clearance, volume, half-life) for the organism. |
| popPK | Watanabe_1996 | irrelevant | 0 | 0 | The study investigates the immunomodulatory effects of Lactobacillus casei on host resistance to infection, not its pharmacokinetic disposition parameters. |
| popPK | Wu_2013 | irrelevant | 0 | 0 | no_text gate: only 112 chars of text extracted (&lt; 400) |
| popPK | Yeo_2010 | irrelevant | 0 | 0 | The study is an in-vitro analysis of isoflavone bioconversion and ACE inhibitory activity, not a pharmacokinetic study of Lactobacillus casei. |
| PGx | Yin_2016 | not_relevant | 0 | 0 | The paper describes genetic engineering of L. casei for vaccine production, not pharmacogenomics or PK/PD analysis of a drug in humans. |
| popPK | Zhang_2023 | irrelevant | 0 | 0 | The study evaluates the immunological effects of Lacticaseibacillus casei on pneumonia in mice and does not report any pharmacokinetic parameters. |
| popPK | Zhao_2019 | irrelevant | 0 | 0 | The paper discusses the optimization of beta-mannanase production by *Lactobacillus casei* for food applications, not the pharmacokinetics of the bacterium itself as a drug. |
| PGx | Ziarno_2023 | not_relevant | 0 | 0 | The paper studies the effect of bacterial cultures on cheese composition and digestibility, not the pharmacogenomic effect of human gene variants on the PK/PD of a drug. |
| popPK | de_2026 | irrelevant | 0 | 0 | The paper describes in-vitro inhibition assays and genomic characterization of bacteria, not pharmacokinetic parameters (CL, V, t1/2) for lactobacillus_casei. |
| popPK | unknown_2023 | irrelevant | 0 | 0 | no_text gate: only 16 chars of text extracted (&lt; 400) |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blactobacillus_casei%5D&amp;body=Drug%3A%20lactobacillus_casei%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_lactobacillus_casei%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
