<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Acrylic Acid&quot;}]"></div>

# Acrylic Acid

- **generic name:** Acrylic Acid
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB02579](https://go.drugbank.com/drugs/DB02579) · **PubChem:** [CID 6581](https://pubchem.ncbi.nlm.nih.gov/compound/6581)
- **molar mass:** 72.0627 g/mol (C3H4O2) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Acrylic_acid">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Rojas-Pinzon_2024_percentage_of_nitrification_inhibition](drugs/drug_acrylic_acid/pd_Rojas_Pinzon_2024_percentage_of_nitrification_inhibition.md) | percentage of nitrification inhibition ← methyl 3(4-hydroxyphenyl) acrylate · direct sigmoid Emax (Hill) effect | — | Rojas-Pinzon PA et al., Inhibition profile of three biological…, FEMS microbiology ecology (2024) | [10.1093/femsec/fiae072](https://doi.org/10.1093/femsec/fiae072) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 14:39 | 15:22 | 0/0/0 | 1/0/0 | 0/0/0 | 585,834/23,671 | einfracz / qwen3.8-27b | 6 | 3/3 | 6/0 | 0 |

## Coverage

- **PubMed hits:** 428 matched, 185 returned
- **screened:** 5  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_9 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Basile_1989.pdf` | Basile AS et al., Electrophysiological actions of Ro5-486…, The Journal of pharmacology… (1989) | pd | 5 |  | [2536432](https://www.ncbi.nlm.nih.gov/pubmed/2536432) | metadata signals extractable PD data (EC50) |
| `Dai_2024.pdf` | Dai Q et al., Antiproliferative metabolites against g…, Fitoterapia (2024) | pd | 4 | [10.1016/j.fitote.2024.106176](https://doi.org/10.1016/j.fitote.2024.106176) | [39127306](https://www.ncbi.nlm.nih.gov/pubmed/39127306) | metadata signals extractable PD data (IC50) |
| `De_2004.pdf` | De Rosemond SJ et al., Wastewater treatment polymers identifie…, Environmental toxicology an… (2004) | pd | 4 | [10.1897/03-609](https://doi.org/10.1897/03-609) | [15379002](https://www.ncbi.nlm.nih.gov/pubmed/15379002) | metadata signals extractable PD data (EC50) |
| `Kang_2019.pdf` | Kang N et al., Atypical Nitrogen-Containing Flavonoid…, Journal of agricultural and… (2019) | pd | 4 | [10.1021/acs.jafc.9b02879](https://doi.org/10.1021/acs.jafc.9b02879) | [31291543](https://www.ncbi.nlm.nih.gov/pubmed/31291543) | metadata signals extractable PD data (IC50) |
| `Lu_2015.pdf` | Lu L et al., Anisamide-Decorated pH-Sensitive Degrad…, Biomacromolecules (2015) | pd | 4 | [10.1021/acs.biomac.5b00193](https://doi.org/10.1021/acs.biomac.5b00193) | [25938556](https://www.ncbi.nlm.nih.gov/pubmed/25938556) | metadata signals extractable PD data (IC50) |
| `Staples_2000.pdf` | Staples CA et al., Determination of selected fate and aqua…, Chemosphere (2000) | pd | 4 | [10.1016/s0045-6535(99)00228-3](https://doi.org/10.1016/s0045-6535(99)00228-3) | [10665442](https://www.ncbi.nlm.nih.gov/pubmed/10665442) | metadata signals extractable PD data (EC50) |
| `Venâncio_2019.pdf` | Venâncio C et al., The effects of nanoplastics on marine p…, Ecotoxicology and environme… (2019) | pd | 4 | [10.1016/j.ecoenv.2019.109632](https://doi.org/10.1016/j.ecoenv.2019.109632) | [31514077](https://www.ncbi.nlm.nih.gov/pubmed/31514077) | metadata signals extractable PD data (EC50) |
| `Wang_2021.pdf` | Wang X et al., Acute toxic effect of typical chemicals…, Environmental toxicology an… (2021) | pd | 4 | [10.1016/j.etap.2021.103649](https://doi.org/10.1016/j.etap.2021.103649) | [33812013](https://www.ncbi.nlm.nih.gov/pubmed/33812013) | metadata signals extractable PD data (EC50) |
| `Ying_2002.pdf` | Ying C et al., Sulphated and sulphonated polymers inhi…, Antiviral chemistry & chemo… (2002) | pd | 4 | [10.1177/095632020201300302](https://doi.org/10.1177/095632020201300302) | [12448688](https://www.ncbi.nlm.nih.gov/pubmed/12448688) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-15 14:38 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abd_1999 | irrelevant | 0 | 0 | The paper studies the mucociliary clearance of polymeric microspheres (including poly(acrylic acid)) in bullfrogs, which is a physical transport mechanism study, not a pharmacokinetic study of acrylic acid as a drug. |
| popPK | Abessa_2023 | irrelevant | 0 | 0 | The paper is an ecotoxicology study on glitter particles in marine invertebrates and does not report pharmacokinetic parameters for acrylic acid. |
| popPK | Ahmad_2016 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of insulin delivered via poly(acrylic acid) hydrogels, not the pharmacokinetics of acrylic acid itself. |
| popPK | Ahmed_2003 | irrelevant | 0 | 0 | The paper describes in vitro binding and functional affinity assays for beta3-adrenoceptor agonists and does not report pharmacokinetic parameters for acrylic acid. |
| popPK | Alhalafi_2017 | irrelevant | 0 | 0 | The paper is a review of polymer applications in ophthalmic drug delivery and does not report pharmacokinetic parameters for acrylic acid as a subject drug. |
| PGx | Alsehli_2023 | not_relevant | 0 | 0 | The paper reports in-silico ADMET predictions and in-vitro activity for novel synthesized compounds, including an acrylic acid derivative, but does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Amaliah_2025 | irrelevant | 0 | 0 | The paper is a review of ternary solid dispersions and does not report specific pharmacokinetic parameters for acrylic acid. |
| popPK | Aziz_1993 | irrelevant | 0 | 0 | The study investigates the microbicidal activity and pulmonary hypertension in piglet lungs using Group B Streptococci, and does not report pharmacokinetic parameters for acrylic acid. |
| PGx | Aßmann_2017 | not_relevant | 0 | 0 | The paper discusses enzyme immobilization for biocatalysis, not human pharmacogenomics or the pharmacokinetics of acrylic acid. |
| popPK | Balla_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of dexamethasone, with acrylic acid serving only as a component of the hydrogel formulation, not as the subject drug. |
| popPK | Baláz_1985 | irrelevant | 0 | 0 | The study is an in-vitro mutagenicity assay on Salmonella typhimurium, not a pharmacokinetic study of acrylic acid. |
| popPK | Bapiro_2018 | irrelevant | 0 | 0 | The study focuses on the in-vitro metabolic mechanism (CYP2C8 substrate inhibition) of AZD9496, not the quantitative population pharmacokinetic parameters (CL, V, etc.) of acrylic acid. |
| popPK | Basile_1989 | irrelevant | 0 | 0 | The paper studies the electrophysiological effects of Ro 5-4864 on rat neurons and does not report pharmacokinetic parameters for acrylic acid. |
| PGx | Bastianetto_2000 | not_relevant | 0 | 0 | The paper investigates the neuroprotective mechanisms of Ginkgo biloba extract against nitric oxide toxicity and does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of acrylic acid. |
| popPK | Benedetto_2026 | irrelevant | 0 | 0 | The paper is a regulatory review of CDSCO-approved drugs and synthetic pathways, containing no pharmacokinetic data for acrylic acid. |
| popPK | Bisht_2008 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of rapamycin delivered via nanoparticles, where acrylic acid is merely a component of the polymer matrix, not the subject drug. |
| popPK | Blaschke_2012 | irrelevant | 0 | 0 | The paper reports in vitro bacterial toxicity (EC50) data for acrylates, not pharmacokinetic parameters for acrylic acid. |
| popPK | Bommagani_2017 | irrelevant | 0 | 0 | The paper describes in-vitro anticancer activity of melampomagnolide B conjugates, not the pharmacokinetics of acrylic acid. |
| popPK | Booth_2015 | irrelevant | 0 | 0 | The paper is an ecotoxicology study on cerium oxide nanoparticles stabilized by poly(acrylic acid) in algae, not a pharmacokinetic study of acrylic acid. |
| popPK | Bromberg_2001 | irrelevant | 0 | 0 | The study investigates the nasal retention of poly(acrylic acid) copolymers as drug delivery vehicles, not the pharmacokinetics of acrylic acid as a drug. |
| popPK | Buslov_2025 | irrelevant | 0 | 0 | The paper describes the engineering of an enzyme for the synthesis of amino acids and contains no pharmacokinetic data for acrylic acid. |
| PGx | Cai_2025 | not_relevant | 0 | 0 | The paper is a network pharmacology study on Danshen for Kawasaki disease and does not report pharmacogenomic effects on PK/PD parameters for acrylic acid. |
| popPK | Cai_2026 | irrelevant | 0 | 0 | The paper describes a zinc nanoparticle drug delivery system for cancer therapy and does not report pharmacokinetic parameters for acrylic acid. |
| popPK | Chaudhary_2024 | irrelevant | 0 | 0 | The paper focuses on the immunogenicity of lipid nanoparticles and does not report pharmacokinetic parameters for acrylic acid. |
| popPK | Chaudhary_2024_2 | irrelevant | 0 | 0 | The paper focuses on lipid nanoparticle delivery of mRNA in pregnant mice and does not report pharmacokinetic parameters for acrylic acid. |
| popPK | Chen_2009 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of PEGylated poly(acrylic acid) comb polymers (drug carriers), not the small molecule drug acrylic acid itself. |
| popPK | Chen_2022 | irrelevant | 0 | 0 | The paper describes the synthesis of hydrogel materials using acrylic acid as a polymer component for wastewater treatment, not the pharmacokinetics of acrylic acid as a drug. |
| PGx | Chen_2026 | not_relevant | 0 | 0 | The paper describes the engineering of a cutinase enzyme for industrial biodegradation of plastics, not the pharmacogenomics of acrylic acid in humans. |
| popPK | Coucke_2009 | irrelevant | 0 | 0 | The study focuses on insulin and other drugs delivered via a poly(acrylic acid) carrier, not the pharmacokinetics of acrylic acid itself. |
| popPK | Cutter_2025 | irrelevant | 0 | 0 | The paper is a review of sesquiterpenes and their derivatives for cancer and neurodegenerative diseases, with no mention of acrylic acid or its pharmacokinetics. |
| PGx | Dahl_2026 | not_relevant | 0 | 0 | The paper describes the expression of CYP2D6 in artificial cells and does not report pharmacogenomic effects on the PK/PD of acrylic acid. |
| PGx | Davydov_2025 | not_relevant | 0 | 0 | The paper describes the development of a fluorogenic substrate assay for CYP4A11 and does not report pharmacogenomic effects on the PK/PD of acrylic acid. |
| popPK | De_2004 | irrelevant | 0 | 0 | The paper is an ecotoxicology study on wastewater polymers (DADMAC and PAM) and does not report pharmacokinetic parameters for acrylic acid. |
| popPK | Deshmukh_2027 | irrelevant | 0 | 0 | The paper is a review of electrospun nanofibers for biomedical applications and does not contain pharmacokinetic data for acrylic acid. |
| popPK | Di_2026 | irrelevant | 0 | 0 | The paper focuses on the antimicrobial activity of menthol-based derivatives and does not report pharmacokinetic parameters for acrylic acid. |
| popPK | Durrani_1995 | irrelevant | 0 | 0 | The study investigates the ocular disposition of poly(acrylic acid) microspheres as a drug delivery vehicle, not the pharmacokinetics of acrylic acid as a subject drug. |
| popPK | Etinosa_2026 | irrelevant | 0 | 0 | The paper is a review on biomaterials for cancer drug delivery and does not report pharmacokinetic parameters for acrylic acid. |
| popPK | Fan_2019 | irrelevant | 0 | 0 | The paper describes a microfluidic device using poly(acrylic acid) particles for biomolecule cleaning, not a pharmacokinetic study of acrylic acid as a drug. |
| popPK | Findlay_1984 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of triprolidine, not acrylic acid, which is only mentioned as a structural component of a hapten derivative. |
| popPK | Frederick_1992 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of ethyl acrylate, not acrylic acid, and does not report parameters for the target drug. |
| popPK | Frederick_2001 | irrelevant | 2 | 0 | The paper describes a CFD-PBPK dosimetry model for nasal tissue concentrations rather than reporting standard systemic pharmacokinetic parameters (CL, V, ka) for acrylic acid, and no numeric parameter values are provided in the evidence. |
| PGx | Gaither_2026 | not_relevant | 0 | 0 | The paper studies the metabolism of a fluorogenic substrate (MONA) by CYP1A2 and the effects of alcohol exposure, not the pharmacokinetics or pharmacodynamics of acrylic acid. |
| popPK | Gaither_2026_2 | irrelevant | 0 | 0 | The study investigates CYP1A2 activity using a naphthalene-based substrate (MONA) in human liver microsomes and does not report pharmacokinetic parameters for acrylic acid. |
| popPK | Ghorbanizamani_2026 | irrelevant | 0 | 0 | The paper is a review on upconversion nanoparticles in biomedical applications and contains no pharmacokinetic data for acrylic acid. |
| popPK | Giroux_1977 | irrelevant | 0 | 0 | The study focuses on the binding of alpha-mercapto-beta-(2-furan) acrylic acid (MFA) to albumin and its effect on zinc clearance, not the pharmacokinetic parameters (CL, V, etc.) of acrylic acid itself. |
| popPK | Gugleva_2025 | irrelevant | 0 | 0 | The study focuses on the formulation and characterization of niosomes for daunorubicin delivery, with no mention of acrylic acid pharmacokinetics. |
| popPK | Hajba-Horváth_2021 | irrelevant | 0 | 0 | The paper focuses on the formulation of valsartan nanoparticles and does not involve acrylic acid or report any pharmacokinetic parameters for it. |
| popPK | Hatem_2027 | irrelevant | 0 | 0 | The paper is an epidemiological study on PFAS exposure and health outcomes, not a pharmacokinetic study of acrylic acid. |
| popPK | Hawtin_2023 | irrelevant | 0 | 0 | The paper describes the pharmacodynamics and efficacy of MHV370 in a lupus model and does not report pharmacokinetic parameters for acrylic acid. |
| popPK | Hu_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of a gold nanoparticle drug delivery system loaded with cisplatin, not the pharmacokinetics of acrylic acid as a subject drug. |
| popPK | Hu_2021 | irrelevant | 0 | 0 | The paper is a phytochemical study on Portulaca oleracea compounds and does not report pharmacokinetic parameters for acrylic acid. |
| popPK | Hwang_2019 | irrelevant | 0 | 0 | The paper describes the synthesis and self-assembly of anisotropic nanoparticles using acrylic acid as a polymer component, not the pharmacokinetics of acrylic acid as a drug. |
| PGx | Iqbal_2011 | not_relevant | 0 | 0 | The paper investigates the inhibitory effects of thiolated polymers on CYP450 enzymes, not the pharmacogenomic effects of gene variants on the PK/PD of acrylic acid. |
| popPK | Jain_2009 | irrelevant | 0 | 0 | The paper describes a drug delivery system for amoxicillin and metronidazole using poly(acrylic acid) as a coating material, not a pharmacokinetic study of acrylic acid as a drug. |
| popPK | Jain_2012 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of doxorubicin, not acrylic acid (which is only mentioned as a polymer component, poly(acrylic acid)). |
| popPK | Jesudason_2026 | irrelevant | 0 | 0 | The paper focuses on SHIP1 ligands for Alzheimer's disease and does not involve acrylic acid or its pharmacokinetics. |
| popPK | Joshi_2013 | irrelevant | 0 | 0 | The paper focuses on the fabrication and delivery of protein-loaded microparticles, not the pharmacokinetics of acrylic acid. |
| popPK | Jurutka_2013 | irrelevant | 0 | 0 | The paper focuses on the synthesis and biological evaluation of RXR agonists (bexarotene analogues) and does not report pharmacokinetic parameters for acrylic acid. |
| popPK | Jurutka_2025 | irrelevant | 0 | 0 | The paper focuses on the synthesis and cell-based evaluation of RXR agonists (CD3254 analogs) and does not report pharmacokinetic parameters for acrylic acid. |
| popPK | Kang_2026 | irrelevant | 0 | 0 | The study focuses on furosemide pharmacokinetics and transporter inhibition by tryptophan metabolites, not the pharmacokinetics of acrylic acid. |
| popPK | Katiyar_2018 | irrelevant | 0 | 0 | The paper describes molecular dynamics simulations of poly(acrylic acid) as a drug carrier, not the pharmacokinetics of acrylic acid itself. |
| popPK | Kaur_2020 | irrelevant | 0 | 0 | The paper describes the synthesis and pharmacological evaluation of acrylic acid derivatives as PPAR agonists, not the pharmacokinetics of acrylic acid itself. |
| popPK | Kim_2011 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro cellular uptake of mesoporous nanoparticles, not the pharmacokinetics of acrylic acid. |
| popPK | Li_2012 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of poly(acrylic acid)-based nanoparticles, not the small molecule drug acrylic acid itself. |
| popPK | Li_2019 | irrelevant | 0 | 0 | The paper studies poly(acrylic acid) nanogels as a delivery vehicle for norepinephrine and other nanodrugs, not the pharmacokinetics of acrylic acid itself. |
| popPK | Li_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of levodopa and carbidopa delivered via a poly(acrylic acid) patch, not the pharmacokinetics of acrylic acid itself. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper is a review on natural polysaccharide hydrogels for colorectal cancer and does not contain pharmacokinetic data for acrylic acid. |
| popPK | Liu_2019_2 | irrelevant | 0 | 0 | The study focuses on the delivery of Pingyangmycin (PYM) using a poly(acrylic acid) nanocarrier, not the pharmacokinetics of acrylic acid itself. |
| popPK | Liu_2022 | irrelevant | 0 | 0 | The paper describes a drug delivery system (nanoparticles) coated with acrylic acid, but does not report pharmacokinetic parameters for acrylic acid itself. |
| PGx | Liu_2026 | not_relevant | 0 | 0 | The paper investigates the role of gut microbiota and tryptophan metabolites in renal fibrosis, not the pharmacogenomics of acrylic acid. |
| popPK | Lu_2021 | irrelevant | 0 | 0 | The paper focuses on the synthesis and biological evaluation of SERD compounds, not the pharmacokinetics of acrylic acid. |
| popPK | Ma_2007 | irrelevant | 0 | 0 | The paper focuses on the synthesis and biological evaluation of CCR5 receptor antagonists for HIV, not the pharmacokinetics of acrylic acid. |
| popPK | Ma_2024 | irrelevant | 0 | 0 | The paper describes a drug delivery system (microembolics) using poly(acrylic acid) as a material component, not a pharmacokinetic study of acrylic acid as a drug. |
| popPK | Machová_2024 | irrelevant | 0 | 0 | The study focuses on the toxicity and biodistribution of upconverting nanoparticles, not the pharmacokinetics of acrylic acid. |
| popPK | McCarthy_1992 | irrelevant | 0 | 0 | The paper is a genetic toxicology study focusing on mutagenicity and does not report quantitative pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | McDonagh_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of cerium oxide nanoparticles, not acrylic acid itself. |
| popPK | McDonagh_2023 | irrelevant | 0 | 0 | The study focuses on the radioprotective efficacy of polymer-coated cerium oxide nanoparticles, not the pharmacokinetics of acrylic acid. |
| popPK | Minucci_2023 | irrelevant | 0 | 0 | The paper describes a data-driven model for estimating occupational inhalation exposure in workplace air, not a pharmacokinetic study of acrylic acid. |
| popPK | Naeem_2023 | irrelevant | 0 | 0 | The study focuses on gallic acid as the subject drug, with acrylic acid serving only as a polymer component in the hydrogel formulation. |
| popPK | Namboori_2013 | irrelevant | 0 | 0 | The paper is a computational study on hydrogel drug delivery systems and does not report pharmacokinetic parameters for acrylic acid as a subject drug. |
| popPK | Nasuhara_1996 | irrelevant | 0 | 0 | The paper investigates the mechanism of EGF-induced airway contraction in guinea pigs and does not report pharmacokinetic parameters for acrylic acid. |
| popPK | Niwa_1988 | irrelevant | 0 | 0 | The study investigates a thromboxane A2 synthetase inhibitor (OKY-046) for nephrotic syndrome and does not report pharmacokinetic parameters for acrylic acid. |
| popPK | Noureen_2023 | irrelevant | 0 | 0 | Acrylic acid is used as a polymer component for the hydrogel, not as the subject drug for pharmacokinetic analysis (Tramadol is the model drug). |
| popPK | Noureen_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of tramadol delivered via a hydrogel, not the pharmacokinetics of acrylic acid itself. |
| popPK | OHanlon_2024 | irrelevant | 0 | 0 | The study focuses on the adsorption of cefazolin to cardiopulmonary bypass devices, not the pharmacokinetics of acrylic acid. |
| popPK | Olechno_2025 | irrelevant | 0 | 0 | The paper is a review of mucoadhesive drug delivery systems for oral candidiasis and does not report pharmacokinetic parameters for acrylic acid. |
| popPK | Ortega_2017 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of clindamycin in dogs, where acrylic acid is used only as an excipient (polymer) in the formulation, not as the subject drug. |
| popPK | Prakash_1977 | irrelevant | 0 | 0 | The study focuses on the effect of alpha-mercaptoacrylic acids on zinc metabolism, not the pharmacokinetic parameters of acrylic acid itself. |
| popPK | Prosperi-Porta_2017 | irrelevant | 0 | 0 | The paper describes the synthesis of polymer scaffolds containing acrylic acid derivatives for drug delivery, not the pharmacokinetics of acrylic acid itself. |
| popPK | Pullela_2011 | irrelevant | 0 | 0 | The paper describes the fabrication of artificial glomerular basement membranes using poly(acrylic acid) as a material, not the pharmacokinetics of acrylic acid as a drug. |
| popPK | Purvis_2025 | irrelevant | 0 | 0 | The paper describes a wound dressing material containing poly(acrylic acid) as a polymer component, not the pharmacokinetics of the drug acrylic acid. |
| popPK | Qiu_2012 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of insulin delivered via a hydrogel patch containing acrylic acid as a polymer component, not the pharmacokinetics of acrylic acid itself. |
| popPK | Radwan_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of propranolol HCl delivered via an acrylic acid hydrogel, not the pharmacokinetics of acrylic acid itself. |
| popPK | Rand_2012 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic assessment of chemical reactivity with glutathione, not a pharmacokinetic study reporting disposition parameters for acrylic acid. |
| popPK | Rojas-Pinzon_2024 | irrelevant | 0 | 0 | The paper investigates biological nitrification inhibitors in agricultural soils and does not report pharmacokinetic parameters for acrylic acid. |
| popPK | Ross_2022 | irrelevant | 0 | 0 | The paper describes the synthesis and drug release properties of a hydrogel polymer containing acrylic acid as a comonomer, not the pharmacokinetics of acrylic acid as a drug. |
| popPK | Sala_2009 | irrelevant | 0 | 0 | The study focuses on ST1926 (an adamantyl retinoid derivative), not acrylic acid, and reports no PK parameters for acrylic acid. |
| popPK | Salamat_2026 | irrelevant | 0 | 0 | The paper is a review of chitosan-based hydrogels for drug delivery and does not report pharmacokinetic parameters for acrylic acid. |
| popPK | Sanders_1988 | irrelevant | 0 | 0 | The study focuses on the metabolism of n-butyl acrylate, not acrylic acid, and does not report quantitative PK parameters for acrylic acid. |
| popPK | Sarfraz_2023 | irrelevant | 0 | 0 | Acrylic acid is used as a monomer to synthesize a polymer for drug delivery, not as the subject drug for pharmacokinetic analysis; the PK parameters reported are for metoprolol. |
| popPK | Schulz_2026 | irrelevant | 0 | 0 | The paper focuses on structure-based drug design for tyrosine kinase inhibitors in GIST and does not report pharmacokinetic parameters for acrylic acid. |
| popPK | Shahzadi_2026 | irrelevant | 0 | 0 | The study investigates the anti-diabetic effects of a plant extract in rats and does not report pharmacokinetic parameters for acrylic acid. |
| PGx | Shelke_2019 | not_relevant | 0 | 0 | The paper investigates salt tolerance in soybean genotypes and does not involve the drug acrylic acid or human pharmacogenomics. |
| popPK | Shelley_2022 | irrelevant | 0 | 0 | The study focuses on the delivery of difluprednate using poly(acrylic acid) as a material component, not on the pharmacokinetics of acrylic acid itself. |
| popPK | Shen_2024 | irrelevant | 0 | 0 | The paper describes the discovery of covalent inhibitors for SARS-CoV-2 3CL protease and does not report pharmacokinetic parameters for acrylic acid. |
| popPK | Shin_2025 | irrelevant | 0 | 0 | The paper describes the discovery of an antiretroviral compound (a 2-phenyl acrylate derivative) and its mechanism of action, containing no pharmacokinetic data for acrylic acid. |
| popPK | Slor_2021 | irrelevant | 0 | 0 | The paper focuses on the synthesis and characterization of polymeric micelles using poly(acrylic acid) as a hydrophilic block, not on the pharmacokinetics of acrylic acid as a drug. |
| popPK | Staples_2000 | irrelevant | 0 | 0 | The paper reports environmental fate and aquatic toxicity data, not pharmacokinetic parameters for a biological subject. |
| popPK | Sverdrup_2001 | irrelevant | 0 | 0 | The paper reports ecotoxicity (LC50/EC50) data for microalgae, fish, and invertebrates, not pharmacokinetic parameters (CL, V, etc.) for acrylic acid. |
| popPK | Tauheed_2022 | irrelevant | 0 | 0 | The paper is an in vitro and in vivo antitrypanosomal study of plant extracts and does not report pharmacokinetic parameters for acrylic acid. |
| popPK | Tavares_2023 | irrelevant | 0 | 0 | The paper describes in vitro antimalarial activity of HDAC inhibitors and does not involve acrylic acid or any pharmacokinetic parameters. |
| popPK | Thomas_2026 | irrelevant | 0 | 0 | The paper describes a gold-based PROTAC for protein degradation in cell culture and does not report pharmacokinetic parameters for acrylic acid. |
| popPK | Tian_2025 | irrelevant | 0 | 0 | The paper is a proteomics study on covalent drug binding to cysteines and does not report any pharmacokinetic parameters for acrylic acid. |
| popPK | Tokumura_2010 | irrelevant | 0 | 0 | The study focuses on dermal irritation and cytotoxicity of acrylic acid, not pharmacokinetic parameters. |
| popPK | Trombino_2016 | irrelevant | 0 | 0 | The study focuses on the formulation of gemcitabine microspheres using acrylic acid as a chemical reagent, not on the pharmacokinetics of acrylic acid itself. |
| popPK | Venâncio_2019 | irrelevant | 0 | 0 | The paper studies the ecotoxicological effects of polymethylmethacrylate (PMMA) nanoplastics on marine organisms, not the pharmacokinetics of acrylic acid. |
| popPK | Wang_2017 | irrelevant | 0 | 0 | The paper describes a nanomedicine (PAA-Ni0.85Se NPs) for cancer imaging and therapy, not the pharmacokinetics of acrylic acid as a subject drug. |
| popPK | Wang_2021 | irrelevant | 0 | 0 | The paper investigates the acute toxicity of butyl acrylate (not acrylic acid) to marine microalgae and does not report any pharmacokinetic parameters. |
| popPK | Wilson_2024 | irrelevant | 0 | 0 | The study investigates the intestinal distribution of nanoparticle carriers using a europium tracer, not the pharmacokinetics of acrylic acid as a drug. |
| popPK | Wohl_2013 | irrelevant | 0 | 0 | The paper focuses on ribavirin and its prodrugs, not acrylic acid, and does not report pharmacokinetic parameters for acrylic acid. |
| popPK | Xerxa_2023 | irrelevant | 0 | 0 | The paper is a systematic analysis of protein kinase inhibitors and does not report pharmacokinetic parameters for acrylic acid. |
| popPK | Xu_2025 | irrelevant | 0 | 0 | The paper describes a chemical method for protein functionalization and does not report any pharmacokinetic parameters for acrylic acid. |
| popPK | Yan_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the drug β-elemene delivered via a poly(acrylic acid) carrier, not the pharmacokinetics of acrylic acid itself. |
| popPK | Yang_2013 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of cerium oxide nanoparticles, where poly(acrylic acid) is merely a surface coating material, not the subject drug. |
| popPK | Yin_2025 | irrelevant | 0 | 0 | The paper describes the synthesis and fungicidal activity of novel acrylate compounds, not the pharmacokinetics of acrylic acid. |
| popPK | Ying_2002 | irrelevant | 0 | 0 | The paper studies the inhibition of hepatitis B virus binding by polymers (including one containing acrylic acid) and does not report pharmacokinetic parameters for acrylic acid. |
| popPK | Zhang_2018 | irrelevant | 0 | 0 | The study investigates the metabolism of a ligustrazine derivative (T-CA) in rats, not the pharmacokinetics of acrylic acid. |
| popPK | Zhang_2020 | irrelevant | 0 | 0 | The paper describes antiviral inhibitors of Venezuelan Equine Encephalitis Virus and does not report pharmacokinetic parameters for acrylic acid. |
| popPK | Zhang_2021 | irrelevant | 0 | 0 | The paper describes the use of acrylic acid as a monomer for synthesizing hydrogels for dye adsorption, not as a drug for pharmacokinetic study. |
| popPK | Zheng_2017 | irrelevant | 0 | 0 | The paper studies Gd-Dots (nanoparticles) as MRI contrast agents, not the pharmacokinetics of acrylic acid itself. |
| PGx | Zheng_2024 | not_relevant | 0 | 0 | The paper investigates the microbiomics and metabolomics of raw milk preservation using CO2, and does not involve pharmacogenomics or the pharmacokinetics/pharmacodynamics of acrylic acid. |
| popPK | Zhou_2025 | irrelevant | 0 | 0 | The paper focuses on MRI contrast agents and does not report pharmacokinetic parameters for acrylic acid. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bacrylic_acid%5D&amp;body=Drug%3A%20acrylic_acid%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_acrylic_acid%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
