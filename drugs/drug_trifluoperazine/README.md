<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N05A&quot;,&quot;href&quot;:&quot;atc/N05A.md&quot;},{&quot;label&quot;:&quot;trifluoperazine&quot;}]"></div>

# trifluoperazine

- **generic name:** trifluoperazine
- **ATC codes:** `N05AB06`
- **DrugBank:** [DB00831](https://go.drugbank.com/drugs/DB00831) · **PubChem:** [CID 5566](https://pubchem.ncbi.nlm.nih.gov/compound/5566)
- **molar mass:** 407.496 g/mol (C21H24F3N3S) — DrugBank
- **groups:** approved, investigational

## About

Trifluoperazine is a typical antipsychotic of the phenothiazine class used to treat schizophrenia and schizophreniform disorder. It is given orally in forms such as tablets or syrup. It is used in the United States, where it was approved for medical use.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q1752915](https://www.wikidata.org/wiki/Q1752915), [Wikipedia](https://en.wikipedia.org/wiki/Trifluoperazine?oldid=1384910147) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Chae_2014_Kv4_3](drugs/drug_trifluoperazine/pd_Chae_2014_Kv4_3.md) | Kv4.3 currents ← trifluoperazine · direct sigmoid Emax (Hill) effect | — | Chae YJ et al., Block of Kv4.3 potassium channel by tri…, Neuroscience letters (2014) | [10.1016/j.neulet.2014.06.045](https://doi.org/10.1016/j.neulet.2014.06.045) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Kim_2016_hNav1_5_current](drugs/drug_trifluoperazine/pd_Kim_2016_hNav1_5_current.md) | hNav1.5 current ← trifluoperazine · direct sigmoid Emax (Hill) effect | — | Kim DH et al., Trifluoperazine blocks the human cardia…, Biochemical and biophysical… (2016) | [10.1016/j.bbrc.2016.09.115](https://doi.org/10.1016/j.bbrc.2016.09.115) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by glm-5.3-flash, p(non-human) 1.00).">in vitro</span> | [Molins_2018_cell_growth_inhibition_of_PANC_1_cells](drugs/drug_trifluoperazine/pd_Molins_2018_cell_growth_inhibition_of_PANC_1_cells.md) | cell growth inhibition of PANC-1 cells ← trifluoperazine · direct sigmoid Emax (Hill) effect | — | Molins EAG et al., Assessment of Three-Drug Combination Ph…, The AAPS journal (2018) | [10.1208/s12248-018-0235-4](https://doi.org/10.1208/s12248-018-0235-4) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Whorton_1984_PGI2](drugs/drug_trifluoperazine/pd_Whorton_1984_PGI2.md) | elevated prostacyclin synthesis biomarker turnover ← trifluoperazine | — | Whorton AR et al., The role of calcium in the regulation o…, Lipids (1984) | [10.1007/BF02534603](https://doi.org/10.1007/BF02534603) |
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Nilius_1997_ICl_Ca](drugs/drug_trifluoperazine/pd_Nilius_1997_ICl_Ca.md) | calcium-activated chloride-current ← trifluoperazine · direct linear effect | — | Nilius B et al., Kinetic and pharmacological properties…, Cell calcium (1997) | [10.1016/s0143-4160(97)90089-0](https://doi.org/10.1016/s0143-4160(97)90089-0) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=trifluoperazine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` inhibitor | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` inhibitor | DrugBank actor |
| distribution | placenta | `ABCB1` inhibitor | DrugBank actor |
| distribution | testis | `ABCB1` inhibitor | DrugBank actor |
| metabolism | liver | `CYP1A2` substrate, `UGT1A4` substrate, `XDH` modulator | DrugBank actor |
| metabolism | small intestine | `XDH` modulator | DrugBank actor |
| excretion | kidney | `ABCB1` inhibitor | DrugBank actor |
| excretion | liver | `ABCB1` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: ADRA1A (target), CALM1 (inhibitor), CALM2 (inhibitor), CALM3 (inhibitor), CALY (target), DRD2 (target), S100A4 (inhibitor), TNNC1 (allosteric modulator).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-24 05:14 | 0:04 | 0/0/0 | 4/1/0 | 0/0/0 | 4,309/165 | einfracz / qwen3.8-27b | 19 | 7/12 | 19/0 | 0 |

## Coverage

- **PubMed hits:** 405 matched, 120 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Agre_1984 | irrelevant | 0 | 0 | The study investigates the in vitro binding affinity of trifluoperazine to calmodulin and its inhibition of ATPase, not its pharmacokinetic disposition parameters (CL, V, t1/2). |
| PGx | Agre_1984 | not_relevant | 0 | 0 | The study investigates the mechanism of calmodulin inhibition by bepridil and cetiedil, using trifluoperazine as a reference standard; it does not report any gene variant or genotype affecting the PK/PD of trifluoperazine. |
| popPK | Anderie_1996 | irrelevant | 0 | 0 | Trifluoperazine is used as a calmodulin antagonist in an in vitro study of pancreatic acinar cells, not as a subject for pharmacokinetic analysis. |
| PGx | Anderie_1996 | not_relevant | 0 | 0 | The study characterizes a Na+/H+ exchanger in rat pancreatic cells and does not report any pharmacogenomic effects on the pharmacokinetic or pharmacodynamic parameters of trifluoperazine. |
| popPK | Bertin_2023 | irrelevant | 0 | 0 | This is an in vitro drug-combination synergy machine learning study with no pharmacokinetic parameters for trifluoperazine. |
| popPK | Chae_2014 | irrelevant | 0 | 0 | The paper reports electrophysiological data on Kv4.3 channel block in CHO cells, not pharmacokinetic disposition parameters. |
| PGx | Chae_2014 | not_relevant | 0 | 0 | The paper examines the electrophysiological effect of trifluoperazine on potassium channels in cells and does not report any pharmacogenomic effects on drug pharmacokinetics or pharmacodynamics in humans. |
| popPK | Court_2005 | irrelevant | 0 | 0 | The paper describes the use of trifluoperazine as an in-vitro probe substrate for enzyme studies, not a pharmacokinetic study reporting disposition parameters. |
| PGx | Court_2005 | not_relevant | 1 | 0 | The paper identifies trifluoperazine as an isoform-selective probe for UGT1A4 to measure glucuronidation activity, but does not report a pharmacogenomic effect on the PK or PD of trifluoperazine itself. |
| popPK | Di_2005 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic assay focusing on UGT enzyme kinetics and selectivity, not population pharmacokinetic parameter estimation (CL, V, etc.). |
| PGx | Di_2005 | not_relevant | 0 | 0 | The paper describes a general UGT assay and identifies trifluoperazine as a substrate, but it does not report a pharmacogenomic effect (gene variant) on a specific PK/PD parameter. |
| popPK | Dong_2014 | irrelevant | 0 | 0 | This is an in vitro study investigating the inhibition of UGT1A isoforms by bakuchiol, using trifluoperazine merely as a substrate/probe for UGT1A4 rather than as the subject of a pharmacokinetic analysis. |
| PGx | Dong_2014 | not_relevant | 0 | 0 | The study focuses on the inhibition of UGT enzymes by bakuchiol; it does not investigate pharmacogenomic effects (gene variants/genotypes) on trifluoperazine. |
| popPK | Espinosa_1995 | irrelevant | 0 | 0 | The study investigates the membrane potential of mouse sperm in the context of calcium channels and uses trifluoperazine only as a pharmacological inhibitor to probe channel activity, not as a drug subject for pharmacokinetic analysis. |
| PGx | Espinosa_1995 | not_relevant | 0 | 0 | The paper studies the electrophysiology of mouse sperm membranes and does not involve pharmacogenomics or human PK/PD parameters for trifluoperazine. |
| popPK | Eugene_2021 | irrelevant | 0 | 0 | Pharmacovigilance FAERS disproportionality study of sedation/somnolence; no PK parameters for trifluoperazine reported. |
| popPK | Frolenkov_2001 | irrelevant | 0 | 0 | The study investigates the electrophysiological effects of trifluoperazine on guinea-pig cochlear hair cells, not its pharmacokinetic disposition parameters. |
| PGx | Frolenkov_2001 | not_relevant | 0 | 0 | The paper investigates the electrophysiological effects of a chemical compound (BDM) on guinea-pig cells and mentions trifluoperazine only as a control agent for phosphorylation studies; it does not report any pharmacogenomic effects on trifluoperazine's PK or PD parameters. |
| popPK | Fujiwara_2007 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of UGT enzyme kinetics, not a pharmacokinetic study of trifluoperazine disposition parameters. |
| PGx | Fujiwara_2007 | not_relevant | 0 | 0 | The paper investigates protein-protein interactions (heterodimerization) between UGT isoforms in a cell line system, not the effect of specific genetic variants on pharmacokinetic or pharmacodynamic parameters in humans. |
| PGx | Gagez_2012 | not_relevant | 3 | 3 | Trifluoperazine is only a probe substrate for UGT1A4 activity; genotyping covered UGT1A1*28 and UGT2B7, not UGT1A4, so no genotype effect on TFP glucuronidation is reported. |
| popPK | Ganapathi_1988 | irrelevant | 0 | 0 | The study focuses on the cellular pharmacokinetics and cytotoxicity of doxorubicin, using trifluoperazine as a modulator/calmodulin inhibitor rather than the subject of PK analysis. |
| PGx | Ganapathi_1988 | not_relevant | 0 | 0 | The study evaluates the interaction between trifluoperazine and doxorubicin in melanoma cells, focusing on drug resistance and cytotoxicity, but does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of trifluoperazine itself. |
| popPK | Gao_2019 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study focusing on the synthesis and in vitro anticancer activity of novel phenothiazine derivatives, using trifluoperazine only as a comparator for IC50 values, with no pharmacokinetic parameters. |
| PGx | Gao_2019 | not_relevant | 0 | 0 | The paper describes the design and synthesis of new phenothiazine derivatives as cancer drugs and compares their activity to trifluoperazine, but it does not investigate pharmacogenomic effects (gene variants) on the PK or PD of trifluoperazine itself. |
| popPK | Ghosheh_2002 | irrelevant | 0 | 0 | The study focuses on the metabolism of nicotine and cotinine, with trifluoperazine mentioned only as a UGT1A4 substrate for enzyme inhibition testing, not as the subject of pharmacokinetic analysis. |
| PGx | Ghosheh_2002 | not_relevant | 0 | 0 | The paper focuses on the pharmacokinetics of nicotine and cotinine; trifluoperazine is only used as a non-specific substrate to confirm the lack of enzyme inhibition, with no reporting of genetic effects on trifluoperazine PK or PD. |
| popPK | Gradinaru_2015 | irrelevant | 0 | 0 | Trifluoperazine is used solely as a probe substrate for in vitro UGT enzyme screening, not as the subject of a pharmacokinetic disposition study. |
| PGx | Gradinaru_2015 | not_relevant | 0 | 0 | The paper describes a method for UGT enzyme screening using trifluoperazine as a substrate but does not report pharmacogenomic effects on its PK or PD parameters. |
| popPK | Hashiba_2024 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of enzyme expression and activity in cell cultures, using trifluoperazine only as a probe substrate for UGT activity, and does not report pharmacokinetic disposition parameters (CL, V, etc.) for the drug. |
| PGx | Hashiba_2024 | not_relevant | 0 | 0 | The paper evaluates enzyme expression and activity in cell models but does not report pharmacogenomic effects of gene variants on trifluoperazine PK/PD parameters. |
| popPK | Haskew-Layton_2005 | irrelevant | 0 | 0 | This is an in-vitro mechanistic study using trifluoperazine as a calmodulin antagonist probe, not a pharmacokinetic study of trifluoperazine. |
| PGx | Haskew-Layton_2005 | not_relevant | 0 | 0 | The paper investigates the mechanism of H2O2 on astrocyte excitatory amino acid release, using trifluoperazine only as a pharmacological inhibitor of calmodulin, and contains no pharmacogenomic data. |
| popPK | Heckler_2014 | irrelevant | 0 | 0 | The study is an in vitro efficacy assessment of ivermectin against nematodes where trifluoperazine is used as a P-gp modulator/comparator, not a pharmacokinetic study of trifluoperazine. |
| PGx | Heckler_2014 | not_relevant | 0 | 0 | The study reports an in vitro interaction where trifluoperazine modulates the efficacy of ivermectin, not the pharmacokinetics or pharmacodynamics of trifluoperazine itself. |
| popPK | Herzer_1994 | irrelevant | 0 | 0 | The study investigates the electrophysiological effect of trifluoperazine on ion channels in Xenopus oocytes, not its pharmacokinetic disposition parameters. |
| PGx | Herzer_1994 | not_relevant | 0 | 0 | The paper investigates the direct ion channel blocking effects of trifluoperazine in a cell-free expression system (Xenopus oocytes) and does not report any pharmacogenomic interactions, genetic variants, or clinical PK/PD parameters. |
| popPK | Hirst_1995 | irrelevant | 0 | 0 | This is an in vitro mechanistic study using trifluoperazine solely as a calcium/calmodulin antagonist, with no pharmacokinetic parameters for trifluoperazine reported. |
| PGx | Hirst_1995 | not_relevant | 0 | 0 | The paper investigates the role of trifluoperazine as a calmodulin antagonist in cell signaling and does not report any pharmacogenomic effects of gene variants on the PK or PD of the drug. |
| PGx | Ji_2012 | not_relevant | 0 | 0 | In vitro enzyme inhibition study (efavirenz on UGTs) with no gene variant/genotype/phenotype effect on trifluoperazine PK/PD. |
| popPK | Jordan_2023 | irrelevant | 0 | 0 | A scoping review of breastfeeding/pharmacovigilance databases with no trifluoperazine PK parameters reported. |
| popPK | Kakehata_1993 | irrelevant | 0 | 0 | The paper investigates the cellular mechanism of acetylcholine response in guinea-pig hair cells, where trifluoperazine is used only as a calmodulin inhibitor, with no pharmacokinetic parameters reported. |
| PGx | Kakehata_1993 | not_relevant | 0 | 0 | The paper investigates the cellular mechanism of acetylcholine responses in guinea-pig cochlea and mentions trifluoperazine only as a calmodulin inhibitor, containing no pharmacogenomic data or PK/PD analysis of trifluoperazine. |
| popPK | Kaku_2004 | irrelevant | 0 | 0 | The study focuses on the in vitro metabolism of tamoxifen, using trifluoperazine only as a probe substrate to correlate enzyme activities, rather than reporting trifluoperazine's pharmacokinetic parameters. |
| PGx | Kaku_2004 | not_relevant | 0 | 0 | The study investigates the metabolic pathway of tamoxifen using trifluoperazine only as a control probe substrate for enzyme activity, not as the primary drug of interest for pharmacogenomic analysis. |
| popPK | Kassack_2000 | irrelevant | 0 | 0 | The paper is a molecular docking study on GRK2 inhibitors where trifluoperazine is used only as a known compound for validation, not for pharmacokinetic parameter estimation. |
| PGx | Kassack_2000 | not_relevant | 0 | 0 | The paper focuses on molecular modeling and in vitro GRK2 inhibition by trifluoperazine, not on pharmacogenomic effects on its in vivo PK/PD. |
| PGx | Kasteel_2020 | not_relevant | 3 | 2 | Trifluoperazine appears only as a UGT1A4 probe substrate for interindividual variability/uncertainty factors; the paper states polymorphism–PK relationships were rarely addressed and reports no genotype-specific PK effect for trifluoperazine. |
| popPK | Kayhan_2002 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effects of trifluoperazine on isolated smooth muscle contraction kinetics, not its pharmacokinetic disposition parameters. |
| PGx | Kayhan_2002 | not_relevant | 0 | 0 | The paper reports the direct pharmacological effect of trifluoperazine on smooth muscle contraction kinetics in rat tissue, without any involvement of genetic variants or pharmacogenomics. |
| popPK | Kerdpin_2009 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study of UGT enzyme mutants and does not report pharmacokinetic disposition parameters (CL, V, ka) for trifluoperazine in any species. |
| PGx | Kerdpin_2009 | not_relevant | 0 | 0 | The paper investigates structural determinants of UGT1A4/UGT2B10 substrate selectivity for trifluoperazine, not a pharmacogenomic association between human genetic variants and PK/PD parameters. |
| popPK | Khan_2000 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of calcium pumps and does not report pharmacokinetic parameters. |
| PGx | Khan_2000 | not_relevant | 0 | 0 | The paper investigates the pharmacological mechanism of action of trifluoperazine on Ca2+ pumps, not the effect of genetic variants on its pharmacokinetics or pharmacodynamics. |
| popPK | Kim_2016 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiology investigation of trifluoperazine's effect on sodium channels and does not report pharmacokinetic disposition parameters. |
| PGx | Kim_2016 | not_relevant | 0 | 0 | The paper investigates the electrophysiological mechanism of trifluoperazine on cardiac sodium channels and does not report any pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Kiyotaki_1984 | irrelevant | 0 | 0 | The paper is an in-vitro study on macrophage cell lines where trifluoperazine is used only as a metabolic inhibitor to block superoxide production, not as a subject for pharmacokinetic modeling. |
| PGx | Kiyotaki_1984 | not_relevant | 0 | 0 | The paper studies oxygen metabolism in macrophage clones and mentions trifluoperazine only as a metabolic inhibitor, without reporting any gene variant affecting its PK/PD. |
| popPK | Korprasertthaworn_2019 | irrelevant | 0 | 0 | The paper focuses on in vitro UGT inhibition by kinase inhibitors and does not involve trifluoperazine or report its pharmacokinetic parameters. |
| PGx | Korprasertthaworn_2019 | not_relevant | 0 | 0 | The paper focuses on the UGT inhibition properties of kinase inhibitors (dabrafenib, ibrutinib, etc.) and does not mention trifluoperazine or any pharmacogenomic variants affecting its PK/PD. |
| popPK | Kutsuno_2013 | irrelevant | 1 | 1 | Trifluoperazine is only a substrate in an in-vitro UGT N-glucuronidation assay (qualitative, Fig. 6); no PK disposition parameters for trifluoperazine are reported. |
| popPK | Laverdière_2011 | irrelevant | 0 | 0 | The study focuses on the in vitro metabolism of tacrolimus, and trifluoperazine is mentioned only as a probe substrate for UGT1A4, not as the subject drug for PK analysis. |
| PGx | Laverdière_2011 | not_relevant | 0 | 0 | The paper investigates the pharmacogenomics of tacrolimus metabolism, and trifluoperazine is only mentioned as a specific substrate for UGT1A4 inhibition, not as the drug whose PK/PD is being analyzed for genetic effects. |
| popPK | Lee_2015 | irrelevant | 0 | 0 | This is an in vitro study using trifluoperazine as a probe substrate for UGT1A4 activity, not a pharmacokinetic study reporting disposition parameters for trifluoperazine. |
| PGx | Lee_2015 | not_relevant | 0 | 0 | The paper describes an in vitro methodology for enzyme activity screening using trifluoperazine as a UGT1A4 probe substrate, but does not report in vivo pharmacokinetic or pharmacodynamic changes due to genetic variants. |
| popPK | Lee_2015_2 | irrelevant | 1 | 1 | The paper reports in vitro enzymatic inhibition data (IC50/Ki) for finasteride, not population pharmacokinetic parameters for trifluoperazine. |
| PGx | Lee_2015_2 | not_relevant | 0 | 0 | The paper discusses drug-drug interactions involving finasteride and UGT1A4, not the effect of gene variants/genotypes on trifluoperazine PK/PD. |
| popPK | Leite_2006 | irrelevant | 0 | 0 | Trifluoperazine is used only as an MDR modulator in a mechanistic study of transporter function in mice, not as the subject of a pharmacokinetic analysis. |
| PGx | Leite_2006 | not_relevant | 0 | 0 | The paper uses trifluoperazine as a modulator to study ABCB1 activity in thymocytes, not to assess PK/PD effects of trifluoperazine based on genetic variants. |
| popPK | Li_2021 | irrelevant | 0 | 0 | The paper is an in vitro mechanistic study on berberine in cancer cells where trifluoperazine is only mentioned as a clinical drug used for connectivity map (CMAP) comparison, with no pharmacokinetic parameters reported. |
| PGx | Li_2021 | not_relevant | 0 | 0 | The paper investigates the mechanism of berberine in colon cancer cells; trifluoperazine is mentioned only as a comparator in a connectivity map analysis, not as the drug subject of a pharmacogenomic study. |
| popPK | Limniatis_2021 | irrelevant | 0 | 0 | The study investigates the mechanism of cell death (collateral sensitivity) in cancer cells, not pharmacokinetic parameters. |
| PGx | Limniatis_2021 | not_relevant | 5 | 2 | The paper reports on drug sensitivity in cancer cell lines based on transporter expression, but does not report human pharmacokinetic or pharmacodynamic parameters modified by genetic variants. |
| popPK | Lin_1995 | irrelevant | 0 | 0 | The paper is an in vitro mechanistic study on phosphoinositide breakdown in glioma cells, not a pharmacokinetic study of trifluoperazine. |
| PGx | Lin_1995 | not_relevant | 0 | 0 | The study focuses on the mechanistic interaction of trifluoperazine with calmodulin in cells, not on pharmacogenomic (genotype-based) differences in PK or PD. |
| popPK | Liu_2016 | irrelevant | 0 | 0 | Trifluoperazine is used solely as an in vitro probe substrate for UGT1A4 inhibition assays, not as the subject of pharmacokinetic characterization. |
| PGx | Liu_2016 | not_relevant | 0 | 0 | The paper investigates flavanone inhibition of UGT enzymes using trifluoperazine as a probe, but does not report any association between human genetic variants (pharmacogenomics) and trifluoperazine PK/PD parameters. |
| popPK | Liu_2017 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of UGT enzyme inhibition where trifluoperazine is used only as a probe substrate, not as the subject of a pharmacokinetic parameter estimation. |
| PGx | Liu_2017 | not_relevant | 0 | 0 | The paper reports drug-drug interactions (inhibition of UGTs by vitamin A) using trifluoperazine as a probe, but does not report any pharmacogenomic effects of gene variants on PK/PD parameters. |
| popPK | Loureiro_2011 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of eslicarbazepine, using trifluoperazine only as a typical UGT1A4 substrate for correlation, not as the subject drug. |
| PGx | Loureiro_2011 | not_relevant | 0 | 0 | The paper investigates the metabolism of eslicarbazepine, using trifluoperazine only as a reference substrate for UGT1A4 activity, and does not report a pharmacogenomic effect on a PK/PD parameter for trifluoperazine. |
| popPK | Luciani_1993 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of myocardial contractility using trifluoperazine as a calmodulin antagonist, not a pharmacokinetic study. |
| PGx | Luciani_1993 | not_relevant | 0 | 0 | The paper studies the physiological effects of ischemia on cardiac muscle and uses trifluoperazine as a tool compound, but it does not investigate any genetic variant or genotype affecting the pharmacokinetics or pharmacodynamics of trifluoperazine. |
| popPK | Ma_2014 | irrelevant | 0 | 0 | The study is an in-vitro investigation of enzyme inhibition (UGT) using trifluoperazine as a probe substrate, not a pharmacokinetic study reporting disposition parameters for trifluoperazine. |
| PGx | Ma_2014 | not_relevant | 0 | 0 | The paper investigates herb-drug interactions involving UGT2B7 inhibition, not the effect of genetic variants (pharmacogenomics) on trifluoperazine PK/PD. |
| popPK | Marone_1986 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of calmodulin inhibition on histamine release, not a pharmacokinetic study reporting disposition parameters. |
| PGx | Marone_1986 | not_relevant | 0 | 0 | The paper investigates the in vitro mechanism of trifluoperazine as a calmodulin antagonist on histamine release and does not report any genetic variants or genotypes. |
| popPK | Massom_1990 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic binding assay of trifluoperazine to proteins (calmodulin and troponin C), not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| PGx | Massom_1990 | not_relevant | 0 | 0 | The paper investigates in vitro protein binding of trifluoperazine to calmodulin and troponin C, which is a mechanistic study unrelated to pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters in humans. |
| popPK | McMillen_1985 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of MJ-13859, using trifluoperazine only as a comparator for dopamine metabolism and receptor binding, without reporting trifluoperazine pharmacokinetic parameters. |
| PGx | McMillen_1985 | not_relevant | 0 | 0 | The paper compares a new drug (MJ-13859) to trifluoperazine in rats and does not report any genetic variants or genotypes affecting trifluoperazine pharmacokinetics or pharmacodynamics. |
| popPK | Mitsui_2000 | irrelevant | 0 | 0 | The paper is a mechanistic study of nitric oxide synthase in rat parotid glands where trifluoperazine is used only as a calmodulin antagonist, not as the subject of a pharmacokinetic analysis. |
| PGx | Mitsui_2000 | not_relevant | 0 | 0 | The paper characterizes nitric oxide synthase in rat parotid glands and uses trifluoperazine as a tool compound (calmodulin antagonist) to validate assay conditions; it does not study pharmacogenomics, human PK/PD, or the clinical effects of trifluoperazine. |
| popPK | Mohamed_2011 | irrelevant | 0 | 0 | The study is an in vitro investigation of herbal extract inhibition of UGT enzymes, not a pharmacokinetic study of trifluoperazine disposition. |
| PGx | Mohamed_2011 | not_relevant | 0 | 0 | The study investigates inhibition by herbal extracts on UGT enzymes, not the effect of gene variants or genotypes on trifluoperazine pharmacokinetics. |
| popPK | Molins_2018 | irrelevant | 0 | 0 | The study is an in-vitro pharmacodynamic assessment of drug interactions on cancer cells, not a pharmacokinetic study, and reports IC50 values rather than disposition parameters like clearance or volume. |
| PGx | Molins_2018 | not_relevant | 0 | 0 | The study investigates pharmacodynamic drug interactions in cancer cells but does not report any pharmacogenomic effects (gene variants or genotypes) on PK or PD parameters. |
| popPK | Molnár_1995 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of calmodulin binding by Vinca alkaloids, with trifluoperazine mentioned only as a reference antagonist, not a subject of PK analysis. |
| PGx | Molnár_1995 | not_relevant | 0 | 0 | The paper discusses in vitro calmodulin binding of Vinca alkaloids and only mentions trifluoperazine as a classic reference standard without reporting any pharmacogenomic effects on its PK/PD. |
| popPK | Nakajima_2002 | irrelevant | 0 | 0 | The study focuses on the in vitro metabolism of imipramine, and trifluoperazine is used only as a probe substrate for UGT1A4 activity correlation, not as the subject drug for PK parameter estimation. |
| PGx | Nakajima_2002 | not_relevant | 0 | 0 | The paper investigates the metabolism of imipramine and does not report pharmacogenomic effects on the PK/PD of trifluoperazine. |
| popPK | Nilius_1997 | irrelevant | 0 | 0 | The study investigates the pharmacological inhibition of calcium-activated chloride currents in cell cultures using trifluoperazine as a tool compound, not its pharmacokinetics. |
| PGx | Nilius_1997 | not_relevant | 0 | 0 | The paper studies calcium-activated chloride currents and the pharmacological effects of trifluoperazine on these currents, with no mention of gene variants or pharmacogenomic effects on PK/PD parameters. |
| popPK | Ondarza_2006 | irrelevant | 0 | 0 | The study reports in vitro antiproliferative effects (IC50/MIC) on parasites, not pharmacokinetic parameters. |
| PGx | Ondarza_2006 | not_relevant | 0 | 0 | The paper reports in vitro antiproliferative effects of drugs on protozoa, not pharmacogenomic effects on human PK or PD parameters. |
| popPK | Onoda_1989 | irrelevant | 0 | 0 | Trifluoperazine is used as a comparative calmodulin antagonist in an antitumor efficacy study, with no pharmacokinetic parameters reported for it. |
| PGx | Onoda_1989 | not_relevant | 0 | 0 | The paper studies the interaction of trifluoperazine with cisplatin in tumors but does not report any genetic or pharmacogenomic effects on PK/PD parameters. |
| popPK | Papadopoulos_1989 | irrelevant | 0 | 0 | The study is a biochemical characterization of calcineurin in cell cytoskeletons where trifluoperazine is used as a calmodulin inhibitor, not as the subject of a pharmacokinetic analysis. |
| PGx | Papadopoulos_1989 | not_relevant | 0 | 0 | The paper uses trifluoperazine as a chemical inhibitor to characterize calcineurin in adrenal cells and does not investigate genetic variants or pharmacogenomic effects on PK/PD parameters. |
| popPK | Papadopoulos_1990 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on protein kinase activity where trifluoperazine is used only as an inhibitor, not as a subject drug for pharmacokinetic analysis. |
| PGx | Papadopoulos_1990 | not_relevant | 0 | 0 | The paper discusses trifluoperazine as a calmodulin inhibitor in a biochemical assay, not as a therapeutic drug subject to pharmacogenomic variation affecting PK or PD. |
| popPK | Phillips_1989 | irrelevant | 0 | 0 | The study is a mechanistic in vitro receptor binding assay using trifluoperazine as a probe ligand to study local anesthetic effects, not a pharmacokinetic study of trifluoperazine disposition. |
| PGx | Phillips_1989 | not_relevant | 0 | 0 | The paper investigates the effect of trifluoperazine as a local anesthetic on TRH receptors, not the pharmacokinetics or pharmacodynamics of trifluoperazine itself influenced by genetic variants. |
| popPK | Popp_2022 | irrelevant | 0 | 0 | The paper is a review of clinical trials evaluating ivermectin for the treatment of COVID-19 and contains no data or discussion regarding trifluoperazine pharmacokinetics. |
| PGx | Popp_2022 | not_relevant | 0 | 0 | The paper reviews ivermectin for COVID-19 treatment and does not mention trifluoperazine or any pharmacogenomic effects. |
| popPK | Qi_2015 | irrelevant | 0 | 0 | The paper is an in-vitro UGT inhibition study where trifluoperazine is used only as a probe substrate for UGT1A4, not as the subject of a pharmacokinetic analysis. |
| PGx | Qi_2015 | not_relevant | 0 | 0 | The paper studies the inhibition of UGT enzymes by podophyllotoxin using trifluoperazine as a substrate, but does not report any pharmacogenomic effects (gene variants/genotypes) on PK/PD parameters of trifluoperazine. |
| popPK | Qian_2019 | irrelevant | 0 | 0 | The study investigates the antitumor efficacy and mechanism of action of trifluoperazine in colorectal cancer, not its pharmacokinetic parameters. |
| PGx | Qian_2019 | not_relevant | 0 | 0 | The study evaluates the antitumor efficacy of trifluoperazine in colorectal cancer cell lines and models, with no investigation into how genetic variants affect its pharmacokinetics or pharmacodynamics. |
| popPK | Qin_2009 | irrelevant | 0 | 0 | The study is mechanistic (in vitro/cellular) focusing on the drug's effect on ryanodine receptors, not on pharmacokinetic disposition parameters. |
| PGx | Qin_2009 | not_relevant | 0 | 0 | The paper investigates the pharmacological mechanism of trifluoperazine on cardiac RyR2 channels, not pharmacogenomic effects of genetic variants. |
| popPK | Raphael_1984 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of trifluoperazine's effect on gastric mucosa and reports IC50 values, not pharmacokinetic parameters like clearance or volume. |
| PGx | Raphael_1984 | not_relevant | 0 | 0 | The paper investigates the mechanism of action of trifluoperazine on frog gastric mucosa in vitro and does not involve human gene variants or pharmacogenomic effects. |
| popPK | Rasouli_2006 | irrelevant | 0 | 0 | This is an in-vitro mechanistic study of VLDL secretion in rat hepatocytes where trifluoperazine is used only as an adrenoceptor antagonist tool compound, not as the subject drug for PK analysis. |
| PGx | Rasouli_2006 | not_relevant | 0 | 0 | The paper studies the mechanism of action of trifluoperazine on VLDL secretion in rat hepatocytes and does not report pharmacogenomic effects (genotype-based differences) on PK or PD parameters. |
| popPK | Rosenberg_1994 | irrelevant | 0 | 0 | Trifluoperazine is only used as a pharmacological test agent (10 µM) in an in-vitro cortical culture study of adenosine/cAMP release; no PK parameters for trifluoperazine are reported. |
| popPK | Ruiz-Sanchez_2010 | irrelevant | 0 | 0 | The study is an in vitro pharmacological investigation of a mycotoxin's effect on insect muscle, where trifluoperazine is used only as a calmodulin inhibitor/co-treatment, not as the subject of pharmacokinetic analysis. |
| PGx | Ruiz-Sanchez_2010 | not_relevant | 0 | 0 | The paper investigates the physiological effects of the mycotoxin destruxin A on insect muscles and does not report any pharmacogenomic effects on the PK/PD of trifluoperazine. |
| popPK | Savineau_1991 | irrelevant | 0 | 0 | The paper is a pharmacological study on vascular smooth muscle contraction where trifluoperazine is used only as a calcium channel blocker/comparator, not as the subject of a pharmacokinetic study. |
| PGx | Savineau_1991 | not_relevant | 0 | 0 | The paper studies vascular smooth muscle contraction in response to phorbol esters and does not investigate the pharmacokinetics or pharmacodynamics of trifluoperazine or any gene variants. |
| popPK | Savineau_1994 | irrelevant | 0 | 0 | This is an in-vitro mechanistic study on bronchial smooth muscle where trifluoperazine is used as a pharmacological tool/antagonist, not a pharmacokinetic study of the drug's disposition. |
| PGx | Savineau_1994 | not_relevant | 0 | 0 | The paper studies the pharmacological properties of trifluoperazine on bronchial smooth muscle but does not report any genetic variants or pharmacogenomic effects. |
| popPK | Seo_2014 | irrelevant | 0 | 0 | Trifluoperazine is used as an in-vitro probe substrate for UGT1A4 activity, not as the subject drug for pharmacokinetic disposition parameter estimation. |
| PGx | Seo_2014 | not_relevant | 0 | 0 | The paper describes an in vitro method using trifluoperazine as a probe substrate for UGT1A4; it does not report the effect of genetic variants on trifluoperazine pharmacokinetics or pharmacodynamics. |
| popPK | Siebers_1990 | irrelevant | 0 | 0 | The paper describes in vitro calcium fluxes in plant membranes where trifluoperazine is used as a mechanistic tool, not a pharmacokinetic subject. |
| PGx | Siebers_1990 | not_relevant | 0 | 0 | The study investigates the mechanism of action of trifluoperazine on calcium channels in plant cells and does not report any pharmacogenomic effects on its pharmacokinetic or pharmacodynamic parameters in humans or animals. |
| popPK | Silver_1986 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study evaluating protein kinase inhibition, not a pharmacokinetic study of trifluoperazine. |
| PGx | Silver_1986 | not_relevant | 0 | 0 | The paper does not examine the effect of genetic variants or phenotypes on the pharmacokinetics or pharmacodynamics of trifluoperazine. |
| popPK | Sirci_2017 | irrelevant | 0 | 0 | This is a chemoinformatics/transcriptional network study with no pharmacokinetic parameters for trifluoperazine; it only appears as one of many compounds in the CMAP dataset. |
| PGx | Skryabin_2021 | not_relevant | 2 | 3 | Trifluoperazine is only mentioned as a CYP2D6-non-metabolized alternative; no gene-variant effect on its PK/PD parameters is reported. |
| popPK | Szallasi_1996 | irrelevant | 0 | 0 | This is an in vitro receptor binding study using trifluoperazine as a pharmacological modulator, not a pharmacokinetic study reporting disposition parameters. |
| PGx | Szallasi_1996 | not_relevant | 0 | 0 | The study describes in vitro binding interactions between trifluoperazine and vanilloid receptors in porcine tissue, but does not report any pharmacogenomic effects (genotype/phenotype associations) on PK or PD parameters in humans. |
| popPK | Taha_2022 | irrelevant | 0 | 0 | This is a study on heavy metal toxicity in rat detrusor muscle where trifluoperazine is used only as a pharmacological tool (calcium antagonist) in vitro, not as the subject of a pharmacokinetic investigation. |
| PGx | Taha_2022 | not_relevant | 0 | 0 | The study investigates the effects of heavy metals on detrusor muscle contractility in rats and uses trifluoperazine as a tool compound, but does not report pharmacogenomic differences in trifluoperazine's PK/PD parameters. |
| PGx | Torchia_2025 | not_relevant | 0 | 0 | Trifluoperazine is only mentioned as a preclinical agent for IIE; no gene variant effect on its PK/PD is reported. |
| popPK | Tseng_2009 | irrelevant | 0 | 0 | The paper focuses on the synthesis and anti-inflammatory activity of novel compounds, using trifluoperazine only as a positive control comparator without reporting its pharmacokinetic parameters. |
| PGx | Tseng_2009 | not_relevant | 0 | 0 | The paper discusses the synthesis and anti-inflammatory properties of furoimidazole derivatives, using trifluoperazine only as a positive control, and does not investigate any gene variant/genotype/phenotype effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Uchaipichat_2006 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of UGT enzyme selectivity and inhibition, not a pharmacokinetic study reporting disposition parameters (CL, V, t1/2) for trifluoperazine. |
| PGx | Uchaipichat_2006 | not_relevant | 0 | 0 | The paper characterizes trifluoperazine as a selective substrate for UGT1A4 and evaluates various inhibitors, but it does not link any specific genetic variants, genotypes, or phenotypes to the pharmacokinetics or pharmacodynamics of trifluoperazine. |
| popPK | Uno_2018 | irrelevant | 0 | 0 | The study focuses on the molecular characterization and in vitro glucuronidation activities of UGT1A enzymes in macaques, not on the population pharmacokinetic parameters of trifluoperazine. |
| PGx | Uno_2018 | not_relevant | 0 | 0 | The paper characterizes UGT enzymes in macaques and notes trifluoperazine glucuronidation was not catalyzed, but it does not report a specific gene variant or genotype causing a change in PK/PD parameters. |
| popPK | Uno_2020 | irrelevant | 0 | 0 | This is an in-vitro enzymology study characterizing UDP-glucuronosyltransferases in marmosets, not a pharmacokinetic study of trifluoperazine disposition. |
| PGx | Uno_2020 | not_relevant | 0 | 0 | The paper characterizes UGT enzymes in marmosets and mentions trifluoperazine glucuronidation but does not report human pharmacogenomic effects or specific PK/PD parameter changes based on genotype. |
| popPK | Urata_1985 | irrelevant | 0 | 0 | The paper is a mechanistic study on cell signaling using trifluoperazine as a calmodulin inhibitor, not a pharmacokinetic study. |
| PGx | Urata_1985 | not_relevant | 0 | 0 | The paper studies trifluoperazine as a calmodulin inhibitor in a cellular assay, not its PK/PD parameters in a pharmacogenomic context. |
| popPK | Veldhuis_1987 | irrelevant | 0 | 0 | The study focuses on calcium exchange in swine granulosa cells and uses trifluoperazine as a mechanistic inhibitor, not as a subject for pharmacokinetic analysis. |
| PGx | Veldhuis_1987 | not_relevant | 0 | 0 | The paper describes the effect of trifluoperazine on calcium exchange in cell cultures, not the pharmacokinetic or pharmacodynamic effects of the drug itself modulated by a genetic variant. |
| popPK | Wakamori_1993 | irrelevant | 0 | 0 | This is an in-vitro electrophysiology study on rat hippocampal neurons where trifluoperazine is used only as a calmodulin antagonist probe, not for pharmacokinetic analysis. |
| PGx | Wakamori_1993 | not_relevant | 0 | 0 | The paper investigates the mechanism of muscarinic ACh responses in rat neurons and uses trifluoperazine as a calmodulin antagonist, but it does not report any pharmacogenomic effects or changes in PK/PD parameters of trifluoperazine. |
| popPK | Walsky_2012 | irrelevant | 0 | 0 | The study is an in vitro mechanistic assay using trifluoperazine as a probe substrate for UGT1A4 activity, not a pharmacokinetic study of trifluoperazine disposition. |
| PGx | Walsky_2012 | not_relevant | 0 | 0 | The paper describes in vitro assays using trifluoperazine as a probe substrate to screen for UGT inhibitors and does not report pharmacogenomic effects of gene variants on trifluoperazine PK or PD. |
| popPK | Wang_2016 | irrelevant | 0 | 0 | Trifluoperazine is used as an in-vitro probe substrate to study UGT inhibition by sciadopitysin, not as the subject of a pharmacokinetic parameter study. |
| PGx | Wang_2016 | not_relevant | 0 | 0 | The study reports pharmacokinetic data (UGT1A1-mediated metabolism of trifluoperazine) but does not examine genetic variants or pharmacogenomic effects; it is a pharmacology/DDI study using recombinant enzymes. |
| popPK | Wang_2021 | irrelevant | 0 | 0 | Trifluoperazine is used as an in-vitro probe substrate for UGT inhibition, not the subject of a pharmacokinetic study. |
| PGx | Wang_2021 | not_relevant | 0 | 0 | The paper investigates drug-drug interactions involving belinostat and does not report any pharmacogenomic effects on trifluoperazine. |
| popPK | Wang_2022 | irrelevant | 0 | 0 | The study investigates cabozantinib's inhibition of UGTs using trifluoperazine as a substrate for in vitro enzymatic assays, not as a drug for which pharmacokinetic parameters are reported. |
| PGx | Wang_2022 | not_relevant | 0 | 0 | The paper investigates drug-drug interactions involving cabozantinib and does not report any pharmacogenomic effects on trifluoperazine. |
| popPK | Whorton_1984 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic study regarding calcium regulation of prostacyclin synthesis where trifluoperazine is used only as a pharmacological inhibitor (calmodulin antagonist), not as a subject for pharmacokinetic analysis. |
| PGx | Whorton_1984 | not_relevant | 0 | 0 | The paper studies the mechanism of prostacyclin synthesis using trifluoperazine as a pharmacological tool to inhibit calmodulin, rather than investigating a pharmacogenomic effect of genetic variants on trifluoperazine's PK or PD. |
| popPK | Williams_1996 | irrelevant | 0 | 0 | The paper studies the in vitro effect of trifluoperazine as a calmodulin antagonist on avian osteoclasts and does not report pharmacokinetic parameters for trifluoperazine. |
| PGx | Williams_1996 | not_relevant | 0 | 0 | The paper studies the pharmacological mechanism of trifluoperazine on osteoclasts and does not investigate any genetic variants or pharmacogenomic effects on its PK or PD. |
| popPK | Wright_1990 | irrelevant | 0 | 0 | The paper characterizes a Ca2+-ATPase enzyme in Paramecium and uses trifluoperazine only as a pharmacological inhibitor to test the enzyme's properties, containing no pharmacokinetic data for trifluoperazine. |
| PGx | Wright_1990 | not_relevant | 0 | 0 | The paper characterizes a calcium ATPase in Paramecium using trifluoperazine as an inhibitor, not the pharmacokinetics or pharmacodynamics of trifluoperazine in humans or pharmacogenomics. |
| popPK | Xie_2017 | irrelevant | 0 | 0 | Trifluoperazine is used as an in vitro probe substrate to test UGT1A4 activity, not as the subject drug for pharmacokinetic disposition parameter estimation. |
| PGx | Xie_2017 | not_relevant | 0 | 0 | The paper investigates in vitro inhibition of UGT enzymes by dietary compounds (ursolic acid/oleanolic acid) using trifluoperazine as a substrate, but does not report pharmacogenomic effects (gene variants/genotypes) on PK or PD parameters. |
| popPK | Yin_2021 | irrelevant | 0 | 0 | This is an in-vitro mechanistic study focusing on dabrafenib's inhibition of UGTs, using trifluoperazine only as a substrate for enzyme activity, with no PK disposition parameters reported for trifluoperazine. |
| PGx | Yin_2021 | not_relevant | 0 | 0 | The study focuses on drug-drug interactions between dabrafenib and UGT enzymes, not pharmacogenomic effects on trifluoperazine's PK/PD. |
| popPK | Zhang_2003 | irrelevant | 0 | 0 | The paper is a mechanistic study of calmodulin in osteoclastogenesis using trifluoperazine as a pharmacological antagonist, not a pharmacokinetic study of trifluoperazine. |
| PGx | Zhang_2003 | not_relevant | 0 | 0 | The paper studies the mechanism of action of trifluoperazine on osteoclasts and does not report any pharmacogenomic variations affecting its pharmacokinetics or pharmacodynamics. |
| popPK | Zhang_2017 | irrelevant | 0 | 0 | The study is an in-vitro and in-vivo mechanistic assessment of radiosensitivity and autophagy, containing no pharmacokinetic parameters for trifluoperazine. |
| PGx | Zhang_2017 | not_relevant | 0 | 0 | The paper investigates the mechanism of trifluoperazine's radiosensitizing effects in glioblastoma but does not report any pharmacogenomic associations or effects of genetic variants on its PK/PD. |
| popPK | de_2015 | irrelevant | 0 | 0 | The study is an in-vitro cytotoxicity and mechanism of action study (mitochondrial dysfunction) for phenothiazines, not a pharmacokinetic study reporting disposition parameters for trifluoperazine. |
| PGx | de_2015 | not_relevant | 0 | 0 | The paper investigates the cytotoxicity and structure-activity relationships of phenothiazines in rat liver mitochondria and cells, containing no human genetic data or pharmacogenomic effects on PK/PD parameters. |
| popPK | den_2017 | irrelevant | 0 | 0 | The paper is an in-vitro enzyme phenotyping study comparing UGT and CYP activities in human liver microsomes and hepatocytes, and does not report pharmacokinetic parameters for trifluoperazine. |
| PGx | den_2017 | not_relevant | 0 | 0 | The paper describes in vitro assay validation for UGT and CYP activities in hepatocytes and microsomes and does not mention trifluoperazine. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btrifluoperazine%5D&amp;body=Drug%3A%20trifluoperazine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_trifluoperazine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
