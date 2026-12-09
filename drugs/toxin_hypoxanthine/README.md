<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Uremic toxins&quot;,&quot;href&quot;:&quot;toxins/UREM.md&quot;},{&quot;label&quot;:&quot;Hypoxanthine&quot;}]"></div>

# Hypoxanthine

- **generic name:** Hypoxanthine
- **T3DB:** [T3D4150](http://www.t3db.ca/toxins/T3D4150) · **DrugBank:** [DB04076](https://go.drugbank.com/drugs/DB04076) · **PubChem:** [CID 790](https://pubchem.ncbi.nlm.nih.gov/compound/790)
- **groups:** investigational

## About

Hypoxanthine is a uremic toxin. Uremic toxins can be subdivided into three major groups based upon their chemical and physical characteristics: 1) small, water-soluble, non-protein-bound compounds, such as urea; 2) small, lipid-soluble and/or protein-bound compounds, such as the phenols and 3) larger so-called middle-molecules, such as beta2-microglobulin. Chronic exposure of uremic toxins can lead to a number of conditions including renal damage, chronic kidney disease and cardiovascular disease. …

- **Category:** Uremic Toxin, Food Toxin, Natural Toxin
- **Route of exposure:** endogenous, Ingestion, Dermal (contact)
- **Sources and uses:** Naturally produced by the body (endogenous).
- **Mechanism of toxicity:** Hypoxanthine is a poorly soluble compound. As a result high concentrations of serum hypoxanthine can lead to the formation of kidney stones which can, over the long term, induce kidney failure.
- **Health effects:** As a uremic toxin, this compound can cause uremic syndrome. Uremic syndrome may affect any part of the body and can cause nausea, vomiting, loss of appetite, and weight loss. …
- **Treatment:** Chronic Exposure: Kidney dialysis is usually needed to relieve the symptoms of xanthine toxicity until normal kidney function can be restored. …
- **Detected in:** amniotic fluid, blood, breast milk, cellular cytoplasm, cerebrospinal fluid, saliva, urine

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4150">T3DB T3D4150</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 68-94-0 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:17368">ChEBI 17368</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| Hypoxanthine | parent | 136.114 | C5H4N4O | PubChem | [790](https://pubchem.ncbi.nlm.nih.gov/compound/790) | Chu_2022 |
| Oxypurinol | metabolite | — (mass units only) | — | — | — | — |
| Uric acid | metabolite | 168.112 | C5H4N4O3 | PubChem | [1175](https://pubchem.ncbi.nlm.nih.gov/compound/1175) | Chu_2022 |
| Xanthine | metabolite | 152.113 | C5H4N4O2 | PubChem | [1188](https://pubchem.ncbi.nlm.nih.gov/compound/1188) | Chu_2022 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: parameter(s) whose unit cannot belong to their code left out: 'k30' 0.0043 l/h…</sub> | [Chu_2022_reference](drugs/toxin_hypoxanthine/Hypoxanthine_Chu2022_reference.md) | model (no simulator) | 1-compartment general linear | 4 | Chu WY et al., Semi-mechanistic Modeling of Hypoxanthi…, Clinical pharmacokinetics (2022) | [10.1007/s40262-022-01164-9](https://doi.org/10.1007/s40262-022-01164-9) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=hypoxanthine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | liver | `CYP1A2` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: PNP (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 11:48 | 36:15 | 1/0/0 | 0/0/0 | 0/0/0 | 629,525/45,525 | einfracz / qwen3.8-27b | 36 | 4/28 | 36/0 | 0 |

## Coverage

- **PubMed hits:** 328 matched, 149 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Carstensen_1999.pdf` | Carstensen U et al., Influence of genetic polymorphisms of b…, Scandinavian journal of wor… (1999) | pd | 5 | [10.5271/sjweh.445](https://doi.org/10.5271/sjweh.445) | [10505661](https://www.ncbi.nlm.nih.gov/pubmed/10505661) | metadata signals extractable PD data (exposure-response) |
| `Schwab_2001.pdf` | Schwab M et al., Pharmacokinetic considerations in the t…, Clinical pharmacokinetics (2001) | pgx | 7 | [10.2165/00003088-200140100-00003](https://doi.org/10.2165/00003088-200140100-00003) | [11707060](https://www.ncbi.nlm.nih.gov/pubmed/11707060) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Petru_2016.pdf` | Petru L et al., Genetic background of uric acid metabol…, Clinica chimica acta; inter… (2016) | pgx | 5 | [10.1016/j.cca.2016.06.007](https://doi.org/10.1016/j.cca.2016.06.007) | [27288985](https://www.ncbi.nlm.nih.gov/pubmed/27288985) | metadata signals extractable PGX data (ABCG2) |

<sub>queue written 2026-12-08 11:31 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Aaron_1996 | irrelevant | 0 | 0 | The paper focuses on hprt mutation frequencies in cynomolgus monkeys and does not report any toxicokinetic parameters (e.g., clearance, half-life, partition coefficients) for hypoxanthine. |
| PGx | Abidi_1987 | not_relevant | 0 | 0 | The paper describes basic transport metabolism in mosquito cells and does not report pharmacogenomic effects on the PK or PD of hypoxanthine as a drug. |
| popPK | Albertini_2020 | irrelevant | 0 | 0 | The paper is a review of mutagenicity biomonitoring assays using hypoxanthine-guanine phosphoribosyltransferase (HPRT) as a marker gene, not toxicokinetic parameters for the substance hypoxanthine. |
| popPK | Berry_2004 | irrelevant | 0 | 0 | The paper is a review of xanthine oxidoreductase mechanisms and disease implications, providing no quantitative toxicokinetic parameters (such as clearance, half-life, or partition coefficients) for hypoxanthine. |
| popPK | Bharadwa_2022 | irrelevant | 0 | 0 | Hypoxanthine is mentioned only as part of the housekeeping gene (HPRT) for qPCR normalization, not as the subject of toxicokinetic study. |
| PGx | Bitler_1986 | not_relevant | 0 | 0 | The paper studies the metabolic consequences of an HPRT gene deficiency (Lesch-Nyhan syndrome) on dopamine metabolism, not the pharmacokinetics or pharmacodynamics of hypoxanthine as a therapeutic drug. |
| PGx | Bocca_2018 | not_relevant | 0 | 0 | The paper describes a genetic association with plasma metabolite levels (hypoxanthine) in a disease context, not a pharmacogenomic effect on the PK or PD of hypoxanthine as a drug. |
| popPK | Bonini_2004 | irrelevant | 0 | 0 | The paper investigates the mechanism of radical production by xanthine oxidase and does not report any quantitative toxicokinetic parameters (such as half-life, clearance, or distribution volume) for hypoxanthine. |
| popPK | Brandicourt_1986 | irrelevant | 0 | 0 | Hypoxanthine is used solely as a radiolabeled tracer for measuring parasite growth inhibition, not as a subject substance for toxicokinetic parameter derivation. |
| PGx | Bruce_1984 | not_relevant | 0 | 0 | The paper describes bacterial genetics and sulphonamide potentiation, not human pharmacogenomics or hypoxanthine pharmacokinetics. |
| popPK | Carstensen_1999 | irrelevant | 0 | 0 | The paper studies the genotoxic effects of PAH exposure and uses HPRT mutation frequency as a biomarker, but does not report kinetic parameters for hypoxanthine. |
| PGx | Chau_2019 | not_relevant | 0 | 0 | The paper reports that fucoidan and fucoxanthin affect uric acid metabolism and xanthine oxidase activity, but it contains no information on gene variants or genotypes (pharmacogenomics). |
| popPK | Chen_2025 | irrelevant | 1 | 0 | The paper is an in vivo pharmacological study in mice where hypoxanthine is identified as a metabolite in a pathway affected by a botanical extract, but no toxicokinetic parameters (half-life, clearance, partition coefficients) for hypoxanthine are reported. |
| popPK | Chierrito_2014 | irrelevant | 0 | 0 | Hypoxanthine is used solely as a radiolabeled reagent ([3H]-hypoxanthine) for measuring parasite growth in an anti-malarial study, not as a subject of toxicokinetic analysis. |
| PGx | Cho_2025 | not_relevant | 0 | 0 | The paper describes a genetic variant (MOCS2) affecting a metabolic enzyme (Molybdenum cofactor synthesis) and the subsequent accumulation of endogenous metabolites (hypoxanthine/xanthine), but it does not report a pharmacokinetic or pharmacodynamic parameter of the exogenous drug hypoxanthine. |
| PGx | Chocair_1992 | not_relevant | 0 | 0 | The paper studies the metabolism of azathioprine, and hypoxanthine is mentioned only as part of the enzyme name (HGPRT), not as the drug being analyzed. |
| popPK | Coetzee_1994 | irrelevant | 0 | 0 | The paper is a mechanistic electrophysiology study using hypoxanthine as a substrate for xanthine oxidase to generate reactive oxygen species, and it reports no toxicokinetic parameters (half-life, clearance, etc.) for hypoxanthine. |
| PGx | Crenshaw_2026 | not_relevant | 0 | 0 | The paper reports a case of Molybdenum Cofactor Deficiency and discusses genetic variants, but it does not analyze how a gene variant affects the pharmacokinetics or pharmacodynamics of hypoxanthine, which is a metabolic intermediate, not a drug. |
| PGx | Crespi_1991 | not_relevant | 0 | 0 | The paper focuses on mutagenicity testing and enzyme expression levels, not the pharmacokinetics or pharmacodynamics of hypoxanthine. |
| PGx | Crespi_1991_2 | not_relevant | 0 | 0 | The paper studies the activation of tobacco nitrosamines (NNK) by CYP2D6 and its mutagenicity at the hypoxanthine-guanine phosphoribosyl transferase (HGPRT) locus; it does not measure the PK or PD of hypoxanthine as a drug. |
| PGx | Davidson_1989 | not_relevant | 0 | 0 | The paper describes genetic mutations causing the enzymatic inborn error HPRT deficiency, not the pharmacogenomics of hypoxanthine as a drug. |
| PGx | De_2005 | not_relevant | 0 | 0 | The paper describes a genetic defect in a metabolic enzyme (HPRT) affecting endogenous purine metabolism, not a pharmacokinetic or pharmacodynamic parameter of an administered drug. |
| PGx | Deswal_2017 | not_relevant | 2 | 0 | The paper discusses the interaction between Allopurinol and Thiopurines (AZA/6MP) and their metabolites (6MMP/6TG), but does not report pharmacogenomic effects on hypoxanthine PK/PD parameters. |
| popPK | Dewey_1977 | irrelevant | 0 | 0 | The paper describes a genetic model of HPRT deficiency and does not report quantitative toxicokinetic parameters (half-life, clearance, etc.) for hypoxanthine. |
| PGx | Ding_2021 | not_relevant | 0 | 0 | The paper investigates the effect of XO activity (an enzyme level, not a specific genetic variant) on the adverse effects of thiopurines (azathioprine/6-MP), not the PK/PD of hypoxanthine. |
| PGx | Du_2024 | not_relevant | 0 | 0 | The study investigates the pharmacological mechanism of Paeonia veitchii Lynch on hyperuricemia and xanthine oxidase inhibition in mice, but does not report any pharmacogenomic effects (gene variants) on the PK/PD of hypoxanthine or the herb. |
| PGx | Dumanskiy_2020 | not_relevant | 0 | 0 | The paper studies purine metabolism disturbances in cancer patients but does not report a specific gene variant affecting the pharmacokinetic or pharmacodynamic parameters of the drug hypoxanthine. |
| popPK | Er-Rajy_2025 | irrelevant | 0 | 0 | The paper is a computational study of novel triazole molecules as xanthine oxidase inhibitors, and hypoxanthine is mentioned only as a substrate for the enzyme, not as the subject of toxicokinetic analysis. |
| PGx | Fan_2025 | not_relevant | 0 | 0 | The study investigates a protein hydrolysate and does not report pharmacogenomic effects (gene variants) on the PK or PD of hypoxanthine. |
| PGx | Fang_2026 | not_relevant | 0 | 0 | The paper investigates the pharmacological effects of caraphenol A, not the pharmacogenomics of hypoxanthine. |
| popPK | Ford_1995 | irrelevant | 0 | 0 | The paper focuses on the synthesis and physicochemical properties of prodrugs of F-ddI, and hypoxanthine is mentioned only as the parent structure of F-ddI, not as the subject of toxicokinetic study. |
| PGx | Fu_2014 | not_relevant | 0 | 0 | The paper discusses HPRT1 mutations in Lesch-Nyhan disease, which is a genetic metabolic disorder involving hypoxanthine metabolism, but it does not report on the pharmacokinetics or pharmacodynamics of hypoxanthine as a drug candidate. |
| popPK | Gong_2024 | irrelevant | 0 | 0 | The paper investigates the therapeutic mechanism of berberine in uric acid nephropathy, using hypoxanthine only as a co-substance to induce the disease model, and does not report any quantitative kinetic parameters for hypoxanthine. |
| PGx | Guo_2023 | not_relevant | 0 | 0 | The study investigates the pharmacological effects of alpha-viniferin on uric acid levels and kidney injury in mice, but does not report any pharmacogenomic associations (gene variants affecting PK/PD) or specific PK/PD parameter changes attributed to genotype for hypoxanthine. |
| PGx | Habil_2022 | not_relevant | 0 | 0 | The paper focuses on beta-naphthylamine metabolism and toxicity, not the pharmacokinetics or pharmacodynamics of hypoxanthine. |
| PGx | Habil_2023 | not_relevant | 0 | 0 | The paper investigates benzidine metabolism and genotoxicity, not the pharmacokinetics or pharmacodynamics of hypoxanthine. |
| PGx | Habil_2024 | not_relevant | 0 | 0 | The paper investigates the genotoxicity of 3,4-dimethylaniline and the impact of NAT1 variants on its metabolism, not the pharmacokinetics or pharmacodynamics of hypoxanthine. |
| popPK | Huh_1976 | irrelevant | 0 | 0 | The paper investigates xanthine oxidase enzyme kinetics using hypoxanthine as a substrate to characterize allopurinol metabolism, rather than reporting the toxicokinetic parameters (half-life, clearance, etc.) of hypoxanthine itself as a xenobiotic. |
| popPK | Jonker_2014 | irrelevant | 0 | 0 | The paper studies sorption of hypoxanthine-3-N-oxide (a different compound) to activated carbon, not the toxicokinetics of hypoxanthine. |
| PGx | Kaddouri_2008 | not_relevant | 0 | 0 | The paper describes in vitro susceptibility testing of malaria parasites to antimalarial drugs, using hypoxanthine as a radiolabel for incorporation assays, rather than studying pharmacogenomic effects on the PK/PD of hypoxanthine itself. |
| PGx | Kelley_1969 | not_relevant | 0 | 0 | The paper describes a metabolic deficiency in hypoxanthine-guanine phosphoribosyltransferase, which is an enzyme involved in purine metabolism, not a pharmacokinetic or pharmacodynamic parameter of the drug hypoxanthine. |
| PGx | Kelley_2014 | not_relevant | 0 | 0 | The paper discusses metabolic disorders of purines and pyrimidines (specifically HPRT mutations), not pharmacogenomic effects on the PK or PD of hypoxanthine as a drug. |
| PGx | Kerstens_1994 | not_relevant | 0 | 0 | The study investigates the association between purine enzyme activity and response to azathioprine, not a pharmacogenomic effect on a PK/PD parameter of hypoxanthine. |
| PGx | Kim_2023 | not_relevant | 0 | 0 | The study investigates genetic associations with meat quality traits (nucleotide content) in chicken, not the pharmacokinetics or pharmacodynamics of hypoxanthine as a drug. |
| popPK | Kooij_1994 | irrelevant | 0 | 0 | The paper is a review of the enzyme xanthine oxidoreductase and its physiology, with no quantitative toxicokinetic parameters reported for hypoxanthine itself. |
| popPK | Koudriakova_1996 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of prodrugs of 2'-F-ara-ddI and 2'-F-ara-ddA, not hypoxanthine. |
| popPK | Krause_1998 | irrelevant | 0 | 0 | The paper is a genetic study on polymorphisms of the HGPRT gene and xenobiotic metabolism enzymes, containing no quantitative toxicokinetic parameters (half-life, clearance, etc.) for hypoxanthine. |
| PGx | Kuehn_1987 | not_relevant | 0 | 0 | The paper describes the generation of a mouse model for Lesch-Nyhan syndrome by mutating the HPRT gene, and does not evaluate the pharmacokinetics or pharmacodynamics of hypoxanthine or any other drug. |
| popPK | Liang_2023 | irrelevant | 0 | 0 | The paper is a state-of-the-science review of air pollution metabolomics that identifies hypoxanthine as a metabolite associated with exposure, but it does not report quantitative toxicokinetic parameters (e.g., half-life, clearance, rate constants) for hypoxanthine. |
| PGx | Liber_1991 | not_relevant | 0 | 0 | The paper studies the mutagenicity of a compound (2-amino-N6-hydroxyadenine) in cell lines and does not report pharmacogenomic effects on the PK or PD of hypoxanthine. |
| PGx | Liu_1993 | not_relevant | 0 | 0 | The paper discusses AZT (zidovudine) cytotoxicity and DNA polymerase expression, not hypoxanthine; hypoxanthine is mentioned only as a component of HAT selection medium. |
| PGx | Lu_2020 | not_relevant | 0 | 0 | The study investigates the mechanism of hypoxanthine metabolism (upregulation of ABCG2 by empagliflozin) in an animal model but does not report on the effect of a specific gene variant, genotype, or phenotype on the pharmacokinetics or pharmacodynamics of hypoxanthine. |
| PGx | Lu_2024 | not_relevant | 0 | 0 | The paper investigates the pharmacological effects of a herbal formula on hyperuricemia-induced nephropathy in mice and does not report pharmacogenomic effects (gene variants) on the PK or PD of hypoxanthine. |
| PGx | Luo_2022 | not_relevant | 0 | 0 | The study evaluates the anti-hyperuricemia effects of Moringa oleifera extracts in mice and does not report pharmacogenomic associations between gene variants and the PK/PD parameters of hypoxanthine. |
| popPK | Lyu_2025 | irrelevant | 0 | 0 | The paper is a clinical trial on gut microbiota changes after glucocorticoid administration, where hypoxanthine is mentioned only as a predicted microbial metabolite without any toxicokinetic parameter reporting for the substance itself. |
| PGx | Mai_2026 | not_relevant | 0 | 0 | The paper studies the anti-hyperuricemic effects of a plant extract in mice and does not report any gene variant, genotype, or phenotype influencing the pharmacokinetic or pharmacodynamic parameters of hypoxanthine. |
| popPK | McDiarmid_2011 | irrelevant | 0 | 0 | The paper is an epidemiological study on uranium exposure where hypoxanthine-guanine phosphoribosyl transferase (HPRT) is an assay endpoint, not the toxicokinetic subject substance hypoxanthine. |
| popPK | Mendrick_1983 | irrelevant | 0 | 0 | The paper concerns the production of monoclonal antibodies, and hypoxanthine appears only as part of the HAT selection medium for hybridomas, not as a substance undergoing toxicokinetic study. |
| PGx | Moon_2016 | not_relevant | 0 | 0 | The paper discusses thiopurine therapy and notes that HGPRT impact is low, but does not report a specific pharmacogenomic effect on the PK/PD of hypoxanthine itself. |
| popPK | Moriwaki_1999 | irrelevant | 0 | 0 | The paper is a review of enzyme histochemistry and does not report any quantitative toxicokinetic parameters (e.g., half-life, clearance, rate constants) for hypoxanthine. |
| popPK | Nagao_2018 | irrelevant | 0 | 0 | The paper reports qualitative findings on the secretion of hypoxanthine from adipose tissue under hypoxia but does not provide any quantitative kinetic parameters (such as rates, half-lives, or concentrations). |
| popPK | Neri_2006 | irrelevant | 0 | 0 | The paper is a review of epidemiological biomarkers in children and mentions hypoxanthine-guanine phosphoribosyltransferase (HPRT) only as a genetic assay name, not as the kinetic subject hypoxanthine. |
| PGx | Nguyen_2014 | not_relevant | 0 | 0 | The paper discusses epigenetic regulation of amyloid precursor protein in Lesch-Nyhan syndrome and does not report pharmacokinetic or pharmacodynamic effects of hypoxanthine influenced by genetic variants. |
| PGx | Nguyen_2022 | not_relevant | 0 | 0 | The paper reports antithrombin deficiency and cancer/thrombosis, and mentions hypoxanthine-guanine phosphoribosyltransferase (HPRT) only in the context of Lesch-Nyhan disease and vector construction, not as a drug subject to pharmacokinetic/pharmacodynamic analysis. |
| PGx | Nyhan_1976 | not_relevant | 0 | 0 | The paper describes Lesch-Nyhan syndrome (a metabolic disorder) and its behavioral symptoms, rather than a pharmacogenomic effect of a drug on PK/PD. |
| popPK | Olsen_1996 | irrelevant | 0 | 0 | The paper is a review on somatic mutation detection where hypoxanthine is only mentioned as part of the enzyme name (hypoxanthine-guanine phosphoribosyltransferase) in the context of genotoxicity biomarkers, not as a toxicokinetic subject. |
| PGx | Patel_2019 | not_relevant | 0 | 0 | The paper studies a pharmacokinetic herb-drug interaction in rats, not a pharmacogenomic effect on hypoxanthine; 'hypoxanthine' only appears as a gene name (HPRT) used for normalization in PCR. |
| popPK | Perera_1993 | irrelevant | 0 | 0 | The paper discusses hypoxanthine guanine phosphoribosyltransferase (HPRT) as an enzyme/genetic marker for mutation assessment in PAH exposure studies, and does not report kinetic parameters for the substance hypoxanthine. |
| PGx | Petru_2016 | not_relevant | 1 | 0 | The paper reports genetic variants in purine metabolism and urate transport genes associated with gout, but does not report a pharmacogenomic effect on the PK/PD of hypoxanthine. |
| popPK | Rać_2003 | irrelevant | 0 | 0 | The paper measures hypoxanthine as a metabolic biomarker in snail tissue to assess fluoride toxicity, rather than reporting kinetic parameters (half-life, clearance, etc.) for hypoxanthine as the subject substance. |
| popPK | Rice_2003 | irrelevant | 0 | 0 | The paper reports mutant frequencies in the HPRT gene as a biomarker of exposure, not toxicokinetic parameters (half-life, clearance, etc.) for the substance hypoxanthine. |
| PGx | Rinat_2006 | not_relevant | 0 | 0 | The paper describes the genetic mechanism of Lesch-Nyhan disease (HPRT deficiency) but does not report a pharmacokinetic or pharmacodynamic effect of a genotype on hypoxanthine as a drug. |
| popPK | Robeyns_2024 | irrelevant | 0 | 0 | The paper is a metabolomics study on Torin1 exposure where hypoxanthine is merely identified as an upregulated metabolite, providing no kinetic parameters for hypoxanthine itself. |
| PGx | Rozen_1977 | not_relevant | 0 | 0 | The paper describes a radiolabeling method to detect metabolic defects in cell cultures and does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of hypoxanthine as a drug. |
| PGx | Sanderson_2004 | not_relevant | 2 | 2 | The paper discusses TPMT pharmacogenetics for thiopurines (6-MP/AZA) and mentions hypoxanthine only as a metabolic intermediate in the context of enzyme competition, rather than reporting PK/PD parameters for hypoxanthine itself. |
| PGx | Santos_2020 | not_relevant | 0 | 0 | The paper reports plasma metabolite levels as biomarkers for dementia diagnosis, not pharmacogenomic effects on the PK or PD of the drug hypoxanthine. |
| popPK | Santos_2024 | irrelevant | 0 | 0 | The paper is an observational metabolomics study identifying hypoxanthine as a diagnostic biomarker for Parkinson's disease, reporting only statistical differences in levels (VIP, p-values) and not any quantitative toxicokinetic parameters such as half-life, clearance, or rate constants. |
| PGx | Sarafoglou_2010 | not_relevant | 0 | 0 | The paper reports on an inborn error of metabolism (HPRT deficiency) causing Lesch-Nyhan syndrome, not the pharmacogenomics of a drug's PK/PD. |
| PGx | Schwab_2001 | not_relevant | 1 | 5 | The paper discusses hypoxanthine-guanine phosphoribosyltransferase (HGPRT) as the enzyme metabolizing mercaptopurine to active compounds, but it does not report on pharmacogenomic variants of hypoxanthine itself or how genetic changes alter the PK/PD of hypoxanthine as a drug. |
| PGx | Seewald_1993 | not_relevant | 0 | 0 | The paper investigates the post-mortem breakdown of ATP in pork muscle, not the pharmacokinetics or pharmacodynamics of hypoxanthine as a drug. |
| PGx | Seinen_2013 | not_relevant | 0 | 0 | The study investigates the effect of allopurinol therapy on enzyme activities and metabolite levels, but does not report on the impact of genetic variants (pharmacogenomics) on the pharmacokinetics or pharmacodynamics of hypoxanthine. |
| popPK | Shamy_1995 | irrelevant | 0 | 0 | The paper studies the genetic effects of mercury exposure and uses the HGPRT assay as a biomarker for mutation frequency, not the toxicokinetics of the substance hypoxanthine. |
| PGx | Shi_2025 | not_relevant | 0 | 0 | The paper discusses gene mutations (hpt) in Staphylococcus aureus affecting antibiotic resistance, not human pharmacogenomic effects on the PK or PD of hypoxanthine. |
| popPK | Simmonds_1985 | irrelevant | 0 | 0 | The paper investigates metabolic pathways and xanthine oxidase activity in macrophages but does not report quantitative toxicokinetic parameters (such as half-life, clearance, or partition coefficients) for hypoxanthine. |
| PGx | Simone_2013 | not_relevant | 3 | 5 | The paper describes ITPA pharmacogenetics and its role in drug response generally, but does not specifically report a pharmacogenomic effect on the PK/PD of the drug 'hypoxanthine' itself. |
| popPK | Srám_2000 | irrelevant | 0 | 0 | The paper is a molecular epidemiology review discussing the hypoxanthine-guanine phosphoribosyltransferase (HPRT) gene as a biomarker for effect, but it does not report toxicokinetic parameters (e.g., half-life, clearance) for the substance hypoxanthine. |
| PGx | Stolk_1999 | not_relevant | 0 | 0 | The paper studies enzyme activities in SLE patients but does not involve the pharmacokinetics or pharmacodynamics of hypoxanthine as a drug, nor does it report a pharmacogenomic effect on a drug parameter. |
| PGx | Swann_2023 | not_relevant | 0 | 0 | The paper discusses metabolomic associations with ADHD and genetic influences on metabolite levels but does not report pharmacokinetic or pharmacodynamic effects of gene variants on the drug hypoxanthine. |
| popPK | Terao_2000 | irrelevant | 0 | 0 | The paper focuses on cloning and characterizing molybdo-flavoproteins (AOH1/AOH2) and reports that they lack hypoxanthine oxidizing activity; no quantitative kinetic parameters for hypoxanthine disposition are provided. |
| PGx | Tian_2026 | not_relevant | 0 | 0 | The paper investigates the effect of a tea extract on hypoxanthine-induced hyperuricemia in mice, not the effect of a human genetic variant on hypoxanthine pharmacokinetics or pharmacodynamics. |
| popPK | To_2026 | irrelevant | 0 | 0 | The paper reports in vitro enzyme inhibition (IC50) data for various compounds, including hypoxanthine as a co-isolate, but provides no toxicokinetic parameters such as half-life, clearance, or tissue distribution for hypoxanthine. |
| PGx | Tong_2025 | not_relevant | 0 | 0 | The paper studies the pharmacological effects of a herbal supplement on hyperuricemia and does not report any gene variants affecting the pharmacokinetics or pharmacodynamics of hypoxanthine. |
| popPK | Touré_2008 | irrelevant | 0 | 0 | Hypoxanthine is used solely as a radiolabeled tracer for measuring P. falciparum growth inhibition, not as the subject of toxicokinetic analysis. |
| popPK | Vidhya_2021 | irrelevant | 0 | 0 | The paper is a computational study identifying inhibitors of the HGPRT enzyme in Trypanosoma cruzi and does not report any kinetic parameters (half-life, clearance, etc.) for the substrate hypoxanthine. |
| popPK | Walker_2009 | irrelevant | 0 | 0 | The paper focuses on the genotoxicity of 1,3-butadiene and its metabolites, mentioning hypoxanthine only as the gene name (Hprt) for mutation analysis, not as the subject substance for kinetic parameter extraction. |
| PGx | Wang_2023 | not_relevant | 0 | 0 | The paper investigates the pharmacological effects of a plant extract on hyperuricemia and kidney injury but does not report any pharmacogenomic effect of a gene variant on the PK/PD of hypoxanthine. |
| PGx | Williams_1978 | not_relevant | 0 | 0 | The paper reports HGPRTase deficiency as a mechanism for resistance to 8-azaguanine, not a genetic effect on the PK/PD of hypoxanthine. |
| PGx | Xiao_2025 | not_relevant | 0 | 0 | The paper investigates the pharmacological effects of a herbal extract on uric acid metabolism and does not report any pharmacogenomic effects of gene variants on the PK or PD of hypoxanthine. |
| PGx | Xu_2022 | not_relevant | 0 | 0 | The paper investigates the mechanism of a traditional Chinese medicine (Cortex Phellodendri) in a mouse model and does not report any human pharmacogenomic effects (gene variant associations) on the PK or PD of hypoxanthine. |
| popPK | Yan_2023 | irrelevant | 0 | 0 | The paper focuses on the effect of gut microbiota on azathioprine/6-mercaptopurine therapy failure, and hypoxanthine appears only as part of an enzyme name (HPRT) or in the context of a different metabolite (6-thioxanthine), with no kinetic parameters for hypoxanthine itself reported. |
| PGx | Yanagawa_1994 | not_relevant | 0 | 0 | The paper investigates the mutagenic activation of heterocyclic amines by CYP1A2 and NAT2, not the pharmacokinetics or pharmacodynamics of hypoxanthine. |
| PGx | Yang_2026 | not_relevant | 0 | 0 | The paper describes the therapeutic effects of Perilla nanovesicles in an animal model and does not report any pharmacogenomic effects (gene variants influencing PK/PD) for hypoxanthine. |
| PGx | Yang_2026_2 | not_relevant | 0 | 0 | The study investigates the mechanism of honeysuckle peptides in treating hyperuricemia and does not report any pharmacogenomic effects (gene variants) on the pharmacokinetics or pharmacodynamics of hypoxanthine. |
| PGx | Yong_2022 | not_relevant | 0 | 0 | The paper investigates the pharmacodynamic effects of caffeic acid phenethyl ester on uric acid levels and transporter expression in mice, but it does not report any pharmacogenomic effects (gene variants changing drug PK/PD). |
| PGx | Yu_2024 | not_relevant | 0 | 0 | The paper investigates the therapeutic mechanism of luteolin in a hyperuricemia model and does not report any pharmacogenomic interactions or genetic variants affecting the PK/PD of hypoxanthine or luteolin. |
| popPK | Zairol_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for oxypurinol (an allopurinol metabolite) and discusses hypoxanthine only as a substrate for xanthine oxidase, providing no kinetic data for hypoxanthine itself. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The paper is a study on dietary phosphatidylinositol in shrimp, mentioning hypoxanthine only as a metabolite detected in a metabolomics analysis without reporting any kinetic parameters for it. |
| PGx | Zhang_2026_2 | not_relevant | 0 | 0 | The study investigates the pharmacological effects of Sour Tea extract on hyperuricemia in mice, not the impact of a specific gene variant on hypoxanthine pharmacokinetics or pharmacodynamics. |
| PGx | Zou_2024 | not_relevant | 0 | 0 | The paper investigates the causal relationship between serum metabolites and idiopathic pulmonary fibrosis using Mendelian randomization; it does not report pharmacogenomic effects on the PK or PD parameters of hypoxanthine as a drug. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bhypoxanthine%5D&amp;body=Drug%3A%20hypoxanthine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_hypoxanthine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-08 11:31 UTC</sub>
