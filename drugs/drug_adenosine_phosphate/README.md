<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Adenosine phosphate&quot;}]"></div>

# Adenosine phosphate

- **generic name:** Adenosine phosphate
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB00131](https://go.drugbank.com/drugs/DB00131) · **PubChem:** [CID 6083](https://pubchem.ncbi.nlm.nih.gov/compound/6083)
- **molar mass:** 347.2212 g/mol (C10H14N5O7P) — DrugBank
- **groups:** approved, investigational, nutraceutical, withdrawn

## About

**Description.** Adenosine phosphate, or adenylic acid, is an adenine nucleotide containing one phosphate group esterified to the sugar moiety in the 2&#39;-, 3&#39;-, or 5&#39;-position. Adenosine phosphate was withdrawn by the FDA since it was considered neither safe nor effective for its intended uses as a vasodilator and an anti-inflammatory.[L43937]

**Indication.** For nutritional supplementation, also for treating dietary shortage or imbalance

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB00131">DrugBank DB00131</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## popPK records

_not available_

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=adenosine_phosphate).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: ACSL1 (product), ACSS2 (product), ADCY1 (product), ADK (product), AMPD1 (substrate), APRT (substrate), CREB1 (activator), DNA (component of), FBP1 (target), HINT1 (product), PDE4B (product), PDE4D (product), PRKAA1 (activator), PRKAB1 (activator), PYGL (activator).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-11 19:56 | 3:54 | 0/0/0 | 0/0/0 | 0/0/0 | 184,974/13,457 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 308 matched, 107 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Frelinger_2013.pdf` | Frelinger AL et al., Clopidogrel pharmacokinetics and pharma…, Journal of the American Col… (2013) | pgx | 8 | [10.1016/j.jacc.2012.11.040](https://doi.org/10.1016/j.jacc.2012.11.040) | [23333143](https://www.ncbi.nlm.nih.gov/pubmed/23333143) | metadata signals extractable PGX data (CYP2C19, PK/PD-context) |

<sub>queue written 2026-12-11 19:56 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Alexander_2012 | irrelevant | 0 | 0 | The paper is an in-vitro study on chloride transport in murine epithelium regarding acrolein and CFTR, containing no pharmacokinetic data for adenosine phosphate. |
| popPK | Balasubramanian_2023 | irrelevant | 0 | 0 | The study investigates the therapeutic efficacy of a polyherbal formulation for PCOS in rats and mentions adenosine monophosphate-activated protein kinase (AMPK) only as a biological marker, not as the drug adenosine phosphate for pharmacokinetic analysis. |
| popPK | Banerjee_2025 | irrelevant | 0 | 0 | The paper is a review on autophagy and Alzheimer's disease focusing on phosphodiesterase-4, with no pharmacokinetic data for adenosine phosphate. |
| popPK | Beck_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and efficacy of the PDE10A inhibitor MR1916, not adenosine phosphate. |
| popPK | Bejaoui_2015 | irrelevant | 0 | 0 | The study investigates carbonic anhydrase in liver preservation and mentions AMPK only as a signaling molecule in Western blots, containing no pharmacokinetic parameters for adenosine phosphate. |
| popPK | Breslau_1980 | irrelevant | 0 | 0 | The study measures urinary clearance of phosphate and cAMP in patients with pseudohypoparathyroidism, not pharmacokinetic parameters (CL, V, t1/2) for the drug adenosine_phosphate. |
| popPK | Carty_2024 | irrelevant | 0 | 0 | The study investigates the role of mitochondrial electron transport and AMPK in aquaporin 2 regulation, not the pharmacokinetics of adenosine phosphate. |
| popPK | Chandrashekar_2023 | irrelevant | 0 | 0 | The paper is a review of alcohol's effects on Alzheimer's disease in mice and does not contain any pharmacokinetic parameters for adenosine phosphate. |
| popPK | Chiang_2022 | irrelevant | 0 | 0 | The paper investigates the immunological effects of Resolvin T-series on neutrophil extracellular traps and does not report pharmacokinetic parameters for adenosine phosphate. |
| popPK | Cholewa_2012 | irrelevant | 0 | 0 | The paper is a review of cellular mechanisms in cystic fibrosis and does not report pharmacokinetic parameters for adenosine phosphate (it discusses AMPK, a different molecule). |
| popPK | Christodoulou_2025 | irrelevant | 0 | 0 | The paper is a review of hemp oils and antioxidants in cancer, with no mention of adenosine phosphate or its pharmacokinetics. |
| popPK | Clark_2021 | irrelevant | 0 | 0 | This is a review article focusing on the role of metabolic regulators (sirtuins, AMPK, PGC1α) in kidney disease, with no pharmacokinetic data or quantitative disposition parameters for adenosine phosphate. |
| popPK | Conner_2013 | irrelevant | 0 | 0 | The paper investigates the mechanism of CFTR activation by H2O2 and prostaglandins, not the pharmacokinetics of adenosine phosphate. |
| popPK | Darakjian_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of caffeine, not adenosine phosphate (ATP). |
| popPK | Desai_2022 | irrelevant | 0 | 0 | The study characterizes the pharmacokinetics of SBI-0206965, not adenosine phosphate. |
| popPK | EFSA_2023 | irrelevant | 0 | 0 | The paper concerns the toxicological risk assessment of bisphenol A (BPA), not the pharmacokinetics of adenosine phosphate. |
| popPK | Engin_2024 | irrelevant | 0 | 0 | The paper discusses adiponectin resistance in obesity and does not mention adenosine phosphate or its pharmacokinetics. |
| PGx | Frelinger_2013 | not_relevant | 0 | 0 | The paper discusses pharmacokinetics and pharmacodynamics of clopidogrel, not adenosine_phosphate. |
| popPK | Getz_2020 | irrelevant | 0 | 0 | The paper discusses cAMP signaling mechanisms and GIV/Girdin modulators, not the pharmacokinetics of the drug adenosine phosphate. |
| popPK | Ghasemian_2019 | irrelevant | 0 | 0 | This is a review on herbal medicine for Helicobacter pylori and contains no pharmacokinetic data for adenosine phosphate. |
| popPK | Giam_2021 | irrelevant | 0 | 0 | The paper is a review on immunometabolism in bronchiectasis and does not contain pharmacokinetic data for adenosine phosphate. |
| popPK | Grummer_1988 | irrelevant | 0 | 0 | The paper is a review of lipoprotein cholesterol metabolism and ovarian function, unrelated to the pharmacokinetics of adenosine phosphate. |
| popPK | He_2020 | irrelevant | 0 | 0 | The paper is a review of ubiquitin ligases in lung disorders and does not study adenosine phosphate pharmacokinetics. |
| popPK | Herman_1994 | irrelevant | 0 | 0 | The study focuses on middle ear epithelial cell transport and prostaglandin E2, not the pharmacokinetics of adenosine phosphate. |
| popPK | Holst_1994 | irrelevant | 0 | 0 | The paper discusses the pharmacology of glucagon-like peptide 1 (GLP-1) and its effect on glucose metabolism, not the pharmacokinetics of adenosine phosphate. |
| popPK | Hortle_2016 | irrelevant | 0 | 0 | The paper describes a genetic mutation affecting adenosine monophosphate deaminase 3 and erythrocyte lifespan, not the pharmacokinetic parameters of adenosine phosphate as a drug. |
| popPK | Hyttinen_2011 | irrelevant | 0 | 0 | The paper is a review of the AMPK-mTOR signaling pathway in age-related macular degeneration and does not report pharmacokinetic parameters for adenosine phosphate. |
| popPK | Jakobsen_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the antibody Sym024, not adenosine phosphate, and provides no PK parameters for adenosine phosphate. |
| popPK | Jannat_2026 | irrelevant | 0 | 0 | The paper is a review on Parkinson's disease and alpha-synuclein clearance, containing no pharmacokinetic data for adenosine phosphate. |
| popPK | Jiang_2024 | irrelevant | 0 | 0 | The paper focuses on oxaliplatin and STING agonists in nanomedicine, with no pharmacokinetic data reported for adenosine phosphate. |
| popPK | Joskova_2020 | irrelevant | 0 | 0 | The paper is a review regarding phosphodiesterase inhibitors and ciliary function, containing no pharmacokinetic data for adenosine phosphate. |
| popPK | Joskova_2025 | irrelevant | 0 | 0 | The paper is a review on ciliary beat frequency in COPD and does not report pharmacokinetic parameters for adenosine phosphate. |
| popPK | Kailasam_2025 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of Apremilast in rat models, not adenosine_phosphate. |
| popPK | Kitagawa_2026 | irrelevant | 0 | 0 | The study focuses on the neuroprotective effects of dibucaine on alpha-synuclein in Parkinson's disease models and contains no pharmacokinetic data for adenosine phosphate. |
| popPK | Knowles_1995 | irrelevant | 0 | 0 | The paper is a review of pharmacologic treatments for cystic fibrosis involving amiloride and UTP; it does not report pharmacokinetic parameters for adenosine_phosphate. |
| popPK | Koch_1976 | irrelevant | 0 | 0 | The paper studies the effects of 13-nle-motilin on gastric blood flow in dogs and mentions adenosine monophosphate as a measure of cAMP, but does not report pharmacokinetic parameters for adenosine phosphate. |
| popPK | Koyama_2026 | irrelevant | 0 | 0 | The paper is a review of plant-derived natural products for dementia and does not report pharmacokinetic parameters for adenosine_phosphate. |
| popPK | Krishna_2021 | irrelevant | 0 | 0 | The paper is a neurological study on PPAR-γ activation in rabbits and humans, focusing on myelination and inflammation, with no pharmacokinetic analysis of adenosine_phosphate. |
| popPK | Kuramoto_2020 | irrelevant | 0 | 0 | The study focuses on an AMPK activator (ASP4132), not the pharmacokinetics of the drug adenosine phosphate itself. |
| popPK | Lah_2000 | irrelevant | 0 | 0 | The paper discusses adrenomedullin, a different drug, and does not report pharmacokinetic parameters for adenosine phosphate. |
| popPK | Lee_2019 | irrelevant | 0 | 0 | The paper focuses on sulfonamide-based inhibitors of Biotin Protein Ligase and does not report pharmacokinetic parameters for adenosine phosphate. |
| popPK | Lee_2024 | irrelevant | 0 | 0 | The paper focuses on synthetic polypeptides for immune stimulation and does not report pharmacokinetic parameters for adenosine phosphate. |
| popPK | Li_2022 | irrelevant | 0 | 0 | The paper describes cancer immunotherapy using cGAMP nanocomplexes and is not a pharmacokinetic study of adenosine phosphate. |
| popPK | Li_2023 | irrelevant | 0 | 0 | The paper studies the immunometabolic effects of Resolvin D1 on microglia, mentioning adenosine 5'-monophosphate (AMP) only in the context of AMPK activation, without reporting any pharmacokinetic parameters for adenosine phosphate. |
| popPK | Libber_1986 | irrelevant | 0 | 0 | The study focuses on the antidiuretic effects of prostaglandin synthetase inhibitors (ibuprofen and indomethacin) in nephrogenic diabetes insipidus, not the pharmacokinetics of adenosine phosphate. |
| popPK | Lindqvist_2018 | irrelevant | 0 | 0 | The paper focuses on cell biology mechanisms of autophagy and apoptosis, not pharmacokinetics of adenosine phosphate. |
| popPK | Logrip_2014 | irrelevant | 0 | 0 | The paper studies the pharmacological effects of a PDE10A inhibitor (TP-10) on alcohol self-administration in rats and is not a pharmacokinetic study of adenosine phosphate. |
| popPK | Lupo_2022 | irrelevant | 0 | 0 | The paper studies berberine, not adenosine phosphate; the mention of 5'-adenosine monophosphate (AMP) is a molecular target (AMPK) and not a pharmacokinetic subject. |
| popPK | Mandatori_2023 | irrelevant | 0 | 0 | The paper is an immunology study focusing on T-cell metabolism and does not report any pharmacokinetic parameters for adenosine phosphate. |
| popPK | Marcet_2006 | irrelevant | 0 | 0 | This is a review article discussing the mechanistic relationship between CFTR and nucleotides in cystic fibrosis, with no quantitative pharmacokinetic parameters for adenosine phosphate. |
| popPK | Martínez-Colón_2018 | irrelevant | 0 | 0 | The study focuses on the mechanism of PGE2-mediated lung injury in a murine BMT model and does not report pharmacokinetic parameters for adenosine phosphate. |
| popPK | Matthay_2002 | irrelevant | 0 | 0 | The paper discusses alveolar fluid clearance in ARDS patients and mentions cAMP agonists, but does not report pharmacokinetic parameters for adenosine phosphate. |
| popPK | Mayer_2013 | irrelevant | 0 | 0 | The study is a mechanistic investigation of autophagy and inflammation in cystic fibrosis cells, with no pharmacokinetic data for adenosine phosphate. |
| popPK | Nakagawa_2022 | irrelevant | 0 | 0 | The paper discusses CREBH regulation of lipid metabolism and does not report pharmacokinetic parameters for adenosine phosphate. |
| popPK | Oliveira_2004 | irrelevant | 0 | 0 | The paper investigates muscle glucose uptake and insulin signaling mechanisms in rats; it does not report pharmacokinetic parameters for adenosine phosphate. |
| popPK | Packer_2020 | irrelevant | 0 | 0 | The paper is a mechanistic review of SGLT2 inhibitors and kidney pathophysiology, not a pharmacokinetic study of adenosine phosphate. |
| popPK | Packer_2020_2 | irrelevant | 0 | 0 | The paper is a review of cardioprotective mechanisms of SGLT2 inhibitors and does not report any pharmacokinetic parameters for adenosine phosphate. |
| popPK | Pannu_2019 | irrelevant | 0 | 0 | The paper is a review of resveratrol, a different compound, and does not report pharmacokinetic parameters for adenosine phosphate. |
| popPK | Peng_2025 | irrelevant | 0 | 0 | The paper is a review of polymer nanomaterials for the cGAS-STING pathway and does not report pharmacokinetic parameters for adenosine phosphate. |
| popPK | Rabe_2011 | irrelevant | 0 | 0 | The paper is a review of roflumilast (a PDE4 inhibitor) for COPD, not a PK study of adenosine phosphate, and contains no quantitative PK parameters for the subject drug. |
| popPK | Santus_2019 | irrelevant | 0 | 0 | The paper is a narrative review on mechanical stress in COPD and does not report pharmacokinetic parameters for adenosine phosphate. |
| popPK | Saxena_2019 | irrelevant | 0 | 0 | The paper is a review of mitochondrial dysfunction and mechanisms in diabetic nephropathy, containing no pharmacokinetic data for adenosine phosphate. |
| popPK | Scholtholt_1988 | irrelevant | 0 | 0 | The paper is a review of the pharmacology of roxatidine acetate, not a study on the pharmacokinetics of adenosine phosphate (which is only mentioned as a compound used in vitro to stimulate acid secretion). |
| popPK | Shae_2019 | irrelevant | 0 | 0 | The paper focuses on STING agonists (cGAMP) and immunotherapy, not the pharmacokinetics of adenosine phosphate. |
| popPK | Shah_2017 | irrelevant | 0 | 0 | The paper is a review of the AMPK pathway in neurodegenerative diseases and does not report pharmacokinetic parameters for adenosine phosphate. |
| popPK | Shaw_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of pyridine diamide AMPK activator analogues, not the drug adenosine phosphate itself. |
| popPK | Shen_2025 | irrelevant | 0 | 0 | The paper investigates TRPM2 deficiency and macrophage polarization in sepsis, and does not contain any pharmacokinetic data for adenosine phosphate. |
| popPK | Shestakova_2020 | irrelevant | 0 | 0 | The study investigates Prostanit, and while adenosine-phosphate is observed as a metabolite/analyte, it is not the subject drug for PK parameter estimation. |
| popPK | Siegel_1984 | irrelevant | 1 | 1 | The study measures urinary excretion of cyclic 3',5'-adenosine monophosphate (cAMP), which is a distinct intracellular second messenger, not the drug adenosine phosphate (adenosine triphosphate/diphosphate), and does not report compartmental pharmacokinetic parameters for the target drug. |
| popPK | Singh_2019 | irrelevant | 0 | 0 | The paper is a review of resveratrol, a different drug, and does not report pharmacokinetic parameters for adenosine phosphate. |
| popPK | Sobiak_2022 | irrelevant | 0 | 0 | The study focuses on mycophenolate mofetil pharmacokinetics and inosine monophosphate dehydrogenase activity, not the pharmacokinetics of adenosine phosphate. |
| popPK | Sullere_2023 | irrelevant | 0 | 0 | The study investigates cholinergic signaling for pain relief in a preclinical model and does not report pharmacokinetic parameters for adenosine_phosphate. |
| popPK | Takagi_1992 | irrelevant | 0 | 0 | The study focuses on xanthine derivatives (theophylline, enprofylline, etc.), not adenosine phosphate. |
| popPK | Tan_2023 | irrelevant | 0 | 0 | The paper is a review of FGF21 in cardiovascular and metabolic diseases and does not report pharmacokinetic parameters for adenosine phosphate. |
| popPK | Tang_2021 | irrelevant | 0 | 0 | The paper is a review of Chinese medicines for diabetic nephropathy and does not report pharmacokinetic parameters for adenosine_phosphate. |
| popPK | Thammavongsa_2009 | irrelevant | 0 | 0 | The paper describes a bacterial virulence mechanism involving adenosine synthesis for immune evasion, not the pharmacokinetics of adenosine phosphate. |
| popPK | Theron_2013 | irrelevant | 0 | 0 | The paper is a review of the anti-inflammatory mechanisms of β2-agonists and does not report pharmacokinetic parameters for adenosine phosphate. |
| popPK | Tian_2024 | irrelevant | 0 | 0 | The paper studies a manganese-arsenic nanomedicine for cancer therapy and does not report pharmacokinetic parameters for adenosine phosphate. |
| popPK | Trahtemberg_2017 | irrelevant | 0 | 0 | The paper is a review on immune homeostasis and apoptotic cell clearance, mentioning adenosine monophosphate only as a biological signaling molecule, not as a subject for pharmacokinetic parameter estimation. |
| popPK | Tripathi_2022 | irrelevant | 0 | 0 | The paper is a review of piperine's pharmacological properties and contains no pharmacokinetic data for adenosine phosphate. |
| popPK | Tshimbombu_2026 | irrelevant | 0 | 0 | The paper is a review of autophagy in Alzheimer's disease and does not study the pharmacokinetics of adenosine phosphate. |
| popPK | Urivetzky_1990 | irrelevant | 0 | 0 | The paper is a clinical study on calcium stone patients and uses cyclic adenosine monophosphate (cAMP) as a diagnostic biomarker, not a pharmacokinetic study of adenosine phosphate. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | The paper is a review of Urolithin A in sports nutrition and does not report pharmacokinetic parameters for adenosine phosphate. |
| popPK | Wu_2018 | irrelevant | 0 | 0 | The paper is a review of phosphodiesterase inhibitors for Alzheimer's disease and does not report specific quantitative pharmacokinetic parameters for adenosine phosphate (adenosine triphosphate/adenosine). |
| popPK | Wu_2025 | irrelevant | 0 | 0 | The paper is a review of Plasmodium immune escape mechanisms and does not report any pharmacokinetic parameters for adenosine phosphate. |
| popPK | Wu_2026 | irrelevant | 0 | 0 | The paper is a review of acupuncture mechanisms in Parkinson's disease and does not report pharmacokinetic parameters for adenosine phosphate. |
| popPK | Yang_2025 | irrelevant | 0 | 0 | The paper describes a material science study on microneedles for wound healing; it mentions adenosine triphosphate (ATP) only as a cellular metabolic product, not as a drug subject to pharmacokinetic analysis. |
| popPK | Yang_2025_2 | irrelevant | 0 | 0 | The study investigates the pharmacological mechanism of Manshenkang granules on renal fibrosis and does not report pharmacokinetic parameters for adenosine phosphate. |
| popPK | Yao_2024 | irrelevant | 0 | 0 | The paper focuses on Prussian Blue nanoparticles for cancer therapy and does not report pharmacokinetic parameters for adenosine phosphate. |
| popPK | Yu_1990 | irrelevant | 0 | 0 | The study focuses on organ preservation efficacy in rats, and while phosphate buffer is listed as a component, no pharmacokinetic parameters are reported. |
| popPK | Yu_2026 | irrelevant | 0 | 0 | The paper focuses on the delivery of LL37 peptides and probiotics for IBD treatment, and adenosine monophosphate is only mentioned as part of the AMPK signaling pathway, not as a subject drug for PK analysis. |
| popPK | Zhan_2022 | irrelevant | 0 | 0 | The paper is a preclinical immunotherapy study on nano-agonists for cancer treatment and does not report pharmacokinetic parameters for adenosine phosphate. |
| popPK | Zhang_2019 | irrelevant | 0 | 0 | The paper studies the mechanism of the P2Y13 receptor in viral defense, not the pharmacokinetic parameters (clearance, volume, half-life) of adenosine phosphate or its derivatives. |
| popPK | Zhang_2021 | irrelevant | 0 | 0 | The paper is a review regarding autophagy targets and small-molecule compounds for Parkinson's disease, with no mention of adenosine_phosphate pharmacokinetics or quantitative disposition parameters. |
| popPK | Zhang_2025 | irrelevant | 0 | 0 | The study focuses on the mechanism of action of a traditional Chinese medicine formula (QGJZF) in MAFLD, mentioning adenosine monophosphate (AMP) only as part of the enzyme name (AMPK), not as the subject drug for pharmacokinetic analysis. |
| popPK | Zhou_2023 | irrelevant | 0 | 0 | The paper focuses on mRNA cancer immunotherapy and nanovaccine design, with no mention of adenosine_phosphate pharmacokinetics or quantitative disposition parameters. |
| popPK | Zhou_2023_2 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and pharmacology of an anti-CD73 antibody (IBI325), not the pharmacokinetics of adenosine phosphate itself. |
| popPK | Zhu_2020 | irrelevant | 0 | 0 | The paper is a review on lysosomal quality control and cell fate, with no pharmacokinetic data or disposition parameters for adenosine phosphate. |
| popPK | de_2020 | irrelevant | 0 | 0 | The paper is a review on fibrocytes and wound healing, with no pharmacokinetic data for adenosine_phosphate. |
| popPK | van_2011 | irrelevant | 0 | 0 | The paper discusses FBPase inhibitors for diabetes; adenosine monophosphate is only mentioned as a structural starting point, not as a subject drug for PK characterization. |
| popPK | von_2011 | irrelevant | 0 | 0 | The paper is a review of pharmacogenomics of beta-adrenergic receptors and does not report pharmacokinetic parameters for adenosine phosphate. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Badenosine_phosphate%5D&amp;body=Drug%3A%20adenosine_phosphate%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_adenosine_phosphate%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
