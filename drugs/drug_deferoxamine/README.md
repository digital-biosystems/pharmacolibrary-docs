<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;V03A&quot;,&quot;href&quot;:&quot;atc/V03A.md&quot;},{&quot;label&quot;:&quot;deferoxamine&quot;}]"></div>

# deferoxamine

- **generic name:** deferoxamine
- **ATC codes:** `V03AC01`
- **DrugBank:** [DB00746](https://go.drugbank.com/drugs/DB00746) · **PubChem:** [CID 2973](https://pubchem.ncbi.nlm.nih.gov/compound/2973)
- **molar mass:** 560.684 g/mol (C25H48N6O8) — DrugBank
- **groups:** approved, investigational

## About

Deferoxamine is an iron chelating agent used to treat thalassemia and conditions involving iron overload. The medication is widely used globally and appears on the WHO essential medicines list.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q419618](https://www.wikidata.org/wiki/Q419618), [Wikipedia](https://en.wikipedia.org/wiki/Deferoxamine?oldid=1382840244) (CC BY-SA 4.0) and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| deferoxamine | parent | 560.684 | C25H48N6O8 | DrugBank | [2973](https://pubchem.ncbi.nlm.nih.gov/compound/2973) | Bellanti_2016 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no reference value for covariates CSS_DFO, FE…</sub> | [Bellanti_2016_nlmixr2lib](drugs/drug_deferoxamine/Deferoxamine_Bellanti2016_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Bellanti F et al., Model-Based Optimisation of Deferoxamin…, Pharmaceutical research (2016) | [10.1007/s11095-015-1805-0](https://doi.org/10.1007/s11095-015-1805-0) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--red">Rejected</span> | [Bellanti_2016_Ferritin](drugs/drug_deferoxamine/pd_Bellanti_2016_Ferritin.md) | Serum ferritin ← deferoxamine · indirect response — drug stimulates the loss of Serum ferritin | — | Bellanti F et al., Model-Based Optimisation of Deferoxamin…, Pharmaceutical research (2016) | [10.1007/s11095-015-1805-0](https://doi.org/10.1007/s11095-015-1805-0) |
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Molina-Jijón_2012_Cr_VI_chelation](drugs/drug_deferoxamine/pd_Molina_Jij_n_2012_Cr_VI_chelation.md) | Cr(VI) chelation ← Deferoxamine · inhibition effect | — | Molina-Jijón E et al., Deferoxamine pretreatment prevents Cr(V…, Toxicology (2012) | [10.1016/j.tox.2011.11.003](https://doi.org/10.1016/j.tox.2011.11.003) |
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Simůnek_2005_DeltaPsim](drugs/drug_deferoxamine/pd_Sim_nek_2005_DeltaPsim.md) | mitochondrial membrane potential protection against H2O2-induced collapse (DeltaPsim) ← deferoxamin · direct Emax (saturable) effect | — | Simůnek T et al., SIH--a novel lipophilic iron chelator--…, Journal of molecular and ce… (2005) | [10.1016/j.yjmcc.2005.05.008](https://doi.org/10.1016/j.yjmcc.2005.05.008) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=deferoxamine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | skeletal muscle | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| absorption | small intestine | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | liver | `XDH` inhibitor | DrugBank actor |
| metabolism | small intestine | `XDH` inhibitor | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: APP (downregulator), Aluminum (chelator), Iron (chelator).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 08:38 | 0:02 | 1/0/0 | 0/3/0 | 0/0/0 | 3,320/119 | einfracz / qwen3.8-27b | 26 | 1/21 | 26/0 | 0 |

## Coverage

- **PubMed hits:** 219 matched, 115 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Lowe_2001_PAGE.pdf` | Philip Lowe, On mechanism based PK/PD modelling for…, PAGE (2001) | popPK | 5 |  |  | The paper describes a mechanistic PK/PD model for deferoxamine (Desferal) in thalassemic patients, but no quantitative parameter values (CL, V, etc.) are provided in the evidence text, which appears to be a summary of a conference presentation. |

<sub>queue written 2026-12-08 08:38 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Baskar_2026 | irrelevant | 0 | 0 | Deferoxamine is used only as a rescue agent in a mechanistic ferroptosis study of ebselen and doxorubicin, with no pharmacokinetic parameters reported. |
| PGx | Baskar_2026 | not_relevant | 0 | 0 | The paper investigates doxorubicin resistance mechanisms and deferoxamine is used only as a rescue agent to confirm ferroptosis, with no analysis of genetic variants affecting its pharmacokinetics or pharmacodynamics. |
| popPK | Bellanti_2014 | irrelevant | 0 | 0 | The paper studies deferiprone, not deferoxamine. |
| PGx | Bellanti_2014 | not_relevant | 0 | 0 | The paper investigates the pharmacokinetics of deferiprone, not deferoxamine, and does not report pharmacogenomic effects. |
| popPK | Bellanti_2017 | irrelevant | 0 | 0 | The study reports pharmacokinetics for deferiprone, not deferoxamine. |
| PGx | Bellanti_2017 | not_relevant | 0 | 0 | The paper focuses on deferiprone, not deferoxamine, and does not report pharmacogenomic effects. |
| popPK | Borella_2022 | irrelevant | 0 | 0 | This is a drug–disease model of ferritin/iron turnover for deferiprone and deferasirox; deferoxamine is only mentioned as a comparator, with no PK parameters for it. |
| popPK | Calvaruso_2014 | irrelevant | 0 | 0 | This is a clinical trial comparing the efficacy of iron chelators on serum ferritin levels, not a study reporting quantitative pharmacokinetic parameters (e.g., clearance, volume of distribution) for deferoxamine. |
| PGx | Calvaruso_2014 | not_relevant | 0 | 0 | The paper compares two drugs (deferiprone vs deferoxamine) in sickle cell disease and does not investigate genetic variants or pharmacogenomics affecting deferoxamine's PK/PD. |
| popPK | Cavalcanti_2025 | irrelevant | 0 | 0 | This is a medicinal-chemistry study of spiroacridine antimalarials with no deferoxamine PK data; deferoxamine is not mentioned and no disposition parameters exist. |
| popPK | Cheng_2024 | irrelevant | 0 | 0 | The study is mechanistic (cellular senescence and iron accumulation) and uses deferoxamine as a therapeutic agent in vitro/in vivo, not as a subject for pharmacokinetic parameter estimation. |
| PGx | Cheng_2024 | not_relevant | 0 | 0 | The paper studies the mechanism of cellular senescence in diabetic nephrosis using deferoxamine as a tool, but does not report any genetic variants or their effects on the drug's pharmacokinetics or pharmacodynamics. |
| popPK | Chirnomas_2009 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of deferasirox, using deferoxamine only as a baseline agent for chelatable iron assessment rather than as the subject drug for PK modeling. |
| PGx | Chirnomas_2009 | not_relevant | 0 | 0 | The study focuses on deferasirox, not deferoxamine, and does not report a genetic variant effect on PK parameters. |
| PGx | Comini_2008 | not_relevant | 0 | 0 | Paper studies parasite glutaredoxin biology; no gene variant effect on deferoxamine PK/PD parameters in humans. |
| popPK | Dadone_1982 | irrelevant | 0 | 0 | The study measures deferoxamine-induced urinary iron excretion as a diagnostic marker for hemochromatosis, not a pharmacokinetic parameter of the drug itself. |
| PGx | Dadone_1982 | not_relevant | 1 | 2 | The paper uses deferoxamine-induced urinary iron excretion as a diagnostic marker for hemochromatosis genotypes, but does not report a pharmacogenomic change in the pharmacokinetic or pharmacodynamic parameters of deferoxamine itself. |
| popPK | De_1988 | irrelevant | 0 | 0 | The paper reports on growth retardation and clinical outcomes in thalassemia patients, not pharmacokinetic disposition parameters like clearance or volume of distribution. |
| PGx | De_1988 | not_relevant | 0 | 0 | The paper reports growth retardation in patients with thalassemia major based on treatment timing and age, but does not report any pharmacogenomic (gene variant/genotype) effects on deferoxamine pharmacokinetics or pharmacodynamics. |
| popPK | Du_2025 | irrelevant | 0 | 0 | The paper focuses on senescent hepatocyte gene signatures in MASLD and does not study the pharmacokinetics of deferoxamine. |
| PGx | Du_2025 | not_relevant | 0 | 0 | The paper focuses on senescent hepatocytes in MASLD and identifies novel senolytics, with no analysis of deferoxamine's PK/PD parameters or gene-drug interactions. |
| popPK | Duong_1994 | irrelevant | 0 | 0 | The study investigates the mechanism of fluoride-induced vascular contraction in animal tissues and uses deferoxamine only as a reagent to test specificity, reporting no pharmacokinetic parameters. |
| PGx | Duong_1994 | not_relevant | 0 | 0 | The paper studies the mechanism of fluoride-induced vascular contractions and mentions deferoxamine only as a negative control that did not affect the response; it does not report any pharmacogenomic effect on deferoxamine's PK or PD. |
| popPK | Estrov_1988 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic assay of antiproliferative effects in cell lines, not a pharmacokinetic study, and no PK parameters are reported. |
| PGx | Estrov_1988 | not_relevant | 0 | 0 | The paper investigates in vitro synergistic cytotoxicity of deferoxamine in cell lines and does not report any pharmacogenomic effects on PK or PD parameters. |
| popPK | Fang_2020 | irrelevant | 0 | 0 | Natural products chemistry paper; deferoxamine E is an isolated siderophore with bioactivity assays, no PK parameters. |
| popPK | Febbraro_2012 | irrelevant | 0 | 0 | This is a mechanistic study on iron-dependent translational control of alpha-synuclein in cell lines, using deferoxamine only as an experimental tool (iron chelator), not analyzing its pharmacokinetics. |
| PGx | Febbraro_2012 | not_relevant | 0 | 0 | The paper investigates the biological mechanism of alpha-synuclein regulation by iron using deferoxamine as a tool, but does not report any pharmacogenomic effect on the pharmacokinetics or pharmacodynamics of deferoxamine itself. |
| popPK | Febbraro_2013 | irrelevant | 0 | 0 | The paper is a pharmacological study investigating neuroprotective effects and pathology in a rat Parkinson's model, reporting no quantitative pharmacokinetic parameters (CL, V, ka, etc.). |
| PGx | Febbraro_2013 | not_relevant | 0 | 0 | The study investigates the therapeutic efficacy of deferoxamine in a Parkinson's disease animal model and does not report any pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Fedulov_2026 | irrelevant | 0 | 0 | The paper is a theoretical literature synthesis on PFAS neurotoxicity and epigenetics, with no pharmacokinetic data for deferoxamine. |
| PGx | Fedulov_2026 | not_relevant | 0 | 0 | The paper discusses PFAS neurotoxicity mechanisms and does not mention deferoxamine or its pharmacokinetics/pharmacodynamics. |
| popPK | Finogenova_2026 | irrelevant | 0 | 0 | Review of radiolabeled nanoparticle theranostics; deferoxamine is not mentioned and no PK parameters for it appear. |
| popPK | Geroldinger_2017 | irrelevant | 0 | 0 | The paper investigates the mechanism of ascaridole activation in Leishmania, using deferoxamine only as an iron chelator to modulate the reaction, not as the subject of a pharmacokinetic study. |
| PGx | Geroldinger_2017 | not_relevant | 0 | 0 | The paper studies the mechanism of activation of ascaridole in Leishmania and uses deferoxamine as an experimental inhibitor, but does not report pharmacogenomic effects on the PK or PD of deferoxamine. |
| popPK | Goldstein_2003 | irrelevant | 0 | 0 | The study is an in-vitro toxicity study on neuron-like cells, and deferoxamine is used only as a protective co-administered chelator, with no pharmacokinetic parameters reported. |
| PGx | Goldstein_2003 | not_relevant | 0 | 0 | The paper studies the neuroprotective effect of deferoxamine against hemin toxicity in cell lines, not the impact of genetic variants on deferoxamine pharmacokinetics or pharmacodynamics. |
| popPK | Gordon_1989 | irrelevant | 2 | 0 | The study assesses iron excretion as a biomarker for efficacy rather than reporting quantitative pharmacokinetic parameters (CL, V, etc.) for deferoxamine. |
| PGx | Gordon_1989 | not_relevant | 0 | 0 | The paper investigates the efficacy of intranasal administration of deferoxamine but contains no mention of gene variants, genotypes, or pharmacogenomic factors. |
| popPK | Graier_1990 | irrelevant | 0 | 0 | This is an in-vitro mechanistic study investigating G-protein signaling in endothelial cells; deferoxamine is used only as an Al3+ chelator/comparator, and no pharmacokinetic parameters are reported. |
| PGx | Graier_1990 | not_relevant | 0 | 0 | The paper investigates the cellular signaling effects of sodium fluoride and uses deferoxamine as a chemical control to verify the role of aluminum complexes, not the pharmacogenomics of deferoxamine itself. |
| popPK | Gómez-Perales_2021 | irrelevant | 0 | 0 | no_text gate: only 59 chars of text extracted (&lt; 400) |
| PGx | Gómez-Perales_2021 | not_relevant | 0 | 0 | The paper discusses the myth of iodine allergy in nuclear medicine and does not mention deferoxamine, pharmacogenomics, or PK/PD parameters. |
| popPK | Halcrow_2024 | irrelevant | 0 | 0 | Deferoxamine is only used as an iron-chelator tool in in-vitro cell experiments; no PK parameters for deferoxamine are reported. |
| popPK | Hall_1994 | irrelevant | 0 | 0 | The study investigates the mechanism of cytotoxicity of V-ATPase inhibitors and iron chelation in rat osteoblasts in vitro, and does not report pharmacokinetic parameters for deferoxamine. |
| PGx | Hall_1994 | not_relevant | 0 | 0 | The paper discusses cell toxicity and iron uptake mechanisms of desferal but does not report pharmacogenomic effects on PK/PD parameters. |
| popPK | Hall_1995 | irrelevant | 0 | 0 | The study investigates the role of reactive oxygen intermediates in osteoclastic bone resorption using desferal (deferoxamine) only as a control agent, and it does not report any pharmacokinetic parameters for the drug. |
| PGx | Hall_1995 | not_relevant | 0 | 0 | The paper investigates the mechanism of action of PDTC and the role of iron chelation in bone resorption, with no mention of deferoxamine pharmacogenomics or specific PK/PD effects of deferoxamine. |
| PGx | Harmatz_2008 | not_relevant | 2 | 3 | No gene variant/genotype effect on deferoxamine PK/PD is reported; "genotype" refers to HCV viral genotype, and DFO molar efficacy changes relate to liver inflammation, not genetics. |
| popPK | Howley_2023 | irrelevant | 0 | 0 | The study focuses on the mechanistic enhancement of fluorescence in cell lines using deferoxamine as a chelator, not on the pharmacokinetic parameters of deferoxamine itself. |
| PGx | Howley_2023 | not_relevant | 0 | 0 | The paper studies the mechanism of deferoxamine as a fluorogenic agent for tumor diagnosis in cell lines and does not report any human genetic variants or their effects on deferoxamine's PK or PD parameters. |
| popPK | Jones_2023 | relevant | 8 | 0 | The paper describes a mechanistic PK model for a deferoxamine-based nanochelator in rats, but the specific numeric parameter values are not present in the provided evidence. |
| PGx | Jones_2023 | not_relevant | 0 | 0 | The paper reports standard preclinical pharmacokinetic modeling of a deferoxamine nanochelator in rats and contains no information on genetic variants or pharmacogenomics. |
| popPK | Kim_2023 | irrelevant | 0 | 0 | The study focuses on Kaempferol's hepatoprotective effects against oxidative stress, and deferoxamine is used only as a positive control/ferroptosis inhibitor, not as the subject of pharmacokinetic analysis. |
| PGx | Kim_2023 | not_relevant | 0 | 0 | The paper investigates kaempferol's hepatoprotective effects and uses deferoxamine only as a positive control inhibitor for ferroptosis, not as the subject of a pharmacogenomic study. |
| popPK | Kitchin_1983 | irrelevant | 0 | 0 | The study focuses on enzymatic regulation of heme synthesis and only mentions deferoxamine as a negative control/chelator without reporting any pharmacokinetic parameters. |
| PGx | Kitchin_1983 | not_relevant | 0 | 0 | The paper investigates the regulation of hepatic enzyme activities by iron chelators in rats and contains no pharmacogenomic data or analysis of genotype effects on deferoxamine's pharmacokinetics or pharmacodynamics. |
| popPK | Knippenberg_2016 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of rifampin, fusidic acid, and ciprofloxacin, and does not mention deferoxamine. |
| PGx | Knippenberg_2016 | not_relevant | 0 | 0 | The paper describes a bioanalytical method for antibiotics and does not mention deferoxamine or any pharmacogenomic effects. |
| popPK | Kontoghiorghes_2010 | irrelevant | 0 | 0 | The paper is a review discussing the efficacy and toxicity of deferasirox, with no quantitative pharmacokinetic parameters for deferoxamine or any other drug. |
| PGx | Kontoghiorghes_2010 | not_relevant | 0 | 0 | The paper reviews the efficacy and toxicity of deferasirox, not deferoxamine, and focuses on dosing rather than pharmacogenomic effects on PK/PD. |
| popPK | Kumar_2021 | irrelevant | 0 | 0 | This is a review of iodine-124 radiochemistry and immunoPET; deferoxamine appears only as a chelator for 89Zr labeling, with no PK parameters for deferoxamine itself. |
| popPK | Li_2022_2 | irrelevant | 0 | 0 | The paper is a preclinical imaging study using deferoxamine (DFO) merely as a chelator for radiolabeling an antibody, not as the subject drug for pharmacokinetic parameter estimation. |
| PGx | Li_2022_2 | not_relevant | 0 | 0 | The paper describes an imaging study of ABCG2 transporters in lung cancer xenografts and does not investigate the effect of genetic variants on the pharmacokinetics or pharmacodynamics of deferoxamine. |
| popPK | Li_2025 | irrelevant | 0 | 0 | Deferoxamine is used only as a mechanistic tool (ferroptosis inhibitor) in an in-vitro cell death study, with no pharmacokinetic parameters reported. |
| PGx | Li_2025 | not_relevant | 0 | 0 | The paper is a toxicology study on rotenone-induced cell death using deferoxamine as a control inhibitor, with no mention of genetic variants or pharmacogenomics. |
| popPK | Li_2026 | irrelevant | 0 | 0 | In vitro E. coli evolution study of drug resistance; deferoxamine is only one of many tested drugs, with no PK parameters. |
| popPK | Lima_2008 | irrelevant | 0 | 0 | The paper is an in-vitro study on the cytotoxic mechanisms of catechol in neuroblastoma cells, with deferoxamine used only as a modulator in mechanistic assays, reporting no pharmacokinetic parameters. |
| PGx | Lima_2008 | not_relevant | 0 | 0 | The paper studies the cytotoxicity of catechol and the role of deferoxamine in cell metabolism, not the effect of a genetic variant on deferoxamine's pharmacokinetics or pharmacodynamics. |
| popPK | Lin_2008 | irrelevant | 0 | 0 | The study focuses on HIF-1 regulation and mitochondrial inhibitors, using deferoxamine only as a positive control for HIF-1 stabilization, with no pharmacokinetic parameters reported. |
| PGx | Lin_2008 | not_relevant | 0 | 0 | The paper discusses a chemical screen for HIF-1 inhibitors and mentions deferoxamine only as an unrelated positive control for protein stabilization, containing no pharmacogenomic or pharmacokinetic data. |
| popPK | Liu_2021 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of cryptotanshinone-induced ferroptosis where deferoxamine is used only as a pharmacological tool (iron chelator) to validate the mechanism, not as the subject of PK analysis. |
| PGx | Liu_2021 | not_relevant | 0 | 0 | The paper investigates the mechanism of action of cryptotanshinone on HepG2 cells and mentions deferoxamine only as a reference inhibitor for ferroptosis, without reporting any pharmacogenomic effects on its PK or PD parameters. |
| popPK | Livermore_2013 | irrelevant | 0 | 0 | This is a mechanistic study in rat carotid body cells using deferoxamine as a hypoxia mimetic, not a pharmacokinetic study of deferoxamine. |
| PGx | Livermore_2013 | not_relevant | 0 | 0 | The study investigates the role of the A2b adenosine receptor in carotid body chemoreception under hypoxia, using deferoxamine only as a hypoxia mimetic agent, and does not report any pharmacogenomic effects on deferoxamine's pharmacokinetics or pharmacodynamics. |
| popPK | Lowe_2001_PAGE | relevant | 5 | 0 | The paper describes a mechanistic PK/PD model for deferoxamine (Desferal) in thalassemic patients, but no quantitative parameter values (CL, V, etc.) are provided in the evidence text, which appears to be a summary of a conference presentation. |
| popPK | Mansi_2022 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on glioma cell lines where deferoxamine is used only as a comparative iron chelator agent, not as the subject of pharmacokinetic analysis. |
| PGx | Mansi_2022 | not_relevant | 0 | 0 | The paper focuses on the interaction of ABCG2 and FECH with 5-aminolevulinic acid and lapatinib; deferoxamine is only used as a comparative control for iron chelation and is not the subject of a pharmacogenomic PK/PD analysis. |
| popPK | Matsuu_2008 | irrelevant | 0 | 0 | The study is an in vitro evaluation of anti-parasitic drug activity (IC50 values) against Babesia gibsoni, not a pharmacokinetic study of deferoxamine. |
| PGx | Matsuu_2008 | not_relevant | 0 | 0 | The paper evaluates in vitro drug efficacy against a parasite and does not contain any pharmacogenomic analysis or data regarding gene variants affecting the pharmacokinetics or pharmacodynamics of deferoxamine. |
| popPK | Mesaeli_2000 | irrelevant | 0 | 0 | This is an in-vitro mechanistic study on the effects of reactive oxygen species on cardiac enzymes, where deferoxamine is used only as a probe for hydroxyl radical scavenging, not as the subject of a pharmacokinetic analysis. |
| PGx | Mesaeli_2000 | not_relevant | 0 | 0 | The paper investigates the effect of oxidative stress on cardiac enzymes and mentions deferoxamine only to rule out hydroxyl radical involvement; it does not report any pharmacogenomic effect on deferoxamine's PK or PD parameters. |
| popPK | Mierzwicka_2024 | irrelevant | 0 | 0 | Deferoxamine is only used as a chelator/linker for 68Ga radiolabeling of PD-1 imaging probes; no PK parameters for deferoxamine itself are reported. |
| popPK | Molina-Jijón_2012 | irrelevant | 0 | 0 | The study evaluates nephroprotective mechanisms and Cr(VI) chelation, not the pharmacokinetic disposition parameters of deferoxamine. |
| PGx | Molina-Jijón_2012 | not_relevant | 0 | 0 | The study investigates the nephroprotective mechanism of deferoxamine against chromium toxicity in rats, not the effect of genetic variants on deferoxamine PK or PD. |
| popPK | Momin_2022 | irrelevant | 0 | 0 | Deferoxamine appears only as the PET chelator (p-SCN-Bn-Deferoxamine) for labeling IL-2 fusion proteins; no deferoxamine PK parameters are reported, and the numeric values present concern IL-2 fusions. |
| popPK | Nazari_2012 | irrelevant | 0 | 0 | The study investigates the neuroprotective mechanism of deferoxamine against oxidative stress in mice, not its pharmacokinetic profile. |
| PGx | Nazari_2012 | not_relevant | 0 | 0 | The paper studies the mechanism of sodium nitroprusside-induced brain oxidative stress in a mouse model and does not report any pharmacogenomic effects on deferoxamine's pharmacokinetics or pharmacodynamics. |
| popPK | Neiveyans_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of an anti-transferrin receptor antibody (H7), and deferoxamine is mentioned only as a reference compound for in vitro sensitivity testing, with no PK parameters reported for it. |
| PGx | Neiveyans_2019 | not_relevant | 0 | 0 | The paper investigates an anti-transferrin receptor 1 antibody, not deferoxamine, and reports no pharmacogenomic effects on deferoxamine PK or PD. |
| popPK | Newman_1995 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of iron chelation efficacy against *Histoplasma capsulatum*, not a pharmacokinetic study of deferoxamine. |
| PGx | Newman_1995 | not_relevant | 0 | 0 | The paper compares the antifungal efficacy of VUF 8514 and deferoxamine against Histoplasma capsulatum but does not report any pharmacogenomic effects on PK/PD parameters. |
| popPK | Obrador_2026 | irrelevant | 0 | 0 | This is a review of radiomitigators with no pharmacokinetic parameters for deferoxamine reported. |
| popPK | Odje_2024 | irrelevant | 0 | 0 | This is a review of Cell Painting assays and machine learning for compound activity/toxicity prediction, with no deferoxamine PK parameters reported. |
| popPK | Ogino_2011 | irrelevant | 0 | 0 | The study is a mechanistic in vitro investigation of porphyrin transport in cancer cells where deferoxamine is used only as a ferrochelatase inhibitor, not as a subject drug for PK analysis. |
| PGx | Ogino_2011 | not_relevant | 0 | 0 | The paper investigates the mechanism of protoporphyrin IX efflux via ABCG2 in photodynamic therapy and uses deferoxamine only as a tool to inhibit ferrochelatase, not as the primary drug of interest for a pharmacogenomic study. |
| popPK | Olsen_2026 | irrelevant | 0 | 0 | This is an in-vitro mechanistic study evaluating deferoxamine's effect on porphyrin synthesis and photodynamic therapy in cell lines, not a pharmacokinetic study reporting disposition parameters. |
| PGx | Olsen_2026 | not_relevant | 0 | 0 | The study investigates the pharmacodynamic effect of a drug combination (deferoxamine and lapatinib) on porphyrin levels in cell lines, but does not report a pharmacogenomic effect (gene variant/genotype) on the PK or PD of deferoxamine itself. |
| popPK | Ooko_2015 | irrelevant | 0 | 0 | The study investigates the cytotoxicity of artemisinin derivatives in cell lines, using deferoxamine only as a mechanistic iron chelator comparator, and contains no pharmacokinetic data for deferoxamine. |
| PGx | Ooko_2015 | not_relevant | 0 | 0 | The paper investigates the mechanism of action of artemisinins (ferroptosis) and uses deferoxamine as a chelator to confirm the mechanism, but does not report pharmacogenomic effects on the PK or PD parameters of deferoxamine itself. |
| popPK | Pang_2025 | irrelevant | 0 | 0 | The paper is a study on lamprey immunology and adipose tissue browning involving Natterin; deferoxamine is only used as an iron chelator in a mechanistic experiment, not as the subject of a pharmacokinetic study. |
| PGx | Pang_2025 | not_relevant | 0 | 0 | The paper focuses on the single-cell transcriptome of lampreys and the role of Natterin in adipose tissue browning; it does not investigate the pharmacogenetics of deferoxamine. |
| popPK | Phan_1989 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic study on xanthine oxidase activity where deferoxamine is used only as a negative control for iron chelation, and no pharmacokinetic parameters are reported. |
| PGx | Phan_1989 | not_relevant | 0 | 0 | The paper investigates xanthine oxidase activity in endothelial cells and explicitly notes that deferoxamine did not inhibit the observed effects, so it does not report a pharmacogenomic effect on deferoxamine PK/PD. |
| popPK | Piffaretti_2019 | irrelevant | 0 | 0 | The study is an in-vitro investigation of PpIX fluorescence modulation in cell lines where deferoxamine is used as a mechanistic tool (iron chelator), not as the subject of a pharmacokinetic study. |
| PGx | Piffaretti_2019 | not_relevant | 0 | 0 | The paper investigates pharmacological modulation of PpIX fluorescence using deferoxamine as an iron chelator, but does not report any pharmacogenomic effects (gene variants) on the PK or PD parameters of deferoxamine. |
| popPK | Piffaretti_2020 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of PpIX fluorescence modulation in glioblastoma cell lines, where deferoxamine is used merely as a pharmacological modulator to inhibit ferrochelatase, not as the subject of a pharmacokinetic analysis. |
| PGx | Piffaretti_2020 | not_relevant | 0 | 0 | The paper investigates PpIX fluorescence modulation in glioblastoma using deferoxamine as an experimental tool to inhibit FECH, but does not report pharmacogenomic effects on the PK/PD of deferoxamine itself. |
| PGx | Pless_2012 | not_relevant | 0 | 0 | Paper studies deferoxamine as a cell-protective iron chelator in hepatocyte cold storage, with no gene variant/genotype/phenotype effect on PK or PD parameters. |
| popPK | Polymeris_2025 | irrelevant | 0 | 0 | This is a CT imaging/outcome study of perihematomal edema in ICH patients from the i-DEF trial; deferoxamine is only the trial treatment, with no PK parameters reported. |
| popPK | Pynam_2018 | irrelevant | 0 | 0 | The study evaluates the antioxidant and anti-inflammatory properties of marmelosin, using deferoxamine only as a positive control for antiproliferative activity in vitro, with no PK parameters reported. |
| PGx | Pynam_2018 | not_relevant | 0 | 0 | The paper studies a new compound (marmelosin) and mentions deferoxamine only as a positive control for antiproliferative activity, reporting no pharmacogenomic effects on PK/PD parameters. |
| popPK | Ratz_1990 | irrelevant | 0 | 0 | The study investigates the differential activation of rabbit femoral arteries by fluoride and aluminum fluoride, using deferoxamine only to chelate contaminating aluminum, with no pharmacokinetic parameters reported. |
| PGx | Ratz_1990 | not_relevant | 0 | 0 | The paper investigates the physiological effects of fluoride and aluminum fluoride on rabbit arteries, using deferoxamine only to chelate contaminating aluminum, not to analyze pharmacogenomic effects on deferoxamine pharmacokinetics or pharmacodynamics. |
| popPK | Refsnes_1999 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on cytokine synthesis in lung cells using deferoxamine only as a chelator, with no PK parameters. |
| PGx | Refsnes_1999 | not_relevant | 0 | 0 | The paper investigates the effect of fluoride and aluminum on cytokine synthesis in lung cells, using deferoxamine as a chelator to modulate the response, rather than reporting a pharmacogenomic effect on deferoxamine's PK or PD. |
| popPK | Regan_1993 | irrelevant | 0 | 0 | The study is an in vitro neurotoxicity assay where deferoxamine is used as a mechanistic comparator/protective agent, not as the subject of a pharmacokinetic analysis. |
| PGx | Regan_1993 | not_relevant | 0 | 0 | The paper reports the neuroprotective effect of deferoxamine on hemoglobin-induced toxicity in cell culture but does not report any pharmacogenomic variant or genotype affecting the PK/PD of deferoxamine. |
| popPK | Regan_1996 | irrelevant | 0 | 0 | The study investigates the neuroprotective effects of deferoxamine on hemoglobin-induced excitotoxicity in cell culture, not the pharmacokinetics of deferoxamine. |
| PGx | Regan_1996 | not_relevant | 0 | 0 | The paper investigates the neurotoxic effects of hemoglobin and glutamate agonists, and while deferoxamine is used as a chelator, the study does not report any pharmacogenomic effects on PK/PD parameters for deferoxamine. |
| popPK | Regan_1998 | irrelevant | 0 | 0 | The study is an in-vitro toxicology assay where deferoxamine is used as a mechanistic probe to assess oxidative stress, not as a subject for pharmacokinetic parameter estimation. |
| PGx | Regan_1998 | not_relevant | 0 | 0 | The paper investigates the toxicity of hemoglobin and the mechanism of deferoxamine in cell culture, but does not report any pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters in humans. |
| popPK | Regan_2004 | irrelevant | 0 | 0 | In vitro cell culture study of hemin neurotoxicity; deferoxamine is only a chelator treatment with no PK parameters reported. |
| popPK | Richardson_1993 | irrelevant | 0 | 0 | The paper investigates free radicals in Alzheimer's disease using deferoxamine only as an in-vitro mechanistic agent for mitochondrial protection, containing no pharmacokinetic parameters. |
| PGx | Richardson_1993 | not_relevant | 0 | 0 | The paper discusses free radicals in Alzheimer's disease and mentions deferoxamine's protective effects, but does not report on how gene variants or phenotypes affect the pharmacokinetics or pharmacodynamics of deferoxamine. |
| popPK | Salamat_2026 | irrelevant | 0 | 0 | A review of chitosan injectable hydrogels with no deferoxamine PK parameters or numeric disposition values. |
| PGx | Salazar_2025 | not_relevant | 0 | 0 | No gene variant/genotype/phenotype effects on deferoxamine PK/PD; paper studies engineered antibody variants, not pharmacogenomics. |
| popPK | San-Martín-Martínez_2022 | irrelevant | 5 | 0 | The paper is a review that discusses the pharmacokinetic properties of deferoxamine and suggests it could be modeled by a one-compartment model, but it does not report or provide any specific numeric quantitative disposition parameters (e.g., CL, Vd) in the provided evidence. |
| PGx | San-Martín-Martínez_2022 | not_relevant | 0 | 0 | The paper discusses the pharmacokinetics of deferoxamine in a general context of cardioprotection but does not report any gene variant or genotype affecting these parameters. |
| popPK | Shachar_2004 | irrelevant | 0 | 0 | The study focuses on the neuroprotective efficacy of a novel iron chelator (VK-28) using deferoxamine (Desferal) only as a mechanistic comparator for lipid peroxidation inhibition, without reporting any pharmacokinetic parameters for deferoxamine. |
| PGx | Shachar_2004 | not_relevant | 0 | 0 | The paper investigates the neuroprotective effects of a novel iron chelator (VK-28) in a rat model and does not involve deferoxamine or any pharmacogenomic analysis. |
| popPK | Sharma_2026 | irrelevant | 0 | 0 | The study is a mechanistic investigation of polyamines and ferroptosis where deferoxamine is used only as a tool compound (iron chelator) to test hypotheses, not as the subject of pharmacokinetic analysis. |
| PGx | Sharma_2026 | not_relevant | 0 | 0 | The paper focuses on the biological role of polyamines in iron buffering and ferroptosis, not on the pharmacokinetics or pharmacodynamics of deferoxamine as a drug in humans. |
| popPK | Simůnek_2005 | irrelevant | 0 | 0 | In-vitro cytoprotection study of a different chelator (SIH); deferoxamine is only a comparator with an EC50, no PK parameters. |
| popPK | Sinakos_2017 | irrelevant | 0 | 0 | The study is a clinical trial assessing the safety and efficacy of antiviral drugs for hepatitis C in thalassaemia patients; deferoxamine is only mentioned as background chelation therapy, and no PK parameters are reported. |
| PGx | Sinakos_2017 | not_relevant | 0 | 0 | The paper reports clinical outcomes of direct-acting antivirals, not a pharmacogenomic effect on the PK/PD of deferoxamine. |
| popPK | Smith_2013 | irrelevant | 0 | 0 | The paper is a review of chelation therapy for various metals and does not report any pharmacokinetic parameters for deferoxamine. |
| PGx | Smith_2013 | not_relevant | 0 | 0 | The paper reviews chelation therapy for various metals but does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of deferoxamine. |
| popPK | Svoboda_1986 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of enzyme activity (Na,K-ATPase) and does not report pharmacokinetic parameters for deferoxamine. |
| PGx | Svoboda_1986 | not_relevant | 0 | 0 | The study investigates the biochemical effect of catecholamines and chelators on Na,K-ATPase in brain and brown adipose tissue and does not report any pharmacogenomic effects on deferoxamine's PK or PD. |
| popPK | Tenenbein_1996 | irrelevant | 0 | 0 | The paper is a narrative review that explicitly states there are no quantitative data or dose-response studies to extract PK parameters from. |
| PGx | Tenenbein_1996 | not_relevant | 0 | 0 | The paper is a general review of deferoxamine for iron poisoning and contains no pharmacogenomic analysis or genotype-specific PK/PD data. |
| popPK | Tian_2025 | irrelevant | 0 | 0 | This is a chemoproteomic study of cysteine reactivity in cell lysates, not a pharmacokinetic study of deferoxamine. |
| PGx | Tian_2025 | not_relevant | 0 | 0 | The paper focuses on proteome-wide cysteine ligandability maps for 70 drugs, but it does not report any pharmacokinetic or pharmacodynamic parameters for deferoxamine, nor does it investigate gene variants affecting deferoxamine's profile. |
| popPK | Tsafack_1996 | irrelevant | 0 | 0 | The study focuses on the mechanism of antimalarial action and iron chelation properties in parasite cultures, not on the pharmacokinetic disposition parameters (CL, V, etc.) of deferoxamine. |
| PGx | Tsafack_1996 | not_relevant | 0 | 0 | The study investigates the chemical synergy between hydrazones and deferoxamine as antimalarials in parasite cultures and does not report any pharmacogenomic effects on PK or PD parameters in humans. |
| popPK | Uchijima_2026 | irrelevant | 0 | 0 | The study focuses on the mechanism of amodiaquine-induced liver injury, using deferoxamine only as a co-administered ferroptosis inhibitor and reporting no pharmacokinetic parameters for deferoxamine. |
| PGx | Uchijima_2026 | not_relevant | 0 | 0 | The paper focuses on the mechanism of amodiaquine-induced liver injury and the protective role of AADAC/deferoxamine, rather than reporting how a genetic variant alters the PK or PD of deferoxamine itself. |
| popPK | Van_1999 | irrelevant | 0 | 0 | Deferoxamine is used only as a mechanistic chelating agent in an in-vitro oxidative stress study, with no pharmacokinetic parameters reported. |
| PGx | Van_1999 | not_relevant | 0 | 0 | The study investigates oxidative stress and neuroprotection in the brain, using deferoxamine as a control chelator, but does not report any pharmacogenomic effects on deferoxamine's PK or PD parameters. |
| popPK | Vanderveldt_2004 | irrelevant | 0 | 0 | The study is an in vitro neurotoxicity assay where deferoxamine is used only as a co-treatment (iron chelator) to block cell death, and no pharmacokinetic parameters for deferoxamine are reported. |
| PGx | Vanderveldt_2004 | not_relevant | 0 | 0 | The paper studies the neurotoxicity of hemoglobin variants in cell culture and mentions deferoxamine only as a mechanism-blocking agent, not as a drug with a pharmacogenomic effect on PK/PD. |
| popPK | Visser_2004 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of transferrin receptor modulation where deferoxamine is used as a modulator, not as the subject drug for pharmacokinetic analysis. |
| PGx | Visser_2004 | not_relevant | 0 | 0 | The paper studies the effect of deferoxamine on transferrin receptor expression in cell cultures, not the effect of a gene variant on the PK or PD of deferoxamine. |
| popPK | Wada_2014 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic assay measuring chelation efficacy (EC50), not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| PGx | Wada_2014 | not_relevant | 0 | 0 | The paper describes an in vitro assay for measuring chelation activity and reports no pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of deferoxamine. |
| PGx | Wang_2017 | not_relevant | 2 | 3 | DFO's effect on PpIX fluorescence is a drug-drug/cell biology interaction, not a gene variant/genotype effect on DFO PK/PD. |
| popPK | Wiggers_2008 | irrelevant | 0 | 0 | The study investigates the mechanism of mercury's effect on vascular reactivity using deferoxamine only as a pharmacological tool to inhibit reactive oxygen species, not as the subject drug for PK modeling. |
| PGx | Wiggers_2008 | not_relevant | 0 | 0 | The paper investigates the effect of mercury on vascular reactivity and uses deferoxamine as a pharmacological tool to test for ROS involvement, but does not report any gene variant or genotype affecting deferoxamine's PK or PD parameters. |
| popPK | Youdim_2004 | irrelevant | 0 | 0 | The paper focuses on in vitro mechanistic studies of monoamine oxidase (MAO) inhibition by iron chelators, including deferoxamine, and does not report any quantitative pharmacokinetic parameters (CL, V, t1/2) for the drug. |
| PGx | Youdim_2004 | not_relevant | 0 | 0 | The paper investigates the bifunctional pharmacological properties (MAO inhibition and iron chelation) of various iron chelators, including deferoxamine, but does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Zhang_2024 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on new ferroptosis inhibitors where deferoxamine is only used as a comparator; no PK parameters are reported. |
| PGx | Zhang_2024 | not_relevant | 0 | 0 | The paper focuses on the design and efficacy of novel ferroptosis inhibitors, mentioning deferoxamine only as a comparator, and does not investigate any pharmacogenomic effects on its PK/PD parameters. |
| popPK | Zheng_2005 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study of novel iron chelators (M30, HLA20, M32) where deferoxamine (desferal) is used only as a comparator for antioxidant activity, with no pharmacokinetic parameters reported. |
| PGx | Zheng_2005 | not_relevant | 0 | 0 | The paper describes the development and in vitro characterization of novel multifunctional neuroprotective drugs (iron chelator-MAO inhibitors) and does not report pharmacogenomic effects on deferoxamine PK or PD. |
| popPK | Zhou_2025 | irrelevant | 0 | 0 | This is a ferroptosis/cancer biology study of vorapaxar; deferoxamine appears only as an in-vitro iron chelator control, with no PK parameters. |
| popPK | unknown_2018 | irrelevant | 0 | 0 | no_text gate: only 125 chars of text extracted (&lt; 400) |
| PGx | unknown_2018 | not_relevant | 0 | 0 | The text is only a conference header and abstract title with no content regarding pharmacogenomics or deferoxamine PK/PD. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdeferoxamine%5D&amp;body=Drug%3A%20deferoxamine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_deferoxamine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 18:57 UTC</sub>
