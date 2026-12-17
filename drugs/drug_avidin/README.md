<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Avidin&quot;}]"></div>

# Avidin

- **generic name:** Avidin
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15228](https://go.drugbank.com/drugs/DB15228) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Avidin">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [De_2003_fluorescence](drugs/drug_avidin/pd_De_2003_fluorescence.md) | fluorescence ← avidin · direct sigmoid Emax (Hill) effect | — | De Bank PA et al., Surface engineering of living myoblasts…, Biotechnology and bioengine… (2003) | [10.1002/bit.10525](https://doi.org/10.1002/bit.10525) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 08:06 | 19:45 | 0/0/0 | 1/0/0 | 0/0/0 | 545,931/31,103 | einfracz / qwen3.8-27b | 7 | 1/6 | 7/0 | 0 |

## Coverage

- **PubMed hits:** 279 matched, 210 returned
- **screened:** 5  ·  **relevant:** 3
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_10 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Kang_1995.pdf` | Kang YS et al., Pharmacokinetics of [3H]biotin bound to…, Journal of drug targeting (1995) | popPK | 9 | [10.3109/10611869509059215](https://doi.org/10.3109/10611869509059215) | [7496729](https://pubmed.ncbi.nlm.nih.gov/7496729) | The abstract reports specific quantitative plasma clearance values (0.41 and 17 mL/min/kg) for avidin and its analogues. |
| `Bajpayee_2014.pdf` | Bajpayee AG et al., Electrostatic interactions enable rapid…, Journal of orthopaedic rese… (2014) | popPK | 8 | [10.1002/jor.22630](https://doi.org/10.1002/jor.22630) | [24753019](https://pubmed.ncbi.nlm.nih.gov/24753019) | The study reports quantitative disposition parameters (half-life of 29 h, penetration time) for avidin in rat knee joints, though full compartmental PK values (CL, V) are not explicitly listed. |
| `Rosebrough_1993_2.pdf` | Rosebrough SF, Pharmacokinetics and biodistribution of…, Nuclear medicine and biology (1993) | popPK | 8 | [10.1016/0969-8051(93)90037-u](https://doi.org/10.1016/0969-8051(93)90037-u) | [8358353](https://pubmed.ncbi.nlm.nih.gov/8358353) | The study reports in vivo pharmacokinetics of avidin in rabbits and dogs, but the provided evidence contains only qualitative descriptions without specific numeric parameter values. |
| `Rosebrough_1996_2.pdf` | Rosebrough SF et al., Biochemical modification of streptavidi…, Journal of nuclear medicine… (1996) | popPK | 8 |  | [8708779](https://pubmed.ncbi.nlm.nih.gov/8708779) | The study reports in vivo pharmacokinetic analysis of avidin in rabbits, but the specific numeric parameter values (clearance, volume, etc.) are not present in the provided evidence. |
| `Huml_2020.pdf` | Huml L et al., Stanazolol derived ELISA as a sensitive…, Steroids (2020) | pd | 4 | [10.1016/j.steroids.2019.108550](https://doi.org/10.1016/j.steroids.2019.108550) | [31812623](https://www.ncbi.nlm.nih.gov/pubmed/31812623) | metadata signals extractable PD data (IC50) |
| `Lin_1990.pdf` | Lin RC et al., Protein-acetaldehyde adducts in serum o…, Alcoholism, clinical and ex… (1990) | pd | 4 | [10.1111/j.1530-0277.1990.tb00501.x](https://doi.org/10.1111/j.1530-0277.1990.tb00501.x) | [2378429](https://www.ncbi.nlm.nih.gov/pubmed/2378429) | metadata signals extractable PD data (EC50) |
| `Lu_2015.pdf` | Lu C et al., Magnetic-nanobead-based competitive enz…, Analytical and bioanalytica… (2015) | pd | 4 | [10.1007/s00216-015-8632-3](https://doi.org/10.1007/s00216-015-8632-3) | [25855149](https://www.ncbi.nlm.nih.gov/pubmed/25855149) | metadata signals extractable PD data (concentrationeffect) |
| `Luebke_1993.pdf` | Luebke JI et al., Inhibitory action of muscarinic agonist…, Journal of neurophysiology (1993) | pd | 4 | [10.1152/jn.1993.70.5.2128](https://doi.org/10.1152/jn.1993.70.5.2128) | [8294974](https://www.ncbi.nlm.nih.gov/pubmed/8294974) | metadata signals extractable PD data (IC50) |
| `Zhang_2009.pdf` | Zhang H et al., Facile detection of proteins on a solid…, Talanta (2009) | pgx | 7 | [10.1016/j.talanta.2009.04.056](https://doi.org/10.1016/j.talanta.2009.04.056) | [19576433](https://www.ncbi.nlm.nih.gov/pubmed/19576433) | metadata signals extractable PGX data (CYP2E1, PK/PD-context) |
| `Liu_2013.pdf` | Liu G et al., Single-nucleotide polymorphism genotypi…, Biosensors & bioelectronics (2013) | pgx | 5 | [10.1016/j.bios.2012.11.005](https://doi.org/10.1016/j.bios.2012.11.005) | [23247054](https://www.ncbi.nlm.nih.gov/pubmed/23247054) | metadata signals extractable PGX data (CYP2C19) |

<sub>queue written 2026-12-15 08:02 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdelfatah_2019 | irrelevant | 0 | 0 | The paper describes MCC1019, a PLK1 inhibitor, and does not mention avidin or report any pharmacokinetic parameters for it. |
| popPK | Alame_2015 | irrelevant | 0 | 0 | The study focuses on the pharmacological effects of the anticoagulant EP217609, using avidin only as a neutralizing agent rather than as the subject of pharmacokinetic analysis. |
| popPK | Albadry_2024 | irrelevant | 0 | 0 | The paper investigates liver lobular geometry and CYP zonation in four species and does not report any pharmacokinetic parameters for avidin. |
| popPK | Angelotti_1991 | irrelevant | 0 | 0 | The study focuses on the synthesis and biological activity of biotinylated GM-CSF analogues, using avidin only as a detection reagent (fluorescein-conjugated avidin) rather than as the subject drug for pharmacokinetic analysis. |
| popPK | Arslan_2002 | irrelevant | 0 | 0 | The paper is an in-vitro study on adenosine receptors in PC12 cells where avidin is used only as a reagent for pull-down assays, not as the subject drug for pharmacokinetic analysis. |
| popPK | Bagutti_1993 | irrelevant | 0 | 0 | The paper describes the synthesis and binding properties of a biotinylated ACTH derivative, not the pharmacokinetics of avidin. |
| popPK | Bigini_2014 | irrelevant | 2 | 0 | The study focuses on a nanoassembly formulation (ANANAS) rather than the pharmacokinetics of the parent drug avidin itself, and no quantitative PK parameters (CL, V, etc.) are provided in the evidence. |
| popPK | Bolzati_2007 | irrelevant | 0 | 0 | The study focuses on the synthesis and biodistribution of Tc-99m radiopharmaceuticals using avidin as a binding target, not on the pharmacokinetic parameters of avidin itself. |
| popPK | Broni_2026 | irrelevant | 0 | 0 | The paper is a review on nanomedicine for colorectal cancer and does not mention avidin or report any pharmacokinetic parameters. |
| popPK | Carter_1988 | irrelevant | 0 | 0 | The paper is an immunology study using avidin as a cross-linking reagent, not a pharmacokinetic study of avidin. |
| popPK | Chen_1992 | irrelevant | 0 | 0 | The paper describes an in-vitro binding assay where avidin is used as a reagent (avidin-HRP) for detection, not as the subject drug for pharmacokinetic analysis. |
| popPK | Cheng_2024 | irrelevant | 0 | 0 | Avidin is used only as a tool in pull-down assays to identify the target of the drug BH10, not as the subject of pharmacokinetic study. |
| popPK | Cremonesi_1999 | irrelevant | 2 | 0 | The study reports pharmacokinetics for radiolabeled biotin (the third step of the pretargeting system), not for avidin itself, which is only a co-administered binding agent in the protocol. |
| popPK | Cremonesi_2000 | irrelevant | 2 | 0 | The paper discusses dosimetry of 90Y-biotin (which binds avidin) in a pretargeting context, but does not report quantitative PK parameters (CL, V, etc.) for avidin itself as the subject drug. |
| popPK | Dahinden_2005 | irrelevant | 0 | 0 | The paper is a biochemical study of oxaloacetate decarboxylase in bacteria, where avidin is used only as a purification tool (affinity chromatography), not as the subject drug for pharmacokinetic analysis. |
| popPK | Das_2009 | irrelevant | 0 | 0 | The paper is an in-vitro pharmacological study of P2Y14 receptor agonists (dendrimer-nucleotide conjugates) and does not report pharmacokinetic parameters for avidin, which is only mentioned as a binding partner for biotin. |
| popPK | De_2003 | irrelevant | 0 | 0 | The study is an in vitro cell biology experiment using avidin as a reagent for cell surface engineering, not a pharmacokinetic study of avidin disposition. |
| PGx | De_2010 | not_relevant | 0 | 0 | The paper describes a chemical modification of avidin (AvidinOX) to improve tissue retention, not a pharmacogenomic effect of a gene variant on avidin's PK/PD. |
| popPK | Deluce_2026 | irrelevant | 0 | 0 | The paper describes an immunotherapy (Fc-T54) targeting Fc gamma receptors and does not report pharmacokinetic parameters for the drug avidin. |
| popPK | Deng_2023 | irrelevant | 0 | 0 | The paper uses the biotin-avidin system as a delivery mechanism for exosomes and does not report pharmacokinetic parameters for avidin itself. |
| PGx | Dhaini_2003 | not_relevant | 0 | 0 | The paper investigates CYP3A4/5 expression as a biomarker for osteosarcoma prognosis and does not report pharmacokinetic or pharmacodynamic parameters for the drug avidin. |
| popPK | Dong_2016 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of a radiolabeled biotin probe (99mTc-HYNIC-lys(Cy5.5)-PEG4-biotin) in a pretargeting system, not the disposition parameters of avidin itself. |
| popPK | Dou_2014 | irrelevant | 2 | 1 | The study uses avidin as a clearing agent for a biotinylated antibody in mice and reports clearance efficiency percentages for the antibody, but does not provide quantitative pharmacokinetic parameters (CL, V, t1/2) for avidin itself. |
| popPK | Dou_2015 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of a biotinylated antibody (the subject drug) and uses avidin as a clearance agent, rather than measuring the pharmacokinetic parameters of avidin itself. |
| popPK | Elorette_2024 | irrelevant | 0 | 0 | The paper is a neuroscience study on fMRI functional connectivity in macaques and does not involve the drug avidin or any pharmacokinetic analysis. |
| popPK | Feltus_1997 | irrelevant | 0 | 0 | The paper describes an in-vitro binding assay for biotin using immobilized avidin and does not report any pharmacokinetic parameters for avidin. |
| popPK | Ferrell_2024 | irrelevant | 0 | 0 | The paper studies niacin metabolites and cardiovascular disease, not the pharmacokinetics of avidin. |
| popPK | Ferro-Flores_1999 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of a radiolabeled biotin complex (Sm-DTPA-bis-biotin), not the drug avidin itself. |
| popPK | Ferro-Flores_2003 | irrelevant | 0 | 0 | The study focuses on the synthesis and stability of a radiolabeled biotin compound, using avidin only as a binding partner in in vitro assays, and does not report pharmacokinetic parameters for avidin itself. |
| PGx | Fetsch_2006 | not_relevant | 0 | 0 | The paper describes the tissue localization of the ABCG2 transporter using avidin-biotin staining as a method, but does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of avidin itself. |
| popPK | Fornal_2026 | irrelevant | 0 | 0 | The paper investigates the structural and biological properties of metal-benzimidazole complexes, not the pharmacokinetics of avidin. |
| popPK | Frampas_2013 | irrelevant | 0 | 0 | The paper is a review of radioimmunotherapy techniques where avidin is mentioned only as a component of pretargeting strategies, not as a subject drug for PK parameter extraction. |
| popPK | Frost_2011 | irrelevant | 2 | 0 | The study focuses on the biodistribution and dosimetry of avidin-conjugated antibodies and radiolabeled lysine for radioimmunotherapy in mice, rather than reporting quantitative pharmacokinetic parameters (CL, V, ka) for avidin itself. |
| PGx | Gatalica_1997 | not_relevant | 0 | 0 | The paper discusses immunohistochemical analysis of breast lesions and uses avidin-biotin as a detection reagent, not as a drug subject to pharmacogenomic analysis. |
| popPK | Geary_1985 | irrelevant | 0 | 0 | The paper is an in-vitro study on Plasmodium falciparum where avidin is used as a negative control to test biotin inactivation, not as a subject drug for pharmacokinetic analysis. |
| popPK | Goodwin_1998 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of biotin-chelate conjugates and streptavidin in mice, not the disposition parameters of avidin itself. |
| popPK | Grouzmann_1994 | irrelevant | 0 | 0 | The paper is an immunohistochemistry study on neuropeptide Y localization in human renal tissue, where avidin is used only as a reagent in the avidin-biotin technique, not as the subject drug for PK analysis. |
| popPK | Gu_2021 | irrelevant | 0 | 0 | The study focuses on the biodistribution and therapeutic efficacy of a radioimmunotherapy strategy using avidin as a binding agent, not on the pharmacokinetic parameters (CL, V, etc.) of avidin itself. |
| popPK | Guo_1992 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cytotoxin 14 (a snake venom protein), using avidin only as a detection reagent in the ELISA assay, not as the subject drug. |
| popPK | Guo_1993 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cobra venom cytotoxin, using avidin only as a reagent in the ELISA assay, not as the subject drug. |
| popPK | Hall_1994 | irrelevant | 0 | 0 | The study investigates the binding and clearance of calcitonin by avian osteoclasts using avidin only as a fluorescent label, not as the subject drug for PK analysis. |
| popPK | Hama_2007 | irrelevant | 0 | 0 | Avidin is used as a "chase" agent to demonstrate the binding of biotinylated BSA, not as the subject drug for which quantitative PK parameters (CL, V, etc.) are reported. |
| popPK | Han_2021 | irrelevant | 0 | 0 | The paper describes a chemiluminescence immunoassay for detecting quinolone antibiotics in milk, where avidin/streptavidin is used as a reagent for signal amplification, not as the subject of pharmacokinetic study. |
| popPK | He_2004 | irrelevant | 0 | 0 | The study focuses on a pretargeting imaging concept using MORFs and antibodies in mice, not the pharmacokinetic parameters of avidin. |
| popPK | He_2020 | irrelevant | 0 | 0 | The paper describes a drug delivery mechanism using avidin as a carrier in cartilage explants, not a pharmacokinetic study of avidin's disposition parameters. |
| popPK | Herrmann_1992 | irrelevant | 0 | 0 | The paper describes an immunoassay for IgG antibodies to Haemophilus influenzae type b, where avidin is used only as a reagent (avidin-peroxidase) and not as the subject drug for pharmacokinetic analysis. |
| popPK | Hu_2026 | irrelevant | 0 | 0 | The paper is a review of machine learning-enhanced PBPK models for nanocarriers and does not report pharmacokinetic parameters for the drug avidin. |
| popPK | Huang_2008 | irrelevant | 0 | 0 | The paper is a review on liposome-based drug delivery systems and mentions avidin only as a component for biotin-avidin binding in liposome preparation, without reporting any pharmacokinetic parameters for avidin itself. |
| popPK | Hugues_1992 | irrelevant | 0 | 0 | The paper describes the purification of receptors using avidin as a stationary phase in affinity chromatography, not the pharmacokinetics of avidin. |
| popPK | Huml_2020 | irrelevant | 0 | 0 | The paper describes the development of an ELISA assay where avidin is used as a coating reagent (diagnostic tool), not as the subject drug for pharmacokinetic analysis. |
| popPK | Hytönen_2003 | irrelevant | 0 | 0 | The paper focuses on the structural, biotin-binding, and immunological characterization of poultry avidins, with no quantitative pharmacokinetic parameters (CL, V, t1/2) reported. |
| popPK | Islam_1994 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of biotinylated HIV-1 protease inhibitors, using avidin only as a binding protein for a complex, not as the subject drug for PK parameter extraction. |
| popPK | Jeong_2000 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of an A beta1-40 peptide radiopharmaceutical using avidin-biotin technology as a delivery vector, rather than measuring the disposition parameters of avidin itself. |
| popPK | Jeong_2026 | irrelevant | 0 | 0 | The paper focuses on NSD2 inhibitors for cancer treatment and does not mention avidin or its pharmacokinetics. |
| popPK | Kada_1999 | irrelevant | 0 | 0 | The paper describes an in vitro assay method for measuring avidin concentration using fluorescence quenching, not a pharmacokinetic study of avidin as a drug. |
| popPK | Kang_1994 | irrelevant | 2 | 0 | The study focuses on the pharmacokinetics of a cHSA-avidin conjugate for brain delivery, not the disposition parameters of avidin itself, and no specific numeric PK values for avidin are provided in the evidence. |
| popPK | Kang_1994_2 | irrelevant | 2 | 1 | The study focuses on the pharmacokinetics of a biotin-avidin-antibody conjugate for brain delivery, not the disposition parameters (CL, V, etc.) of avidin itself as a standalone drug. |
| popPK | Kang_1994_3 | irrelevant | 2 | 0 | The study focuses on the delivery of a biotin-avidin conjugate to the brain and reports qualitative effects on clearance and AUC, but does not provide specific quantitative PK parameters (CL, V, t1/2) for avidin itself in the evidence. |
| popPK | Kang_1995_2 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for a biotinylated oligodeoxynucleotide (PO-ODN) and its conjugate, not for avidin itself, which serves only as a delivery vector component. |
| popPK | Khadke_2019 | irrelevant | 0 | 0 | The paper focuses on liposome formulation and lymphatic targeting, using avidin only as a binding agent for retention, not as the subject of pharmacokinetic analysis. |
| popPK | Kilemade_2002 | irrelevant | 0 | 0 | The paper is an ecotoxicology study on rainbow trout using avidin only as a reagent in the avidin-biotin complex (ABC) method for immunocytochemistry, not as a subject drug for pharmacokinetic analysis. |
| popPK | Kim_2026 | irrelevant | 0 | 0 | The paper studies the therapeutic effects of recombinant ADAMTS-1 on muscle regeneration in mice and is unrelated to the pharmacokinetics of avidin. |
| popPK | Kirschbrown_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of pertuzumab, not avidin. |
| popPK | Kjellström_1989 | irrelevant | 0 | 0 | The paper describes an in-vitro assay method for measuring biotin using avidin as a binding reagent, not a pharmacokinetic study of avidin. |
| popPK | Klibanov_1988 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of a radiolabeled monoclonal antibody (9B9), using avidin only as a co-administered agent to enhance clearance, rather than studying avidin's own disposition parameters. |
| popPK | Kobayashi_1994 | irrelevant | 0 | 0 | The study uses avidin as a "chase" agent to clear radiolabeled antibodies, not as the subject drug for which pharmacokinetic parameters are being modeled or reported. |
| popPK | Kobayashi_1995 | irrelevant | 0 | 0 | The study investigates avidin as a "chase" agent to clear a radiolabeled antibody, not as the subject drug for pharmacokinetic parameter estimation (CL, V, etc.). |
| popPK | Kobayashi_1999 | irrelevant | 0 | 0 | Avidin is used as a tool to clear biotinylated antibodies in a biodistribution study, not as the subject drug for pharmacokinetic parameter estimation. |
| popPK | Kobayashi_2003 | irrelevant | 0 | 0 | The study uses avidin as a tool to clear a different drug (a biotinylated MRI contrast agent) from the blood pool, rather than studying the pharmacokinetics of avidin itself. |
| popPK | Kobayashi_2005 | irrelevant | 0 | 0 | The paper discusses MRI contrast agents and mentions avidin only as a conjugate for tumor targeting, without providing any pharmacokinetic parameters for avidin itself. |
| PGx | Kobayashi_2005 | not_relevant | 0 | 0 | The paper discusses the pharmacokinetics of dendrimer-based MRI contrast agents based on size and chemistry, but does not report any pharmacogenomic effects (gene variants) on the PK/PD of avidin. |
| PGx | Kojima_2006 | not_relevant | 0 | 0 | The paper describes a tissue engineering application of avidin-biotin binding for cell attachment and does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of avidin. |
| popPK | Komiotis_1996 | irrelevant | 0 | 0 | The study focuses on the synthesis and receptor binding of a biotinylated thromboxane probe, using avidin only as a detection reagent (FITC-avidin) rather than as the subject of pharmacokinetic analysis. |
| popPK | Kraeber-Bodéré_2015 | irrelevant | 0 | 0 | The paper is a review of pretargeting systems using the avidin-biotin mechanism for imaging and therapy, not a pharmacokinetic study reporting quantitative disposition parameters for avidin. |
| popPK | Laverman_2000 | irrelevant | 0 | 0 | The study uses avidin as a clearance agent for liposomes in an imaging context, not as the subject drug for pharmacokinetic parameter estimation. |
| popPK | Li_2005 | irrelevant | 0 | 0 | The study focuses on radioimmunoimaging and radioimmunotherapy efficacy using avidin as a pretargeting agent, not on the pharmacokinetic parameters (CL, V, etc.) of avidin itself. |
| popPK | Li_2005_2 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of a radiolabeled antibody (188Re-CEA McAb-Bt) and the effect of avidin chase on its clearance, rather than reporting quantitative PK parameters (CL, V, etc.) for avidin itself as the subject drug. |
| popPK | Li_2022 | irrelevant | 0 | 0 | The paper describes an in vitro enzyme inhibition assay for SARS-CoV-2 protease where avidin is used as a component of the detection system (biotin-avidin system), not as the subject drug for pharmacokinetic analysis. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper investigates the pharmacological mechanism of Brusatol in meningioma and does not mention avidin or report any pharmacokinetic parameters for it. |
| PGx | Liang_2019 | not_relevant | 0 | 0 | The paper discusses artificial metalloenzymes and biotin-streptavidin technology for catalysis, not the pharmacogenomics of avidin as a drug. |
| popPK | Lin_1990 | irrelevant | 0 | 0 | The study uses avidin as a reagent (avidin-beta-gal conjugate) in an ELISA assay to detect protein-acetaldehyde adducts, not as the subject drug for pharmacokinetic analysis. |
| popPK | Lindegren_2002 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of poly-L-lysine polymers, using avidin only as a binding partner in an in vitro assay, not as the subject drug for PK parameter extraction. |
| popPK | Lindegren_2011 | irrelevant | 0 | 0 | The paper is a review of pretargeting strategies and does not report quantitative pharmacokinetic parameters for avidin. |
| popPK | Linder_1996 | irrelevant | 0 | 0 | Avidin is used as a diagnostic tracer to confirm perfusion in an ex-vivo lung model, not as the subject drug for pharmacokinetic parameter estimation. |
| popPK | Lindorfer_2001 | irrelevant | 0 | 0 | The paper describes a bispecific antibody construct using avidin as a linker for treating SLE, not a pharmacokinetic study of avidin itself. |
| popPK | Liu_2010 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of a radiolabeled effector (99mTc-cMORF) in a pretargeting system, using avidin only as a clearing agent/comparator rather than as the subject drug for PK parameter estimation. |
| popPK | Liu_2012 | irrelevant | 0 | 0 | The paper describes in vitro cell labeling and binding potency (IC50) of a streptavidin/avidin conjugate, not the pharmacokinetic disposition parameters of avidin itself. |
| PGx | Liu_2013 | not_relevant | 0 | 0 | The paper describes a biosensor for SNP genotyping and uses avidin only as a detection reagent, not as a drug subject to pharmacogenomic analysis. |
| popPK | Lo_2008 | irrelevant | 0 | 0 | The paper describes the synthesis and photophysical properties of rhenium-biotin complexes and their binding to avidin, but does not report pharmacokinetic parameters for avidin itself. |
| popPK | Lu_2015 | irrelevant | 0 | 0 | The study is an analytical method for detecting oxytetracycline in food, where avidin is used as a reagent (likely for biotin-avidin binding) rather than being the subject of a pharmacokinetic study. |
| popPK | Lubben_2024 | irrelevant | 0 | 0 | The paper studies LRRK2 kinase inhibition and tau pathology in mice, and does not involve the drug avidin or its pharmacokinetics. |
| popPK | Luebke_1993 | irrelevant | 0 | 0 | The paper is an in-vitro electrophysiology study where avidin is used as a fluorescent label (Texas-red avidin) for histology, not as a subject drug for pharmacokinetic analysis. |
| popPK | Makris_2016 | irrelevant | 0 | 0 | The study focuses on the synthesis and biological evaluation of radiolabeled biotinylated complexes, not the pharmacokinetics of avidin itself. |
| popPK | Mann_1987 | irrelevant | 0 | 0 | The study investigates cell surface oligosaccharide modulation and lectin binding in vitro, using avidin only as a reagent for signal amplification, not as a subject drug for pharmacokinetic analysis. |
| PGx | Mao_2011 | not_relevant | 0 | 0 | The paper investigates a genetic polymorphism in the LRP5 gene and its effect on Wnt signaling, not the pharmacokinetics or pharmacodynamics of the drug avidin. |
| popPK | Marshall_1996 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of a PEG-modified galactosylated streptavidin clearing agent and its effect on antibody clearance, not the disposition parameters of avidin itself. |
| popPK | Matsuda_1999 | irrelevant | 0 | 0 | The study is a renal pathology investigation in rats where avidin is used only as a reagent in the avidin-biotin complex immunohistochemical staining technique, not as the subject drug for pharmacokinetic analysis. |
| popPK | McGill_2025 | irrelevant | 0 | 0 | The paper studies the effects of 17α-estradiol on APOE4 mice and does not involve the drug avidin or its pharmacokinetics. |
| popPK | Medina_2004 | irrelevant | 2 | 0 | The study focuses on biodistribution and targeting efficiency of a liposome system rather than reporting quantitative pharmacokinetic parameters (CL, V, ka) for avidin itself. |
| popPK | Medina_2004_2 | irrelevant | 2 | 0 | The study focuses on biodistribution and scintigraphic imaging of radiolabeled avidin for node targeting, reporting only percentage uptake values rather than quantitative pharmacokinetic parameters like clearance or volume. |
| popPK | Medina_2006 | irrelevant | 2 | 0 | The study focuses on biodistribution and targeting of an avidin/biotin-liposome system in rats, reporting organ uptake percentages rather than quantitative pharmacokinetic parameters (CL, V, ka) for avidin itself. |
| popPK | Mehta_2023 | irrelevant | 0 | 0 | The study focuses on the intra-cartilage delivery and therapeutic efficacy of IL-1Ra conjugated to Avidin, not the systemic pharmacokinetics of Avidin itself. |
| popPK | Mirallié_2005 | irrelevant | 0 | 0 | The study uses avidin as a chase agent to clear bispecific antibodies, not as the subject drug for pharmacokinetic parameter estimation. |
| popPK | Morelli_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of dexamethasone delivered via an Avidin-based nanocarrier, not the pharmacokinetics of avidin itself as a subject drug. |
| popPK | Morimitsu_1995 | irrelevant | 0 | 0 | The paper is a histological study of TGF-alpha expression in liver biopsies, and "avidin" is mentioned only as part of the immunohistochemical staining method (avidin-biotin-peroxidase complex), not as the subject drug for pharmacokinetic analysis. |
| PGx | Moro_1997 | not_relevant | 0 | 0 | The paper describes a tumor pretargeting strategy using avidin and biotinylated TNF, but does not report any pharmacogenomic effects (gene variants) on the PK or PD of avidin. |
| popPK | Mutti_2023 | irrelevant | 0 | 0 | The paper studies LRRK2 inhibitors in neuroinflammation models and does not involve the drug avidin or its pharmacokinetics. |
| popPK | Muzykantov_1992 | irrelevant | 2 | 0 | The study examines the fate of avidin-carrying erythrocytes (a conjugate) rather than free avidin, and reports biodistribution percentages rather than quantitative PK parameters (CL, V, t1/2) for the drug itself. |
| popPK | Mårtensson_2007 | irrelevant | 0 | 0 | The study focuses on a pretargeting strategy using streptavidin (a different protein) and biotinylated antibodies, not the pharmacokinetics of avidin itself. |
| popPK | Nemecek_2008 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and biodistribution of radiolabeled rituximab (an antibody) in macaques, using avidin-agarose only as an extracorporeal adsorption medium, not as the subject drug for PK parameter estimation. |
| popPK | Notaro_2025 | irrelevant | 0 | 0 | The paper describes an immunotherapy mechanism in mouse models and does not report pharmacokinetic parameters for avidin. |
| popPK | Ogawa_2009 | irrelevant | 0 | 0 | The study uses avidin as a diagnostic imaging agent (chaser) to clear antibodies, not as a subject drug for pharmacokinetic parameter estimation. |
| popPK | Ogihara-Umeda_1997 | irrelevant | 0 | 0 | The study uses avidin as a diagnostic agent to clear liposomes, not as the subject drug for pharmacokinetic parameter estimation. |
| PGx | Omran_2012 | not_relevant | 0 | 0 | The paper investigates the prognostic value of ABCG2 expression in breast cancer and uses avidin only as a reagent in the immunohistochemical method, not as the drug of interest for pharmacogenomic analysis. |
| popPK | Osmani_1984 | irrelevant | 0 | 0 | The paper is a structural and biochemical study of pyruvate carboxylase using avidin for purification, not a pharmacokinetic study of avidin. |
| popPK | Oyouni_2018 | irrelevant | 0 | 0 | The study investigates the nephroprotective effects of Ocimum basilicum against tacrolimus-induced toxicity in mice and does not involve the drug avidin or its pharmacokinetics. |
| popPK | Ozdemir_2025 | irrelevant | 0 | 0 | The study investigates the prevention of ovarian hyperstimulation syndrome in rats using bazedoxifene and fulvestrant, with no mention of avidin or its pharmacokinetics. |
| popPK | Padhi_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of L-DOPA and a bioengineered bacterium, not the drug avidin. |
| popPK | Paganelli_1990 | irrelevant | 0 | 0 | The study focuses on tumor radio-localization and uptake ratios, not on the pharmacokinetic disposition parameters (CL, V, etc.) of avidin itself. |
| popPK | Paganelli_1991 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the radiolabeled biotin tracer (111In-biotin) for tumor imaging, not the disposition parameters of avidin itself, which is used only as a pretargeting agent. |
| popPK | Paganelli_1991_2 | irrelevant | 0 | 0 | The paper describes a method for accelerating the clearance of a radiolabeled antibody using avidin as a blocking agent, rather than studying the pharmacokinetics of avidin itself. |
| popPK | Paganelli_1993 | irrelevant | 0 | 0 | The paper describes the avidin-biotin system as a targeting/diagnostic strategy for cancer, not as a pharmacokinetic study of avidin as a drug, and no PK parameters are reported. |
| popPK | Paganelli_1994 | irrelevant | 0 | 0 | The study uses avidin as a reagent in a pre-targeting imaging protocol and does not report quantitative pharmacokinetic parameters (CL, V, etc.) for avidin itself. |
| popPK | Paganelli_2007 | irrelevant | 2 | 1 | The study focuses on the dosimetry of a radiolabeled biotin tracer (111In-DOTA-biotin) rather than the pharmacokinetic parameters (CL, V, ka) of the avidin protein itself, which is used as a local binding agent. |
| popPK | Pandey_2025 | irrelevant | 0 | 0 | The paper is a review of CRISPR-Cas gene editing technology and contains no pharmacokinetic data for avidin. |
| popPK | Pardridge_1992 | irrelevant | 0 | 0 | The paper is a review of peptide drug delivery strategies where avidin is mentioned only as a chemical linker component, not as the subject drug for pharmacokinetic analysis. |
| popPK | Pardridge_1994 | irrelevant | 0 | 0 | The study focuses on the transport of BDNF using an avidin-antibody conjugate as a delivery vector, not on the pharmacokinetic parameters of avidin itself. |
| popPK | Pardridge_2012 | irrelevant | 0 | 0 | The paper is a review of BBB delivery technology where avidin is mentioned only as a class of protein therapeutic fused to antibodies, with no specific quantitative PK parameters reported for avidin itself. |
| popPK | Pardridge_2015 | irrelevant | 0 | 0 | The paper is a review discussing the engineering of avidin fusion proteins for BBB delivery, not a pharmacokinetic study reporting quantitative disposition parameters for avidin itself. |
| popPK | Park_2011 | irrelevant | 0 | 0 | The study focuses on the surface modification of nanoparticles using avidin conjugates for targeting, not on the pharmacokinetic disposition of avidin as a drug. |
| popPK | Pathrikar_2025 | irrelevant | 0 | 0 | The paper uses avidin as a surface modification ligand for exosomes to deliver IL-1RA, not as the subject drug for pharmacokinetic analysis. |
| popPK | Patra_2016 | irrelevant | 0 | 0 | The paper is a review of pretargeting strategies where avidin is mentioned only as a binding component in a mechanism, not as the subject drug for PK parameter extraction. |
| popPK | Paty_2010 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamic reversal of idrabiotaparinux by avidin, not the pharmacokinetic disposition parameters (CL, V, etc.) of avidin itself. |
| popPK | Peruzzotti-Jametti_2024 | irrelevant | 0 | 0 | The paper focuses on mitochondrial complex I activity in microglia and neuroinflammation, with no mention of avidin or pharmacokinetic parameters. |
| popPK | Petitou_2009 | irrelevant | 0 | 0 | The paper discusses the pharmacokinetics of the anticoagulant EP217609, using avidin only as a neutralizing agent, and does not report PK parameters for avidin itself. |
| PGx | Qazi_2006 | not_relevant | 0 | 0 | The paper studies prolactin receptor variants and uses avidin only as a tool for immunoprecipitation, not as a drug subject to pharmacogenomic analysis. |
| popPK | Qu_2025 | irrelevant | 0 | 0 | The paper describes avidin as a surface ligand for engineered extracellular vesicles in a therapeutic study, not as a subject drug for pharmacokinetic analysis. |
| popPK | Quagliariello_2022 | irrelevant | 0 | 0 | The paper investigates the effects of immune checkpoint inhibitors on cardiac inflammation and fibrosis in mice and human cells, and does not study the pharmacokinetics of avidin. |
| popPK | Ramaswamy_2018 | irrelevant | 0 | 0 | The paper describes a peptidomimetic inhibitor (MYBMIM) for acute myeloid leukemia and does not involve the drug avidin or its pharmacokinetics. |
| popPK | Reed_2005 | irrelevant | 0 | 0 | The paper uses avidin as a reagent in the avidin-biotin-peroxidase immunohistochemical staining method, not as a subject drug for pharmacokinetic analysis. |
| popPK | Reilly_1991 | irrelevant | 0 | 0 | The paper is a review of radioimmunotherapy where avidin is mentioned only as a delivery system component, with no quantitative pharmacokinetic parameters reported for avidin itself. |
| popPK | Rettig_1999 | irrelevant | 0 | 0 | The study uses avidin-coated beads as a tool to isolate red blood cells for biochemical analysis of senescence, not to measure the pharmacokinetics of avidin itself. |
| popPK | Rosebrough_1993 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of deferoxamine-biotin derivatives, using avidin only as a binding agent in an assay, not as the subject drug. |
| popPK | Rosebrough_1993_2 | relevant | 8 | 0 | The study reports in vivo pharmacokinetics of avidin in rabbits and dogs, but the provided evidence contains only qualitative descriptions without specific numeric parameter values. |
| popPK | Rosebrough_1996 | irrelevant | 0 | 0 | The paper is a review of imaging techniques using avidin/biotin systems and does not report quantitative pharmacokinetic parameters for avidin. |
| popPK | Rosebrough_1996_2 | relevant | 8 | 0 | The study reports in vivo pharmacokinetic analysis of avidin in rabbits, but the specific numeric parameter values (clearance, volume, etc.) are not present in the provided evidence. |
| popPK | Sakahara_1999 | irrelevant | 0 | 0 | The paper is a review of the avidin-biotin system for diagnostic pretargeting and does not report quantitative pharmacokinetic parameters (CL, V, etc.) for avidin. |
| popPK | Schechter_1990 | irrelevant | 2 | 0 | The study reports qualitative biodistribution percentages (e.g., &lt;1%, 5-10%) rather than quantitative pharmacokinetic parameters like clearance (CL), volume of distribution (V), or half-life. |
| popPK | Sharifi_1998 | irrelevant | 0 | 0 | The paper discusses avidin only as a secondary agent for clearing monoclonal antibodies, not as the subject drug for PK parameter estimation. |
| popPK | Shui_2021 | irrelevant | 0 | 0 | The paper describes a computational protein design strategy for synthetic biology switches and does not report pharmacokinetic parameters for avidin. |
| popPK | Sinitsyn_1989 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of biotinylated IgG (the subject drug) after avidin administration, not the pharmacokinetic parameters of avidin itself. |
| popPK | Sinitsyn_1990 | irrelevant | 0 | 0 | The study uses avidin as a therapeutic agent to clear biotinylated immunoglobulins, rather than measuring the pharmacokinetic parameters of avidin itself. |
| popPK | Sirianni_2013 | irrelevant | 0 | 0 | The study measures diffusion coefficients and tortuosity of radiolabeled avidin in a phantom/rat striatum, not systemic pharmacokinetic parameters (CL, V, ka) for avidin as a drug. |
| popPK | Srivastava_2023 | irrelevant | 0 | 0 | The paper studies the neuroprotective effects of NDP-MSH in a mouse model of Parkinson's disease and does not involve the drug avidin or its pharmacokinetics. |
| popPK | Stella_1994 | irrelevant | 0 | 0 | The study uses avidin as a diagnostic agent in a radioimmunoguided surgery protocol and does not report quantitative pharmacokinetic parameters (CL, V, etc.) for avidin itself. |
| popPK | Suissa_2026 | irrelevant | 0 | 0 | The paper focuses on metabolic determinants of cancer immunotherapy outcomes and does not report pharmacokinetic parameters for avidin. |
| PGx | Sulová_2010 | not_relevant | 0 | 0 | The paper studies the effect of P-glycoprotein on Concanavalin A binding, not the pharmacokinetics or pharmacodynamics of avidin. |
| popPK | Suzuki_2026 | irrelevant | 0 | 0 | The paper studies the effects of antibiotics (ampicillin/amoxicillin) on the gut microbiome and vaccine response, and does not involve the drug avidin or its pharmacokinetics. |
| popPK | Takeuchi_1992 | irrelevant | 0 | 0 | The paper describes an in vitro receptor binding assay using avidin as a detection reagent, not a pharmacokinetic study of avidin. |
| popPK | Talbi_2026 | irrelevant | 0 | 0 | The paper is a neuroscience study on thermogenesis in mice and does not involve the drug avidin or any pharmacokinetic analysis. |
| popPK | Taylor_1992 | irrelevant | 0 | 0 | The study uses avidin as a component to construct bispecific heteropolymers for antigen clearance, rather than studying the pharmacokinetics of avidin itself. |
| popPK | Tibolt_1985 | irrelevant | 0 | 0 | The study is an in-vitro cytochemical investigation of GnRH binding in rat pituitary cells using avidin-biotin staining, not a pharmacokinetic study of avidin. |
| popPK | Timperanza_2024 | irrelevant | 0 | 0 | The study focuses on poly-L-lysine clearing agents for pretargeted radioimmunotherapy, not the pharmacokinetic parameters of avidin itself. |
| popPK | Ting_2008 | irrelevant | 0 | 0 | The study focuses on the PET imaging of a radiolabeled biotin-avidin complex, not the quantitative pharmacokinetic parameters (CL, V, etc.) of avidin itself. |
| popPK | Torrecilla_2013 | irrelevant | 0 | 0 | The study focuses on the anti-tumor efficacy of docetaxel nanocapsules, using avidin only as a chemical linker for functionalization, and does not report pharmacokinetic parameters for avidin. |
| popPK | Tsiami_2024 | irrelevant | 0 | 0 | The paper is a mechanistic study on medulloblastoma genetics and does not involve the drug avidin or any pharmacokinetic analysis. |
| popPK | Ujam_2003 | irrelevant | 0 | 0 | The paper describes a cell separation technique using avidin as a binding ligand, not a pharmacokinetic study of avidin. |
| popPK | Urbano_2007 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of a biotin-DOTA conjugate (r-BHD) for radioimmunotherapy, not the pharmacokinetic parameters of avidin itself. |
| popPK | Verdoliva_2010 | irrelevant | 2 | 0 | The study reports a qualitative tissue half-life (2 weeks vs 2 h) for a modified avidin variant but lacks quantitative compartmental PK parameters (CL, V, Q) for the parent drug. |
| popPK | Violatto_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of dexamethasone (the drug payload) delivered via avidin-based nanoparticles, not the pharmacokinetic parameters of avidin itself. |
| popPK | Violatto_2022 | irrelevant | 0 | 0 | The study focuses on nanoparticle delivery of dexamethasone using avidin as a carrier component, not on the pharmacokinetic parameters of avidin itself. |
| popPK | Wang_2002 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of a radiolabeled monoclonal antibody (HMFG1) and the efficacy of extracorporeal immunoadsorption, using avidin only as a stationary phase in the adsorption column rather than as the subject drug. |
| popPK | Wang_2003 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of a biotinylated monoclonal antibody (111In-MN14) using avidin as an adsorbent, not the pharmacokinetics of avidin itself. |
| PGx | Wang_2020 | not_relevant | 0 | 0 | The paper describes a diagnostic assay for liver cancer using avidin as a reagent, not a pharmacogenomic study of avidin as a drug. |
| popPK | Wang_2022 | irrelevant | 0 | 0 | The study focuses on doxorubicin delivery using red blood cells, where avidin is used only as a binding agent in the biotin-avidin system, not as the subject drug for PK analysis. |
| popPK | Wang_2023 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for rLj-RGD3 (a toxin protein), not the drug avidin; avidin is only used as a reagent in the BA-ELISA assay. |
| popPK | Weber_2007 | irrelevant | 0 | 0 | The paper describes a gene regulation system using avidin as a molecular tool to sequester biotin, not a pharmacokinetic study of avidin as a drug. |
| popPK | Weigert_1994 | irrelevant | 0 | 0 | The paper is a pharmacological study on muscarinic receptors in rabbit G-cells, and "avidin" is mentioned only as part of the "avidin-biotin complex" method for immunocytochemical staining, not as the subject drug for pharmacokinetic analysis. |
| popPK | Wong_2023 | irrelevant | 0 | 0 | The paper studies albumin-binding macrocyclic peptides, not the drug avidin. |
| popPK | Yamazaki_1989 | irrelevant | 0 | 0 | The paper describes an immunoassay for interferon-beta 1 where avidin is used as a reagent for signal amplification, not as the subject drug for pharmacokinetic analysis. |
| popPK | Yao_1995 | irrelevant | 0 | 0 | The study focuses on the tumor targeting and biodistribution of radiolabeled streptavidin using avidin as a chase agent, not on the pharmacokinetic parameters (CL, V, etc.) of avidin itself. |
| popPK | Yao_1999 | irrelevant | 2 | 0 | The study focuses on the mechanism of tumor accumulation and biodistribution of modified avidin in mice, reporting qualitative changes in uptake and clearance rather than quantitative pharmacokinetic parameters (CL, V, ka). |
| popPK | Yoshikawa_1992 | irrelevant | 0 | 0 | The study focuses on the brain transport mechanism of an avidin-antibody conjugate and does not report quantitative pharmacokinetic parameters (CL, V, etc.) for avidin itself. |
| popPK | Yoshino_1982 | irrelevant | 0 | 0 | The study investigates the cellular mechanism of Con A receptor clearance in snail hemocytes using avidin-FITC as a fluorescent detection reagent, not as a subject drug for pharmacokinetic analysis. |
| popPK | Youn_2025 | irrelevant | 0 | 0 | The paper describes the use of avidin as a surface ligand for RNA nanoparticles to deliver doxorubicin, not a pharmacokinetic study of avidin itself. |
| popPK | Yudistiro_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of bevacizumab (an antibody) and uses avidin only as a co-administered agent to accelerate blood clearance, rather than studying avidin's own disposition parameters. |
| popPK | Zemheri-Navruz_2026 | irrelevant | 0 | 0 | The paper studies acrylamide and vanillic acid in Drosophila, not the pharmacokinetics of avidin. |
| popPK | Zhang_1997 | irrelevant | 0 | 0 | The study uses avidin as a co-administered agent to improve the localization of radiolabeled streptavidin, rather than measuring the pharmacokinetic parameters of avidin itself. |
| PGx | Zhang_2009 | not_relevant | 0 | 0 | The paper describes a chemical detection method for proteins using a biotin-luminol polymer and does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of avidin. |
| popPK | Zhang_2023 | irrelevant | 0 | 0 | The paper describes an immunoassay for semicarbazide where avidin is used as a reagent (conjugate), not as the subject of pharmacokinetic study. |
| popPK | van_2008 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of biotinylated liposomes (contrast agents) and uses avidin as a tool to clear them, rather than studying the disposition parameters of avidin itself. |
| popPK | van_2008_2 | irrelevant | 0 | 0 | The study uses avidin as a tool to clear liposomes for MRI imaging, not as the subject drug for pharmacokinetic parameter estimation. |
| popPK | van_2016 | irrelevant | 0 | 0 | The study investigates the biocompatibility and distribution of avidin-coated nanoparticles as a delivery vehicle, not the pharmacokinetic parameters (CL, V, etc.) of avidin itself as a drug. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bavidin%5D&amp;body=Drug%3A%20avidin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_avidin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
