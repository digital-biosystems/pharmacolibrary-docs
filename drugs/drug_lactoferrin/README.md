<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Lactoferrin&quot;}]"></div>

# Lactoferrin

- **generic name:** Lactoferrin
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16555](https://go.drugbank.com/drugs/DB16555) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Lactoferrin">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM popPK screen).">in vitro</span> | [Kato_2023_cell_proliferation](drugs/drug_lactoferrin/pd_Kato_2023_cell_proliferation.md) | cell proliferation ← lactoferrin · direct linear effect | — | Kato S, Lactoferrin inhibits the proliferation…, Medicine international (2023) | [10.3892/mi.2023.93](https://doi.org/10.3892/mi.2023.93) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM popPK screen).">in vitro</span> | [Wotring_2022_infection](drugs/drug_lactoferrin/pd_Wotring_2022_infection.md) | percent infection ← bovine lactoferrin · direct sigmoid Emax (Hill) effect | — | Wotring JW et al., Evaluating the in vitro efficacy of bov…, Journal of dairy science (2022) | [10.3168/jds.2021-21247](https://doi.org/10.3168/jds.2021-21247) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 11:38 | 42:23 | 0/0/0 | 2/0/0 | 0/0/0 | 1,096,848/70,564 | einfracz / qwen3.8-27b | 34 | 20/14 | 34/0 | 0 |

## Coverage

- **PubMed hits:** 382 matched, 234 returned
- **screened:** 31  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_16 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Baynes_1986.pdf` | Baynes RD et al., Relationship of plasma lactoferrin cont…, Scandinavian journal of hae… (1986) | popPK | 8 | [10.1111/j.1600-0609.1986.tb02654.x](https://doi.org/10.1111/j.1600-0609.1986.tb02654.x) | [3513297](https://pubmed.ncbi.nlm.nih.gov/3513297) | The study reports a quantitative pharmacokinetic parameter (half-life of 2.2 h) for lactoferrin in humans, but lacks other disposition parameters like clearance or volume. |
| `Ji_2006.pdf` | Ji B et al., Pharmacokinetics and brain uptake of la…, Life sciences (2006) | popPK | 8 | [10.1016/j.lfs.2005.05.085](https://doi.org/10.1016/j.lfs.2005.05.085) | [16165165](https://pubmed.ncbi.nlm.nih.gov/16165165) | The study reports in vivo PK parameters (half-life, AUC) for lactoferrin in rats, but only provides relative comparisons to other proteins rather than absolute numeric values for CL, V, or specific half-life times. |
| `Nojima_2008.pdf` | Nojima Y et al., Development of poly(ethylene glycol) co…, Bioconjugate chemistry (2008) | popPK | 8 | [10.1021/bc800258v](https://doi.org/10.1021/bc800258v) | [18834167](https://pubmed.ncbi.nlm.nih.gov/18834167) | The study reports in vivo pharmacokinetic parameters (half-life, AUC, absorption) for PEGylated lactoferrin in rats, but specific numeric values for clearance or volume are not explicitly listed in the provided text, only fold-changes. |
| `Nojima_2009.pdf` | Nojima Y et al., Lactoferrin conjugated with 40-kDa bran…, Pharmaceutical research (2009) | popPK | 8 | [10.1007/s11095-009-9925-z](https://doi.org/10.1007/s11095-009-9925-z) | [19554429](https://pubmed.ncbi.nlm.nih.gov/19554429) | The study reports in vivo pharmacokinetic properties (plasma half-life) for a lactoferrin conjugate in rats, but specific numeric values for clearance, volume, or absolute half-life are not provided in the text, only relative fold-changes. |
| `Shiga_2015.pdf` | Shiga Y et al., Recombinant human lactoferrin-Fc fusion…, European journal of pharmac… (2015) | popPK | 8 | [10.1016/j.ejps.2014.11.005](https://doi.org/10.1016/j.ejps.2014.11.005) | [25433245](https://pubmed.ncbi.nlm.nih.gov/25433245) | The study reports pharmacokinetic properties (half-life) for a lactoferrin fusion protein in vivo, but specific numeric values for clearance, volume, or the exact half-life of the fusion are not provided in the text, only a relative fold-change. |
| `Adimoolam_2017.pdf` | Adimoolam MG et al., Chlorin e6 loaded lactoferrin nanoparti…, Journal of materials chemis… (2017) | pd | 5 | [10.1039/c7tb02599h](https://doi.org/10.1039/c7tb02599h) | [32264601](https://www.ncbi.nlm.nih.gov/pubmed/32264601) | metadata signals extractable PD data (IC50) |
| `Ahuja_1996.pdf` | Ahuja A et al., Inhibition of the human neutrophil resp…, American journal of respira… (1996) | pd | 5 | [10.1165/ajrcmb.14.5.8624255](https://doi.org/10.1165/ajrcmb.14.5.8624255) | [8624255](https://www.ncbi.nlm.nih.gov/pubmed/8624255) | metadata signals extractable PD data (IC50) |
| `Ahmed_2014.pdf` | Ahmed F et al., Carboplatin loaded protein nanoparticle…, International journal of bi… (2014) | pd | 4 | [10.1016/j.ijbiomac.2014.07.041](https://doi.org/10.1016/j.ijbiomac.2014.07.041) | [25088498](https://www.ncbi.nlm.nih.gov/pubmed/25088498) | metadata signals extractable PD data (IC50) |
| `Cregar_1999.pdf` | Cregar L et al., Neutrophil myeloperoxidase is a potent…, Archives of biochemistry an… (1999) | pd | 4 | [10.1006/abbi.1999.1220](https://doi.org/10.1006/abbi.1999.1220) | [10334872](https://www.ncbi.nlm.nih.gov/pubmed/10334872) | metadata signals extractable PD data (IC50) |
| `Kuiper_1995.pdf` | Kuiper J et al., Characterization of the interaction of…, Thrombosis and haemostasis (1995) | pd | 4 |  | [8607113](https://www.ncbi.nlm.nih.gov/pubmed/8607113) | metadata signals extractable PD data (IC50) |
| `Lacroix_2013.pdf` | Lacroix IM et al., Inhibition of dipeptidyl peptidase (DPP…, Journal of agricultural and… (2013) | pd | 4 | [10.1021/jf401000s](https://doi.org/10.1021/jf401000s) | [23837435](https://www.ncbi.nlm.nih.gov/pubmed/23837435) | metadata signals extractable PD data (IC50) |
| `Richter_1991.pdf` | Richter J, Effect of auranofin on cytokine induced…, Annals of the rheumatic dis… (1991) | pd | 4 | [10.1136/ard.50.6.372](https://doi.org/10.1136/ard.50.6.372) | [1647754](https://www.ncbi.nlm.nih.gov/pubmed/1647754) | metadata signals extractable PD data (IC50) |
| `Trepos_2015.pdf` | Trepos R et al., Evaluation of cationic micropeptides de…, Biofouling (2015) | pd | 4 | [10.1080/08927014.2015.1048238](https://doi.org/10.1080/08927014.2015.1048238) | [26057499](https://www.ncbi.nlm.nih.gov/pubmed/26057499) | metadata signals extractable PD data (IC50) |
| `Abbas_2012.pdf` | Abbas R et al., A double-blind, randomized, multiple-do…, Cancer chemotherapy and pha… (2012) | pgx | 8 | [10.1007/s00280-012-1857-3](https://doi.org/10.1007/s00280-012-1857-3) | [22418773](https://www.ncbi.nlm.nih.gov/pubmed/22418773) | metadata signals extractable PGX data (ABCG2, PK/PD-context) |
| `Liu_2015.pdf` | Liu EP et al., Whole Blood PCR Amplification with Pfu…, Genetic testing and molecul… (2015) | pgx | 5 | [10.1089/gtmb.2015.0018](https://doi.org/10.1089/gtmb.2015.0018) | [26360116](https://www.ncbi.nlm.nih.gov/pubmed/26360116) | metadata signals extractable PGX data (CYP2C9*3) |
| `Sharma_2014.pdf` | Sharma A et al., Stage specific expression of ATP-bindin…, Animal biotechnology (2014) | pgx | 5 | [10.1080/10495398.2013.839949](https://doi.org/10.1080/10495398.2013.839949) | [24669870](https://www.ncbi.nlm.nih.gov/pubmed/24669870) | metadata signals extractable PGX data (ABCG1) |

<sub>queue written 2026-12-15 11:33 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Abbas_2012 | not_relevant | 0 | 0 | The study investigates the pharmacokinetics and safety of neratinib, not lactoferrin, and reports no pharmacogenomic effect on lactoferrin parameters. |
| popPK | Adedokun_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of ustekinumab, and lactoferrin is only mentioned as a fecal biomarker for inflammation, not as the subject drug. |
| popPK | Adnane_2018 | irrelevant | 0 | 0 | The paper is a review proposing the use of lactoferrin as a diagnostic biomarker in bovine mucus, not a pharmacokinetic study. |
| popPK | Afzal_2023 | irrelevant | 0 | 0 | The paper is a review of Hantavirus therapeutic approaches and mentions lactoferrin only as a candidate drug without providing any pharmacokinetic parameters or quantitative disposition data. |
| PGx | Alhaj_2026 | not_relevant | 0 | 0 | The paper is a review of dairy bioactive compounds and gut microbiota modulation, not a study on the pharmacokinetics or pharmacodynamics of lactoferrin as a drug. |
| popPK | Amusat_2026 | irrelevant | 0 | 0 | The paper is a review of lutein (a carotenoid) delivery systems and bioavailability, not a pharmacokinetic study of lactoferrin. |
| popPK | Anand_2015 | irrelevant | 0 | 0 | The study focuses on the anti-parasitic efficacy and immunomodulatory effects of lactoferrin nanocapsules in mice, without reporting quantitative pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Andersen_2003 | irrelevant | 0 | 0 | The study investigates the antiviral activity and synergy of lactoferrin against Herpes simplex virus in vitro, reporting EC50 values rather than pharmacokinetic disposition parameters. |
| popPK | André_2015 | irrelevant | 0 | 0 | The study investigates the in vitro antimicrobial mechanism of lactoferrin against bacteria, not its pharmacokinetic disposition parameters. |
| PGx | Ardicli_2023 | not_relevant | 0 | 0 | The paper studies genetic associations with fattening performance in cattle, not the pharmacokinetics or pharmacodynamics of lactoferrin as a drug. |
| popPK | Arimoto_1998 | irrelevant | 0 | 0 | Lactoferrin is used as a receptor inhibitor/comparator to study lipid emulsion clearance, not as the subject drug for PK parameter estimation. |
| popPK | Ayala-Ruano_2022 | irrelevant | 0 | 0 | The paper is a bioinformatics study on antimicrobial peptides and does not contain pharmacokinetic data for lactoferrin. |
| popPK | Bard_2004 | irrelevant | 0 | 0 | The study measures lactoferrin concentrations in cervical secretions as a marker of innate immunity in HPV infection, not its pharmacokinetic disposition parameters. |
| popPK | Bartel_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of infliximab and adalimumab, using fecal lactoferrin only as a diagnostic biomarker for inflammation, not as the subject drug for PK modeling. |
| PGx | Basso_2014 | not_relevant | 0 | 0 | The paper is a review of IBD pathogenesis and diagnostic markers (including lactoferrin as a biomarker), not a study on the pharmacogenomics of lactoferrin as a drug. |
| popPK | Baynes_1986 | relevant | 8 | 2 | The study reports a quantitative pharmacokinetic parameter (half-life of 2.2 h) for lactoferrin in humans, but lacks other disposition parameters like clearance or volume. |
| popPK | Beauchamp_1983 | irrelevant | 2 | 0 | The study focuses on the synthesis of PEG-lactoferrin conjugates and reports only qualitative fold-increases in half-life without providing specific quantitative PK parameters (CL, V, ka) for native lactoferrin. |
| popPK | Berbée_2005 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of triglyceride-VLDL particles in transgenic mice, with lactoferrin mentioned only as a treatment condition for clearance assays, not as the subject drug. |
| PGx | Bergin_2014 | not_relevant | 0 | 0 | The paper investigates the role of alpha-1 antitrypsin in neutrophil function and autoimmunity, not the pharmacokinetics or pharmacodynamics of lactoferrin as a drug. |
| popPK | Bhavsar_2023 | irrelevant | 0 | 0 | The study is an observational analysis of salivary composition in tobacco users and does not report any pharmacokinetic parameters for lactoferrin. |
| popPK | Blum_2020 | irrelevant | 0 | 0 | The study measures lactoferrin concentration in milk as a biochemical marker of mastitis, not its pharmacokinetic disposition parameters. |
| popPK | Boghossian_1985 | irrelevant | 0 | 0 | The study investigates host defense mechanisms and lactoferrin secretion in sickle cell disease patients, not the pharmacokinetic disposition parameters (CL, V, t1/2) of lactoferrin as a drug. |
| PGx | Boghossian_1985 | not_relevant | 0 | 0 | The paper investigates host defense mechanisms in sickle cell disease and mentions lactoferrin secretion, but does not report a pharmacogenomic effect on the PK or PD of lactoferrin as a drug. |
| popPK | Boldenow_2013 | irrelevant | 0 | 0 | The study is an in vitro/ex vivo investigation of antimicrobial peptide expression and GBS colonization, not a pharmacokinetic study of lactoferrin. |
| PGx | Borie_2002 | not_relevant | 0 | 0 | The paper investigates the association between lactoferrin gene polymorphisms and Parkinson's disease risk, not the effect of these variants on the pharmacokinetics or pharmacodynamics of lactoferrin as a drug. |
| popPK | Boyton_2002 | irrelevant | 0 | 0 | The paper is a review of pulmonary immune defenses and mentions lactoferrin only as a mediator, providing no pharmacokinetic data or quantitative disposition parameters. |
| popPK | Burster_2020 | irrelevant | 0 | 0 | The paper is a review of Cathepsin G's role in immunity and does not contain any pharmacokinetic data for lactoferrin. |
| popPK | Caetano_2024 | irrelevant | 0 | 0 | This is a narrative review of non-antibiotic antimicrobial agents for chronic rhinosinusitis and does not report quantitative pharmacokinetic parameters for lactoferrin. |
| popPK | Callow_1993 | irrelevant | 0 | 0 | Lactoferrin is used as a charge-modifying agent to study chylomicron clearance, not as the subject drug for PK parameter estimation. |
| popPK | Chen_2016 | irrelevant | 0 | 0 | The study focuses on the immunological effects of a TLR2 agonist (Pam3CSK4) on MRSA pneumonia, and lactoferrin is only mentioned as a released protein in the context of neutrophil activity, not as a subject drug for pharmacokinetic analysis. |
| popPK | Coray_2012 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of lactoferrin's effect on bacterial internalization, not a pharmacokinetic study. |
| popPK | Coussens_2015 | irrelevant | 0 | 0 | The study investigates the antimicrobial and immunomodulatory effects of phenylbutyrate on Mycobacterium tuberculosis, with lactoferrin mentioned only as a gene product induced by treatment, not as the subject of pharmacokinetic analysis. |
| popPK | Crawford_1999 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of chylomicron remnants, using lactoferrin only as a co-administered agent to test its inhibitory effect on clearance, rather than measuring lactoferrin's own disposition parameters. |
| popPK | Dawson_2024 | irrelevant | 0 | 0 | The paper is a mechanistic immunology study investigating the effect of lactoferrin (LTF) on macrophage function, not a pharmacokinetic study of lactoferrin disposition. |
| popPK | Desai_2026 | irrelevant | 0 | 0 | The paper describes an in vitro cytocompatibility study of living biomaterials (bacteria in hydrogels) with corneal cells and does not involve lactoferrin or pharmacokinetic modeling. |
| popPK | Di_2024 | irrelevant | 0 | 0 | The paper is a review of lung antimicrobial proteins and does not report any pharmacokinetic parameters for lactoferrin. |
| popPK | Diarra_2003 | irrelevant | 0 | 0 | The study investigates the immunological and antibacterial effects of lactoferrin on phagocytosis and bacterial invasion, not its pharmacokinetic disposition parameters. |
| PGx | Ding_2026 | not_relevant | 0 | 0 | The paper investigates the therapeutic efficacy of a lactoferrin-based nanotherapy for ALS and does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of lactoferrin. |
| PGx | Doetzer_2015 | not_relevant | 0 | 0 | The study investigates the association between LTF gene polymorphisms and dental implant loss, not the effect of a genotype on the pharmacokinetics or pharmacodynamics of lactoferrin as a drug. |
| popPK | Durairaj_2009 | irrelevant | 0 | 0 | The study measures lactoferrin levels as a biomarker of antimicrobial defense in tracheal aspirates, not its pharmacokinetic disposition parameters. |
| popPK | EFSA_2020 | irrelevant | 0 | 0 | The paper is a risk assessment for nickel in food and drinking water, not a pharmacokinetic study of lactoferrin. |
| popPK | El-Saadony_2026 | irrelevant | 0 | 0 | The paper is a comprehensive review of flavonoids and does not contain any pharmacokinetic data or quantitative disposition parameters for lactoferrin. |
| popPK | Elzoghby_2020 | irrelevant | 0 | 0 | The paper is a review of lactoferrin as a nanocarrier and therapeutic agent, containing no original quantitative pharmacokinetic parameter values. |
| PGx | Farke_2008 | not_relevant | 0 | 0 | The paper investigates gene expression in bovine mammary tissue and does not report pharmacogenomic effects on the PK or PD of lactoferrin as a drug. |
| popPK | Ficker_2008 | irrelevant | 0 | 0 | The paper is a review of bronchial secretion physiology and mentions lactoferrin only as a component of airway fluid, providing no pharmacokinetic data. |
| popPK | Fischer_2009 | irrelevant | 0 | 0 | The paper is a transcriptomic study of airway epithelia where lactoferrin is identified as a gene product, not a pharmacokinetic study of the drug. |
| PGx | Fujita_2002 | not_relevant | 0 | 0 | The paper investigates the chemopreventive mechanism of lactoferrin on carcinogenesis and CYP1A2 expression, but does not report a pharmacogenomic effect (gene variant) on the PK or PD of lactoferrin itself. |
| popPK | Gangneux_2019 | irrelevant | 0 | 0 | no_text gate: only 297 chars of text extracted (&lt; 400) |
| popPK | Gao_2010 | irrelevant | 2 | 0 | The study focuses on lactoferrin-conjugated polymersomes as a drug delivery vector for brain targeting, not the pharmacokinetic disposition of lactoferrin itself, and no specific PK parameter values (CL, V, t1/2) are provided in the evidence. |
| popPK | Gela_2016 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of osteopontin's interaction with antimicrobial proteins, including lactoferrin, and does not report any pharmacokinetic parameters for lactoferrin. |
| popPK | Gohy_2016 | irrelevant | 0 | 0 | The paper is a review of airway epithelium physiology and mentions lactoferrin only as a general antimicrobial factor, providing no pharmacokinetic data. |
| popPK | Goicolea_2022 | irrelevant | 0 | 0 | The paper describes a synthetic polymer for lactoferrin detection in an ELISA assay, not a pharmacokinetic study of lactoferrin disposition. |
| popPK | Graham_2011 | irrelevant | 0 | 0 | The study is a mechanistic investigation of receptor-ligand binding and glycosylation, not a pharmacokinetic study reporting quantitative disposition parameters for lactoferrin. |
| popPK | Gridneva_2021 | irrelevant | 0 | 0 | The study investigates the association between human milk immunomodulatory protein concentrations and infant body composition, not the pharmacokinetic disposition parameters (CL, V, t1/2) of lactoferrin. |
| PGx | Grobmyer_1993 | not_relevant | 0 | 0 | The paper studies the binding and internalization of tissue-type plasminogen activator (t-PA), not lactoferrin, and does not report pharmacogenomic effects on lactoferrin PK/PD. |
| popPK | Guillén_2002 | irrelevant | 0 | 0 | The study investigates the immunomodulatory and antimicrobial effects of lactoferrin in transgenic mice, not its pharmacokinetic disposition parameters. |
| PGx | Hagymási_2008 | not_relevant | 0 | 0 | The paper discusses H. pylori eradication and mentions lactoferrin only as a potential future natural substance, without reporting any pharmacogenomic effects on its PK or PD parameters. |
| popPK | Halder_2016 | irrelevant | 0 | 0 | The paper describes the immunological mechanism of monocytic extracellular traps and mentions lactoferrin only as a component of these traps, not as a subject of pharmacokinetic analysis. |
| popPK | Hamilos_2014 | irrelevant | 0 | 0 | The paper is a review of host-microbial interactions in chronic rhinosinusitis and mentions lactoferrin only as an antimicrobial protein with decreased levels in secretions, without reporting any pharmacokinetic parameters. |
| PGx | Hamilos_2014 | not_relevant | 0 | 0 | The paper discusses host-microbial interactions and innate immunity in chronic rhinosinusitis, mentioning lactoferrin levels but not reporting any pharmacogenomic effects on its pharmacokinetics or pharmacodynamics. |
| popPK | Hu_1993 | irrelevant | 0 | 0 | The study investigates the mechanism of lactoferrin's interference with hepatic iron uptake and does not report pharmacokinetic disposition parameters (CL, V, t1/2) for lactoferrin itself. |
| popPK | Hu_2026 | irrelevant | 0 | 0 | The paper is a review of machine learning and PBPK modeling for nanostructured drug delivery to the brain, and does not report quantitative pharmacokinetic parameters for lactoferrin. |
| popPK | Hwang_2023 | irrelevant | 2 | 0 | The study focuses on the anti-angiogenic efficacy and delivery mechanism of a lactoferrin-heparin conjugate, mentioning pharmacokinetics only qualitatively without providing quantitative disposition parameters (CL, V, etc.) for lactoferrin itself. |
| popPK | Imber_1983 | irrelevant | 2 | 0 | The study reports a qualitative half-life (&lt; 1 min) in mice but lacks quantitative compartmental PK parameters (CL, V, Q) required for population modeling. |
| popPK | Ishihara_1998 | irrelevant | 0 | 0 | The study investigates the effect of lactoferrin on red blood cell clearance in SCID mice, not the pharmacokinetic disposition parameters (CL, V, t1/2) of lactoferrin itself. |
| popPK | Jaeger_2008 | irrelevant | 0 | 0 | The paper is a review of lipoprotein receptors in Alzheimer's disease and mentions lactoferrin only as a binding partner for amyloid-beta, containing no pharmacokinetic data. |
| PGx | Jaeger_2008 | not_relevant | 0 | 0 | The paper discusses the role of lipoprotein receptors in Alzheimer's disease and mentions lactoferrin only as a binding partner for amyloid-beta, without reporting any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of lactoferrin as a drug. |
| PGx | Jamka_2020 | not_relevant | 0 | 0 | The study investigates associations between lactoferrin gene polymorphisms and metabolic health outcomes (obesity, blood pressure, lipids), not the pharmacokinetic or pharmacodynamic parameters of lactoferrin as a drug. |
| popPK | Janjua_2023 | irrelevant | 0 | 0 | The study focuses on the delivery of Temozolomide using nanoparticles, with lactoferrin serving only as a targeting ligand, and no pharmacokinetic parameters for lactoferrin are reported. |
| popPK | Jankowska_2007 | irrelevant | 0 | 0 | The paper is a review of salivary defense mechanisms and does not report any pharmacokinetic parameters for lactoferrin. |
| PGx | Jańczuk-Grabowska_2023 | not_relevant | 0 | 0 | The study investigates the effect of lactoferrin on body weight and HbA1c in individuals with obesity-related SNPs, but does not report pharmacokinetic or pharmacodynamic parameters of lactoferrin itself (e.g., absorption, clearance, or receptor binding) modified by genotype. |
| popPK | Ji_2006 | relevant | 8 | 2 | The study reports in vivo PK parameters (half-life, AUC) for lactoferrin in rats, but only provides relative comparisons to other proteins rather than absolute numeric values for CL, V, or specific half-life times. |
| PGx | Kachiwala_2005 | not_relevant | 0 | 0 | The paper investigates the association between LTF gene variants and cognitive ageing, not the pharmacokinetics or pharmacodynamics of lactoferrin as a drug. |
| popPK | Kai_2002 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of lactoferrin's bactericidal activity and does not report any pharmacokinetic parameters. |
| popPK | Kamoshida_2020 | irrelevant | 0 | 0 | The paper is a microbiology/immunology study on bacterial clearance by neutrophils, not a pharmacokinetic study of lactoferrin. |
| popPK | Karami_2019 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for indinavir (the subject drug), using lactoferrin only as a delivery vehicle/coating agent, not as the subject of the PK analysis. |
| popPK | Khallou_1995 | irrelevant | 0 | 0 | The paper is a review of lipoprotein receptors where lactoferrin is mentioned only as an inhibitor of LSR, not as the subject of a pharmacokinetic study. |
| popPK | Kieckens_2015 | irrelevant | 0 | 0 | The study investigates the antibacterial efficacy of lactoferrin in clearing E. coli infection, not the pharmacokinetic disposition parameters (CL, V, etc.) of the lactoferrin molecule itself. |
| popPK | Kim_2023 | irrelevant | 2 | 1 | The study reports pharmacokinetic parameters (AUC, half-life) for the conjugate Lf-GL or the drug glycyrrhizin, not for lactoferrin as the subject drug. |
| PGx | King_2004 | not_relevant | 0 | 0 | The paper describes bacterial virulence mechanisms (NanA desialylation) affecting host proteins, not the effect of human gene variants on the pharmacokinetics or pharmacodynamics of lactoferrin as a drug. |
| popPK | Kolm_2006 | irrelevant | 0 | 0 | The study investigates the expression and mRNA levels of lactoferrin in horse endometrium, not its pharmacokinetic disposition parameters. |
| PGx | Komoriya_2007 | not_relevant | 0 | 0 | The paper studies the pharmacokinetics of lanoteplase, not lactoferrin, and does not report pharmacogenomic effects on lactoferrin parameters. |
| popPK | Kumar_2015 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for zidovudine (AZT) delivered via lactoferrin nanoparticles, not for lactoferrin itself. |
| popPK | Kumar_2017_2 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of anti-HIV drugs (zidovudine, efavirenz, lamivudine) loaded in lactoferrin nanoparticles, not the pharmacokinetics of lactoferrin itself. |
| popPK | Kumari_2017 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for Temozolomide (TMZ) delivered via lactoferrin nanoparticles, not for lactoferrin itself. |
| popPK | Lakshmi_2016 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drugs efavirenz and curcumin delivered via lactoferrin nanoparticles, not for lactoferrin itself. |
| popPK | Li_2023 | irrelevant | 0 | 0 | The study investigates the binding interaction and conformational changes of lactoferrin with chitosan oligosaccharides in vitro, not its pharmacokinetic disposition parameters. |
| PGx | Liu_2015 | not_relevant | 0 | 0 | The paper describes a PCR method for genotyping and mentions lactoferrin only as a PCR inhibitor in blood, not as a drug subject to pharmacogenomic analysis. |
| popPK | Lynge_2019 | irrelevant | 0 | 0 | The paper is a review of salivary defenses and oral microbiota, mentioning lactoferrin only as a constituent of saliva with antimicrobial properties, without reporting any pharmacokinetic parameters. |
| popPK | Madkour_2022 | irrelevant | 0 | 0 | The study evaluates the renoprotective efficacy of lactoferrin in a disease model (rhabdomyolysis/AKI) and reports biomarkers of kidney function (creatinine clearance), but does not report pharmacokinetic parameters (CL, V, t1/2) for lactoferrin itself. |
| popPK | Mahdi_2018 | irrelevant | 0 | 0 | The study focuses on the antibacterial and immunomodulatory efficacy of lactoferrin in a mouse pneumonia model, not on its pharmacokinetic disposition parameters. |
| popPK | Marín-Prida_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of C-Phycocyanin (C-PC) and Phycocyanobilin (PCB), not lactoferrin. |
| popPK | Masuda_1999 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of decorin, not lactoferrin; lactoferrin is only mentioned as an ineffective competitive inhibitor. |
| popPK | Mathur_2017 | irrelevant | 0 | 0 | The paper is a review of bacteriocin-antimicrobial synergy and does not contain any pharmacokinetic data for lactoferrin. |
| popPK | Matsumoto_1994 | irrelevant | 0 | 0 | The text is a review of physiologic factors in bacterial infections and mentions lactoferrin only as a component of natural mucosal defense, with no pharmacokinetic data. |
| popPK | McMichael_2000 | irrelevant | 0 | 0 | The paper is a review on vaccine development for Moraxella catarrhalis and mentions lactoferrin binding proteins as bacterial antigens, but contains no pharmacokinetic data for lactoferrin. |
| popPK | Meilinger_1999 | irrelevant | 0 | 0 | The study focuses on the metabolism of complement component C3 and its binding to LRP/alpha2MR, using lactoferrin only as a competitive ligand in binding assays, not as the subject of pharmacokinetic analysis. |
| popPK | Meillet_1989 | irrelevant | 0 | 0 | The study measures protein concentrations in tears and serum for diagnostic purposes in AIDS patients, not pharmacokinetic disposition parameters (CL, V, t1/2) of lactoferrin as a drug. |
| popPK | Mercola_2025 | irrelevant | 0 | 0 | The paper is a review of nanoliposomal nutrient delivery where lactoferrin is mentioned only as a ligand for targeting, not as the subject drug for PK parameter extraction. |
| popPK | Michaud-Levesque_2007 | irrelevant | 0 | 0 | The study investigates the cellular internalization mechanism of melanotransferrin, not the pharmacokinetics of lactoferrin, which is only used as an inhibitor in the assay. |
| popPK | Mokhtar_2022 | irrelevant | 0 | 0 | The study focuses on the formulation and in vitro cytotoxicity of a drug delivery system where lactoferrin is used as a targeting ligand, not on the pharmacokinetics of lactoferrin itself. |
| popPK | Moradi_2020 | irrelevant | 0 | 0 | The paper is a review of nanoformulations for neurodegenerative disorders and mentions lactoferrin only as a vehicle system, without reporting any quantitative pharmacokinetic parameters for lactoferrin itself. |
| popPK | Naim_2026 | irrelevant | 0 | 0 | The paper is a review of nanocarriers for phytochemicals (curcumin, resveratrol, etc.) in neurodegenerative diseases and does not study lactoferrin pharmacokinetics. |
| popPK | Ning_2021 | irrelevant | 0 | 0 | The study focuses on a nanozyme formulation where lactoferrin is a coating material, and no pharmacokinetic parameters for lactoferrin itself are reported. |
| popPK | Nisha_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the drug Imatinib Mesylate (IMS) loaded in nanoparticles, where lactoferrin serves only as a targeting ligand/modifier, not as the subject drug for PK parameter extraction. |
| popPK | Nojima_2008 | relevant | 8 | 2 | The study reports in vivo pharmacokinetic parameters (half-life, AUC, absorption) for PEGylated lactoferrin in rats, but specific numeric values for clearance or volume are not explicitly listed in the provided text, only fold-changes. |
| popPK | Nojima_2009 | relevant | 8 | 2 | The study reports in vivo pharmacokinetic properties (plasma half-life) for a lactoferrin conjugate in rats, but specific numeric values for clearance, volume, or absolute half-life are not provided in the text, only relative fold-changes. |
| popPK | Nongonierma_2013 | irrelevant | 0 | 0 | The study evaluates in vitro DPP-IV inhibitory and antioxidant properties of lactoferrin hydrolysates, not the pharmacokinetics of lactoferrin itself. |
| popPK | Notario_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for trimethoprim and sulfamethoxazole (cotrimoxazole), using lactoferrin only as a co-administered supplement to test for drug interactions, not as the subject drug. |
| PGx | Ooko_2015 | not_relevant | 0 | 0 | The paper investigates the correlation between iron-related gene expression (including lactoferrin) and the cytotoxicity (IC50) of artemisinin derivatives, not the pharmacokinetics or pharmacodynamics of lactoferrin itself. |
| popPK | Pan_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of alpha-asarone delivered by lactoferrin-modified nanoparticles, not the pharmacokinetics of lactoferrin itself. |
| popPK | Panda_2024 | irrelevant | 0 | 0 | The paper is a review of herbal nanoparticles for neurodegenerative disorders and mentions lactoferrin only as a nanostructure type, without reporting any quantitative pharmacokinetic parameters for lactoferrin. |
| popPK | Parameswaran_2011 | irrelevant | 0 | 0 | The study measures baseline concentrations of lactoferrin in sputum to assess immune response, not pharmacokinetic disposition parameters (CL, V, t1/2) following dosing. |
| popPK | Patel_2024 | irrelevant | 0 | 0 | The paper is a review on lipid-based drug delivery systems where lactoferrin is mentioned only as a surface modification agent, not as a subject drug for pharmacokinetic analysis. |
| popPK | Patras_2019 | irrelevant | 0 | 0 | The study focuses on the immunological mechanism of lactoferrin in treating UTI and does not report any pharmacokinetic parameters (CL, V, t1/2, etc.). |
| popPK | Peen_1998 | irrelevant | 2 | 0 | The study describes the mechanism of hepatic uptake and clearance (Kupffer cells vs hepatocytes) but does not report quantitative pharmacokinetic parameters such as clearance (CL), volume of distribution (V), or half-life. |
| popPK | Poli_2024 | irrelevant | 0 | 0 | The paper is a review on food processing effects on drug pharmacokinetics and does not report quantitative PK parameters for lactoferrin. |
| popPK | Prieels_1978 | irrelevant | 2 | 0 | The study describes the mechanism of hepatic clearance (receptor binding) in mice but does not report quantitative pharmacokinetic parameters such as clearance rate constants, volume of distribution, or half-life. |
| popPK | Rebeck_1995 | irrelevant | 0 | 0 | The paper is a mechanistic study on Alzheimer's disease pathology and receptor ligands, not a pharmacokinetic study of lactoferrin. |
| popPK | Reichhardt_2017 | irrelevant | 0 | 0 | The paper is a review of the SALSA molecule's immune functions and mentions lactoferrin only as a ligand, containing no pharmacokinetic data. |
| popPK | Rosa_1996 | irrelevant | 0 | 0 | The paper is a clinical study on ANCA in ulcerative colitis where lactoferrin is used only as an antigen for antibody characterization, not as a drug for pharmacokinetic analysis. |
| popPK | Ruan_2024 | irrelevant | 0 | 0 | The study focuses on the delivery of huperzine A for Alzheimer's disease, where lactoferrin is used only as a surface functionalization agent for the nanocarrier, not as the subject drug for PK analysis. |
| popPK | Saddam_2026 | irrelevant | 0 | 0 | The paper is a review of herbal nanomaterials for UTIs and mentions lactoferrin only as a diagnostic biomarker, not as a subject drug for pharmacokinetic analysis. |
| popPK | Sarkhel_2014 | irrelevant | 2 | 0 | The study is an in vitro drug release simulation using lactoferrin as a model protein, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, etc.) for lactoferrin in a biological system. |
| popPK | Shan_2026 | irrelevant | 0 | 0 | The study focuses on the mechanistic protective effects of lactoferrin against radiation-induced injury (pyroptosis/mitophagy) and does not report any pharmacokinetic parameters such as clearance, volume, or half-life. |
| PGx | Sharma_2014 | not_relevant | 0 | 0 | The paper studies gene expression levels in buffalo mammary glands, not the effect of human genetic variants on the pharmacokinetics or pharmacodynamics of lactoferrin. |
| popPK | Sharma_2025 | irrelevant | 0 | 0 | The paper is a review of lactoferrin as a drug delivery ligand and does not report quantitative pharmacokinetic parameters (CL, V, etc.) for lactoferrin itself. |
| popPK | Shiga_2015 | relevant | 8 | 2 | The study reports pharmacokinetic properties (half-life) for a lactoferrin fusion protein in vivo, but specific numeric values for clearance, volume, or the exact half-life of the fusion are not provided in the text, only a relative fold-change. |
| popPK | Shiga_2017 | irrelevant | 2 | 0 | The study describes a recombinant Fc fusion protein of lactoferrin and mentions improved pharmacokinetics/half-life, but no quantitative PK parameter values (CL, V, t1/2 numbers) are provided in the evidence. |
| popPK | Sinnis_1996 | irrelevant | 0 | 0 | The study investigates the mechanism of malaria sporozoite invasion and lipoprotein clearance, using lactoferrin only as a competitive inhibitor/comparator, and does not report quantitative pharmacokinetic parameters for lactoferrin. |
| PGx | Sitinjak_2026 | not_relevant | 0 | 0 | The paper investigates the antiviral and microbiome-modulating effects of lactoferrin in chickens but does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Soares_2003 | irrelevant | 0 | 0 | The study investigates protein-protein interactions (MG2 and lactoferrin) in saliva and contains no pharmacokinetic data or disposition parameters. |
| popPK | Su_2014 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of doxorubicin (DOX) encapsulated in nanoparticles, using lactoferrin only as a targeting ligand, and does not report PK parameters for lactoferrin itself. |
| popPK | Suzuki_2003 | irrelevant | 0 | 0 | The study measures lactoferrin as a neutrophil activation marker in response to exercise, not as a pharmacokinetic subject drug. |
| PGx | Tiwari_2012 | not_relevant | 0 | 0 | The paper reports the establishment of lacrimal gland cultures and their secretory function, but does not investigate any gene variants or pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of lactoferrin. |
| popPK | Toet_2014 | irrelevant | 0 | 0 | The study investigates autoantibodies to lactoferrin in pigs as a diagnostic marker for scabies, not the pharmacokinetics of lactoferrin. |
| popPK | Tosta_2021 | irrelevant | 0 | 0 | The paper is a review of respiratory defense mechanisms and does not report any pharmacokinetic parameters for lactoferrin. |
| PGx | Triantaphyllopoulos_2026 | not_relevant | 0 | 0 | The study analyzes temporal changes in lactoferrin expression in ewes based on breed, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of lactoferrin as a drug. |
| popPK | Tsokos_2003 | irrelevant | 0 | 0 | The paper is a forensic pathology review on immunohistochemical markers for sepsis, not a pharmacokinetic study of lactoferrin. |
| PGx | Tsuda_2002 | not_relevant | 0 | 0 | The paper reviews the cancer prevention mechanisms of bovine lactoferrin but does not report any pharmacogenomic effects (gene variants) on its pharmacokinetic or pharmacodynamic parameters. |
| PGx | Tsuda_2006 | not_relevant | 0 | 0 | The paper describes the chemopreventive mechanisms of bovine lactoferrin in animal models but does not report any pharmacogenomic effects (gene variants) on its pharmacokinetic or pharmacodynamic parameters. |
| popPK | Vareille_2011 | irrelevant | 0 | 0 | The paper is a review of airway epithelium defense mechanisms and does not report any pharmacokinetic parameters for lactoferrin. |
| popPK | Velliyagounder_2019 | irrelevant | 0 | 0 | The study investigates the antifungal efficacy of lactoferrin in a candidiasis model, not its pharmacokinetic disposition parameters. |
| popPK | Velusamy_2014 | irrelevant | 0 | 0 | The study focuses on the protective immunological effects of lactoferrin in a bacteremia model, not on its pharmacokinetic disposition parameters. |
| popPK | Versura_2006 | irrelevant | 0 | 0 | The study uses lactoferrin as a diagnostic biomarker for Sjögren's syndrome and does not report pharmacokinetic parameters. |
| popPK | Versura_2018 | irrelevant | 0 | 0 | The study uses lactoferrin as a diagnostic biomarker for Sjögren's syndrome and reports diagnostic performance metrics (AUC, OR), not pharmacokinetic parameters. |
| PGx | Videm_2012 | not_relevant | 0 | 0 | The paper investigates the association between LTF gene polymorphisms and coronary artery disease risk, not the pharmacokinetics or pharmacodynamics of lactoferrin as a therapeutic drug. |
| popPK | Voynow_2021 | irrelevant | 0 | 0 | The paper is a review of neutrophil elastase in lung disease and mentions lactoferrin only as a protein degraded by the enzyme, containing no pharmacokinetic data. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The study evaluates the immunological and microbiome effects of dietary lactoferrin in kittens, not its pharmacokinetic disposition parameters. |
| popPK | Weber-Dabrowska_2006 | irrelevant | 0 | 0 | The paper is a clinical case report describing the therapeutic efficacy of lactoferrin in treating an infection, with no pharmacokinetic modeling or quantitative disposition parameters (CL, V, t1/2) reported. |
| popPK | Wei_2012 | irrelevant | 0 | 0 | The study focuses on lactoferrin as a targeting ligand for liposomes, not on the pharmacokinetic parameters of lactoferrin itself. |
| PGx | Witczyńska_2025 | not_relevant | 0 | 0 | The paper discusses propranolol's interaction with lactoferrin as an off-target effect but does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Wu_2011 | irrelevant | 0 | 0 | The study investigates the immunological role of TLR2 and LTF in bacterial clearance, not the pharmacokinetic disposition parameters of lactoferrin. |
| popPK | Xia_2017 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of oleanolic acid (OA) delivered via lactoferrin nanoparticles, not the pharmacokinetic parameters of lactoferrin itself. |
| popPK | Xia_2026 | irrelevant | 0 | 0 | The paper is a systematic review of computational methods for nanoparticle transport across the blood-brain barrier, and lactoferrin is mentioned only as a surface ligand in a cited study, not as the subject of a pharmacokinetic parameter extraction. |
| popPK | Xu_2025 | irrelevant | 0 | 0 | The study focuses on the therapeutic efficacy of a drug delivery system (LNP) for Alzheimer's disease, not the pharmacokinetic disposition parameters of lactoferrin itself. |
| popPK | Yang_2020 | irrelevant | 0 | 0 | The study investigates the antibacterial and immunomodulatory effects of a peptide on bovine cells, with lactoferrin mentioned only as a gene marker for immune response, not as a subject drug for PK analysis. |
| popPK | Yassin_2016 | irrelevant | 0 | 0 | The study focuses on immunoinformatics and vaccine development for Moraxella catarrhalis, using a lactoferrin-binding protein peptide, and does not report pharmacokinetic parameters for lactoferrin. |
| popPK | Yayehrad_2021 | irrelevant | 0 | 0 | The paper is a review of nanotechnology applications for COVID-19 and mentions liposomal lactoferrin only as a potential therapeutic formulation without providing any pharmacokinetic data or quantitative disposition parameters. |
| popPK | Ye_2013 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of a model drug (IR-775) delivered by a lactoferrin-conjugated nanocarrier, not the disposition parameters of lactoferrin itself. |
| popPK | Yekula_2023 | irrelevant | 0 | 0 | The paper is a transcriptomic study of glioblastoma patients using dacomitinib, and lactoferrin (LTF) is only mentioned as a differentially expressed gene biomarker, not as a drug subject to pharmacokinetic analysis. |
| popPK | Zagulski_1998 | irrelevant | 0 | 0 | The study focuses on the antibacterial activity and clearance of E. coli, not the pharmacokinetic disposition parameters (CL, V, t1/2) of lactoferrin itself. |
| popPK | Zapata_2017 | irrelevant | 0 | 0 | The study investigates the metabolic and energy balance effects of dietary lactoferrin in rats, not its pharmacokinetic disposition parameters (CL, V, etc.). |
| popPK | Zhao_2017 | irrelevant | 0 | 0 | The paper is a mechanistic study on neutrophil polarization and therapeutic outcomes in intracerebral hemorrhage, not a pharmacokinetic study of lactoferrin. |
| popPK | Zimecki_2008 | irrelevant | 0 | 0 | The study is a pharmacodynamic/efficacy trial measuring bacterial clearance (CFUs) in mice, not a pharmacokinetic study reporting disposition parameters for lactoferrin. |
| popPK | de_2019 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of a microfluidic digestion system using lactoferrin as a model substrate, not a pharmacokinetic study reporting disposition parameters. |
| popPK | de_2021 | irrelevant | 0 | 0 | The study is a clinical cohort analysis of biomarkers in COVID-19 patients, not a pharmacokinetic study of lactoferrin as a drug. |
| popPK | van_2010 | irrelevant | 0 | 0 | The study investigates the immunomodulatory effects of a lactoferrin-derived peptide on monocyte differentiation and does not report any pharmacokinetic parameters for lactoferrin. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blactoferrin%5D&amp;body=Drug%3A%20lactoferrin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_lactoferrin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
