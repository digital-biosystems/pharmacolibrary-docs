<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;R02A&quot;,&quot;href&quot;:&quot;atc/R02A.md&quot;},{&quot;label&quot;:&quot;gramicidin&quot;}]"></div>

# gramicidin

- **generic name:** gramicidin
- **ATC codes:** `R02AB30`
- **DrugBank:** [DB00027](https://go.drugbank.com/drugs/DB00027) · **PubChem:** [CID 45267103](https://pubchem.ncbi.nlm.nih.gov/compound/45267103)
- **molar mass:** 1811.253 g/mol (C96H135N19O16) — DrugBank
- **groups:** approved, investigational

## About

Gramicidin is an antibiotic medication used to treat throat infections. It is administered topically, ophthalmically, or auricularly in forms such as solutions, ointments, creams, or lozenges. Gramicidin is approved for use but is also classified as investigational.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q418980](https://www.wikidata.org/wiki/Q418980), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Enayathullah_2022_Relative_viral_RNA](drugs/drug_gramicidin/pd_Enayathullah_2022_Relative_viral_RNA.md) | Relative viral RNA (%) ← gramicidin S · direct sigmoid Emax (Hill) effect | — | Enayathullah MG et al., Gramicidin S and melittin: potential an…, Scientific reports (2022) | [10.1038/s41598-022-07341-x](https://doi.org/10.1038/s41598-022-07341-x) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by glm-5.3-flash, p(non-human) 0.90).">in vitro</span> | [Wang_2019_pancreatic_cancer_cell_proliferation_CCK_8_assay](drugs/drug_gramicidin/pd_Wang_2019_pancreatic_cancer_cell_proliferation_CCK_8_assay.md) | pancreatic cancer cell proliferation (CCK-8 assay) ← gramicidin A · inhibition effect | — | Wang RQ et al., The ionophore antibiotic gramicidin A i…, Cancer cell international (2019) | [10.1186/s12935-019-0862-6](https://doi.org/10.1186/s12935-019-0862-6) |
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Data from bacteria, fungi or plants, not measured in people (from an LLM reading of the title and abstract by glm-5.3-flash, p(non-human) 1.00).">other organism</span> | [Mogi_2008_cytochrome_bd_oxidase](drugs/drug_gramicidin/pd_Mogi_2008_cytochrome_bd_oxidase.md) | cytochrome bd-type quinol oxidase activity ← gramicidin S · inhibition effect | — | Mogi T et al., Gramicidin S identified as a potent inh…, FEBS letters (2008) | [10.1016/j.febslet.2008.05.031](https://doi.org/10.1016/j.febslet.2008.05.031) |
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Data from bacteria, fungi or plants, not measured in people (from an LLM reading of the title and abstract by glm-5.3-flash, p(non-human) 1.00).">other organism</span> | [Petersen_2020_TbAQP2](drugs/drug_gramicidin/pd_Petersen_2020_TbAQP2.md) | TbAQP2 glycerol permeability ← gramicidin · inhibition effect | — | Petersen LM et al., The Ionophores CCCP and Gramicidin but…, Cells (2020) | [10.3390/cells9102335](https://doi.org/10.3390/cells9102335) |
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Data from bacteria, fungi or plants, not measured in people (from an LLM reading of the title and abstract by glm-5.3-flash, p(non-human) 1.00).">other organism</span> | [Petersen_2020_TbAQP3](drugs/drug_gramicidin/pd_Petersen_2020_TbAQP3.md) | TbAQP3 glycerol permeability ← gramicidin · inhibition effect | — | Petersen LM et al., The Ionophores CCCP and Gramicidin but…, Cells (2020) | [10.3390/cells9102335](https://doi.org/10.3390/cells9102335) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=gramicidin).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` inhibitor/substrate | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` inhibitor/substrate | DrugBank actor |
| distribution | placenta | `ABCB1` inhibitor/substrate | DrugBank actor |
| distribution | testis | `ABCB1` inhibitor/substrate | DrugBank actor |
| excretion | kidney | `ABCB1` inhibitor/substrate | DrugBank actor |
| excretion | liver | `ABCB1` inhibitor/substrate | DrugBank actor |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-24 00:04 | 0:05 | 0/0/0 | 2/3/0 | 0/0/0 | 3,336/149 | einfracz / qwen3.8-27b | 16 | 0/13 | 16/0 | 0 |

## Coverage

- **PubMed hits:** 125 matched, 74 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abe_1994 | irrelevant | 0 | 0 | The paper uses gramicidin as a tool for electrophysiological recording (perforated patch-clamp) to study glycine responses, not as a subject drug for pharmacokinetic analysis. |
| PGx | Abe_1994 | not_relevant | 0 | 0 | The paper describes the use of gramicidin as a tool in electrophysiology (perforated patch-clamp) to study glycine receptors in rat neurons, not as a drug for which a pharmacogenomic effect on PK/PD is being analyzed. |
| popPK | Acharya_2013 | irrelevant | 0 | 0 | Gramicidin is only used as a model ion channel in an artificial bilayer assay; no pharmacokinetic parameters for gramicidin in any organism are reported. |
| popPK | Altimimi_2007 | irrelevant | 0 | 0 | Gramicidin is only used as an ionophore tool in an in vitro transporter study; no PK parameters for gramicidin are reported. |
| popPK | Amer_2025 | irrelevant | 0 | 0 | This is a review of buccal/sublingual peptide delivery platforms; gramicidin is not the subject drug and no PK disposition parameters (CL, V, half-life, model) for it appear. |
| popPK | Bancila_2009 | irrelevant | 0 | 0 | Gramicidin is used only as a depolarizing agent in an in-vitro neurochemistry study; no PK parameters for gramicidin are reported. |
| popPK | Belmeguenai_2000 | irrelevant | 0 | 0 | The paper studies the electrophysiological effects of neurotensin on frog pituitary cells, using gramicidin only as a tool for perforated patch recording, not as the subject drug for pharmacokinetic analysis. |
| PGx | Belmeguenai_2000 | not_relevant | 0 | 0 | The paper investigates the electrophysiology of neurotensin receptors and does not report a pharmacogenomic effect on the pharmacokinetics or pharmacodynamics of gramicidin. |
| popPK | Bhattarai_2014 | irrelevant | 0 | 0 | Gramicidin is used here as a permeabilizing agent for perforated-patch electrophysiology, not as the subject drug for pharmacokinetic analysis. |
| PGx | Bhattarai_2014 | not_relevant | 0 | 0 | The paper discusses serotonin's effect on GnRH neurons using gramicidin as a technical tool (perforated-patch), not gramicidin as a pharmacological drug subject to pharmacogenomic variation. |
| popPK | Bourinbaiar_1997 | irrelevant | 0 | 0 | The study is an in-vitro virology experiment measuring antiviral activity (IC50) against HSV, not a pharmacokinetic study. |
| PGx | Bourinbaiar_1997 | not_relevant | 0 | 0 | The paper describes the in vitro antiviral efficacy (IC50) of gramicidin on HSV without any pharmacogenomic or genetic component. |
| popPK | Calderon_2011 | irrelevant | 0 | 0 | The paper studies diffusion coefficients in molecular dynamics simulations of potassium in gramicidin A, not the pharmacokinetics of gramicidin as a drug. |
| PGx | Calderon_2011 | not_relevant | 0 | 0 | The paper analyzes diffusion coefficients in gramicidin A using molecular dynamics but does not report pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters of gramicidin as a drug. |
| popPK | Carucci_2023 | irrelevant | 0 | 0 | The paper reports population PK for TD-6450 (an NS5A inhibitor) and NITD609, not gramicidin; gramicidin is not the subject drug. |
| popPK | Centola_1998 | irrelevant | 0 | 0 | The study is an in-vitro investigation of gramicidin-D's effects on sperm motility and does not report any pharmacokinetic parameters such as clearance or volume of distribution. |
| PGx | Centola_1998 | not_relevant | 0 | 0 | The study investigates the dose-response effects of gramicidin-D on sperm motion and acrosome status in fertile donors, containing no information on genetic variants, genotypes, or pharmacokinetic/pharmacodynamic changes mediated by pharmacogenomics. |
| popPK | Chen_1996 | irrelevant | 0 | 0 | The paper is an electrophysiology study using gramicidin as a reagent for patch clamp experiments to study GABA receptors, not a pharmacokinetic study of gramicidin disposition. |
| PGx | Chen_1996 | not_relevant | 0 | 0 | The paper uses gramicidin as a tool for perforated patch clamp electrophysiology to study GABA in developing rat neurones; it does not report the pharmacokinetics or pharmacodynamics of gramicidin as a therapeutic drug, nor any genetic variants affecting these parameters. |
| popPK | Dailey_2023 | irrelevant | 0 | 0 | This is a study of CRISPR-modified Clostridium novyi-NT spores in mice; gramicidin is not mentioned at all, and no PK parameters for any drug are reported. |
| popPK | Donneger_2026 | irrelevant | 0 | 0 | The paper is a study on KCC2 enhancers in epilepsy where gramicidin is mentioned only as a methodological tool (perforated patch recordings) and not as a subject drug for pharmacokinetic analysis. |
| PGx | Donneger_2026 | not_relevant | 0 | 0 | The paper studies KCC2 enhancers for epilepsy and does not mention gramicidin or any pharmacogenomic effect on its PK/PD parameters. |
| popPK | Duan_2024 | irrelevant | 0 | 0 | The paper focuses on cancer pharmacology and mechanistic studies of KRAS inhibitors, not the pharmacokinetics of gramicidin. |
| PGx | Duan_2024 | not_relevant | 0 | 0 | The paper investigates perhexiline maleate in pancreatic cancer, not gramicidin. |
| popPK | Enayathullah_2022 | irrelevant | 0 | 0 | In vitro antiviral study of gramicidin S against SARS-CoV-2 in Vero cells; no PK disposition parameters (CL, V, ka, half-life, or PK model) are reported. |
| popPK | Fang_1998 | irrelevant | 0 | 0 | Gramicidin is used solely as a tool to clamp intracellular sodium in an in-vitro ion transport study, not as the subject drug. |
| PGx | Fang_1998 | not_relevant | 0 | 0 | The paper reports on Na+/Ca2+ exchange regulation using gramicidin only as a tool to clamp intracellular sodium levels, and does not investigate pharmacokinetic or pharmacodynamic parameters of gramicidin itself or its interaction with genetic variants. |
| popPK | Gao_2005 | irrelevant | 0 | 0 | The paper is an in vitro electrophysiology study where gramicidin is used as a tool compound for "perforated-patch" recordings, not as the subject drug for pharmacokinetic analysis. |
| PGx | Gao_2005 | not_relevant | 0 | 0 | The paper does not report a pharmacogenomic effect on a PK or PD parameter of gramicidin; gramicidin is used as a technique (perforated-patch) and the study focuses on PKC modulation of benzodiazepine binding. |
| popPK | Hennig_2008 | irrelevant | 0 | 0 | In-vitro biophysical study of gramicidin A as an ion channel probe; no pharmacokinetic parameters at all. |
| popPK | Ichiyanagi_2002 | irrelevant | 0 | 0 | The paper is a cell-physiology study using gramicidin D as a tool for the perforated patch-clamp technique, not a pharmacokinetic study of gramicidin as a subject drug. |
| PGx | Ichiyanagi_2002 | not_relevant | 0 | 0 | The paper uses gramicidin D as a tool in a perforated patch-clamp technique to study angiotensin II effects, and does not report pharmacogenomic effects on gramicidin D's PK or PD. |
| popPK | Jiang_2004 | irrelevant | 0 | 0 | The paper is a neurophysiological study of glycine receptors where gramicidin is used merely as a perfusion agent in patch-clamp recordings, not as a drug subject to pharmacokinetic analysis. |
| PGx | Jiang_2004 | not_relevant | 0 | 0 | The paper investigates the electrophysiological properties of glycine receptors using taurine, where gramicidin is only used as a tool for perforated-patch recordings, not as the subject drug for pharmacogenomic analysis. |
| PGx | Khalid_2023 | not_relevant | 0 | 0 | No gene variant/genotype/phenotype effects on gramicidin PK/PD parameters; paper is a wound biofilm model with topical antimicrobials, not gramicidin pharmacogenomics. |
| popPK | Kilb_2002 | irrelevant | 0 | 0 | Gramicidin is used as a tool for perforated patch-clamp electrophysiology, not as a drug for pharmacokinetic evaluation. |
| PGx | Kilb_2002 | not_relevant | 0 | 0 | The paper uses gramicidin as a tool for electrophysiological recording (perforated patch-clamp), not as a drug being studied for pharmacogenomic effects on its own PK/PD. |
| popPK | Kitagawa_1985 | irrelevant | 0 | 0 | The study is an in-vitro investigation of macrophage membrane potential where gramicidin is used as a probe/ionophore, not as the subject of pharmacokinetic analysis. |
| PGx | Kitagawa_1985 | not_relevant | 0 | 0 | The paper investigates the role of membrane potential in macrophage superoxide release and uses gramicidin as a non-specific ionophore tool; it does not report a pharmacogenomic effect on a pharmacokinetic or pharmacodynamic parameter of gramicidin. |
| popPK | Kubota_2001 | irrelevant | 0 | 0 | The paper discusses multidrug resistance mechanisms in cancer cell lines where gramicidin D is used as a probe substrate for LRP transporter activity, but it does not report pharmacokinetic disposition parameters for gramicidin. |
| PGx | Kubota_2001 | not_relevant | 0 | 0 | The text is a background overview of multidrug resistance mechanisms (P-gp, MRP, LRP) and does not report specific pharmacogenomic data or PK/PD parameter changes for gramicidin. |
| popPK | Lightbown_1967 | irrelevant | 0 | 0 | The paper describes the establishment of an international reference preparation for biological standardization and contains no pharmacokinetic data or disposition parameters. |
| PGx | Lightbown_1967 | not_relevant | 0 | 0 | The paper describes the standardization of an international reference preparation for gramicidin and contains no pharmacogenomic data regarding gene variants or their effects on PK/PD parameters. |
| popPK | Margalit_1991 | irrelevant | 0 | 0 | The paper investigates the mechanism of regulatory volume decrease in platelets and uses gramicidin only as a permeabilizing agent to define chloride permeability, rather than reporting its pharmacokinetic parameters. |
| PGx | Margalit_1991 | not_relevant | 0 | 0 | The paper investigates the physiological role of lipoxygenase products in platelet volume regulation and mentions gramicidin only as a tool to isolate chloride permeability, without reporting any pharmacogenomic effects on gramicidin's PK or PD. |
| popPK | McColm_1984 | irrelevant | 0 | 0 | The study is an in-vitro antimicrobial/antiprotozoal screening and does not report pharmacokinetic parameters for gramicidin. |
| PGx | McColm_1984 | not_relevant | 0 | 0 | The paper evaluates the antimicrobial activity of gramicidin D against protozoan parasites in vitro and in vivo, but does not report any pharmacogenomic effects on its pharmacokinetics or pharmacodynamics in humans. |
| popPK | Mogi_2008 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study of gramicidin S inhibiting a bacterial enzyme, with no pharmacokinetic data. |
| PGx | Mogi_2008 | not_relevant | 0 | 0 | The paper reports the biochemical mechanism of action of gramicidin S on cytochrome bd-type quinol oxidase, with no mention of gene variants or pharmacogenomics. |
| popPK | Nakagawa_2008 | irrelevant | 0 | 0 | The paper studies the transport mechanism of the glutamate transporter GLT-1 in rat cells, where gramicidin is used only as a Na+ ionophore tool compound, not as the subject drug for PK analysis. |
| PGx | Nakagawa_2008 | not_relevant | 0 | 0 | The paper studies the mechanism of GLT-1 clustering in astrocytes and uses gramicidin only as a sodium ionophore in an in vitro experiment, rather than investigating a pharmacogenomic effect on its PK/PD. |
| popPK | Obrador_2026 | irrelevant | 0 | 0 | This is a review of radiomitigators with no pharmacokinetic parameters for gramicidin or any numeric disposition data. |
| popPK | Okada_2011 | irrelevant | 0 | 0 | Gramicidin is only used as a perforated-patch recording technique in an electrophysiology study of frog parathyroid cells; no PK parameters for gramicidin. |
| popPK | Okorokov_1993 | irrelevant | 0 | 0 | The study is a mechanistic investigation of Ca2+ transport in yeast membranes where gramicidin is used only as a tool compound (ionophore) to show insensitivity, not as the subject of a pharmacokinetic analysis. |
| PGx | Okorokov_1993 | not_relevant | 0 | 0 | The paper reports that a calcium transport system is insensitive to gramicidin, which is a basic pharmacological observation and not a pharmacogenomic study. |
| popPK | Otten-Kuipers_1995 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of antimalarial activity and growth inhibition, containing no pharmacokinetic parameters. |
| PGx | Otten-Kuipers_1995 | not_relevant | 0 | 0 | The paper investigates the antimalarial activity of gramicidin analogs on P. falciparum in vitro and does not report any human pharmacogenomic effects on PK or PD parameters. |
| popPK | Patten_1996 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study of ion transport where gramicidin is used as a tool ionophore, not a study of gramicidin's pharmacokinetics. |
| PGx | Patten_1996 | not_relevant | 0 | 0 | The paper studies the pharmacological effect of gramicidin on cell ion transport and does not report any genetic variants affecting its pharmacokinetics or pharmacodynamics. |
| popPK | Poitry_2003 | irrelevant | 0 | 0 | Gramicidin is used as a tool for patch clamp electrophysiology, not as a pharmacokinetic subject drug. |
| PGx | Poitry_2003 | not_relevant | 0 | 0 | The paper uses gramicidin as a tool for patch-clamp recordings to study K(ATP) channel sensitivity, not as a therapeutic drug subject to pharmacogenomic analysis. |
| popPK | Polya_1990 | irrelevant | 0 | 0 | The paper discusses the inhibition of plant protein kinases by gramicidin S and other polypeptides, which is a mechanistic/enzymatic study, not a pharmacokinetic study. |
| PGx | Polya_1990 | not_relevant | 0 | 0 | The paper describes the enzymatic inhibition of calcium-dependent protein kinases by gramicidin and other polypeptides, but does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of gramicidin. |
| PGx | Rao_2014 | not_relevant | 0 | 0 | No gene variant/genotype effect on gramicidin PK/PD; study concerns ABCG2 transporter expression and ATP depletion, not pharmacogenomics. |
| popPK | Rautenbach_2006 | irrelevant | 0 | 0 | The paper is an in vitro antimicrobial activity study, not a pharmacokinetic study, and gramicidin S (a different compound) is used only as a comparative agent. |
| PGx | Rautenbach_2006 | not_relevant | 0 | 0 | The paper focuses on the antimicrobial activity of peptides (including Gramicidin S) and proposes statistical parameters for dose-response curves; it does not report pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Rautenbach_2007 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic assay measuring antimalarial activity (IC50) and cytotoxicity, not pharmacokinetics, and gramicidin is used only as a structural comparator to tyrocidines. |
| PGx | Rautenbach_2007 | not_relevant | 0 | 0 | The paper studies the anti-malarial activity of tyrocidines and gramicidin S in Plasmodium falciparum; it does not investigate the pharmacokinetic or pharmacodynamic effects of human gene variants on gramicidin. |
| popPK | Rhee_1994 | irrelevant | 0 | 0 | Gramicidin is used as a tool in the patch-clamp technique to perforate the membrane, not as the subject drug for pharmacokinetic analysis. |
| PGx | Rhee_1994 | not_relevant | 0 | 0 | The paper uses gramicidin as a tool for perforated patch-clamp electrophysiology to study glycine receptor function, not as a therapeutic drug with a pharmacogenomic effect. |
| popPK | Schnetkamp_1989 | irrelevant | 0 | 0 | The study is a mechanistic in-vitro investigation of calcium flux in bovine retinas where gramicidin is used as an ionophore tool, not as the subject of pharmacokinetic analysis. |
| PGx | Schnetkamp_1989 | not_relevant | 0 | 0 | The paper investigates the interaction of silver ions with retinal calcium channels and uses gramicidin as a tool, containing no pharmacogenomic data. |
| popPK | Shen_2022 | irrelevant | 0 | 0 | The paper is a review/mechanistic study on artificial membrane-active molecular machines using gramicidin A only as a comparative benchmark for ion transport rates, not a pharmacokinetic study. |
| PGx | Shen_2022 | not_relevant | 0 | 0 | The paper describes artificial molecular machines for ion transport and uses gramicidin A only as a comparative benchmark for activity, reporting no pharmacogenomic effects. |
| popPK | Soltoff_1992 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of ATP effects on calcium uptake in rat parotid cells, where gramicidin is used only as a tool compound for membrane depolarization, and no pharmacokinetic parameters are reported. |
| PGx | Soltoff_1992 | not_relevant | 0 | 0 | The paper studies ATP effects on calcium uptake and membrane potential in rat cells, using gramicidin only as a control depolarizer, and does not report any pharmacogenomic effects on PK/PD parameters. |
| popPK | Sultan_2025 | irrelevant | 0 | 0 | This is a synthesis/bioactivity paper on fusidic acid crown ethers; gramicidin is only mentioned as a natural ionophore analogy, with no PK parameters. |
| popPK | Takada_2008 | irrelevant | 0 | 0 | The paper describes the in vitro mechanism of action (inhibition of Na+/K+-ATPase) of gramicidin A, rather than reporting pharmacokinetic disposition parameters. |
| PGx | Takada_2008 | not_relevant | 0 | 0 | The paper reports a direct pharmacodynamic effect of the drug gramicidin A on an enzyme (Na+/K+-ATPase) and does not involve any gene variant/genotype/phenotype affecting PK/PD. |
| popPK | Tharmalingam_2026 | irrelevant | 0 | 0 | The paper investigates the antibacterial mechanism of candesartan cilexetil in MRSA and does not involve the drug gramicidin or its pharmacokinetics. |
| PGx | Tharmalingam_2026 | not_relevant | 0 | 0 | The paper studies the antibacterial mechanism of Candesartan cilexetil against MRSA and does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of gramicidin. |
| PGx | Tymoszewska_2021 | not_relevant | 3 | 5 | Reports SNPs in dgkB/dxsA altering MIC susceptibility to gramicidin (a PD/resistance phenotype), but no fitted pharmacogenomic effect on a PK/PD parameter. |
| popPK | Wesołowski_2026 | irrelevant | 0 | 0 | This is a review of oxidative stress in Acanthamoeba keratitis with no gramicidin PK data or disposition parameters. |
| popPK | Wolff_2003 | irrelevant | 0 | 0 | The study evaluates fluorescent probes for ion channel screening using gramicidin as a positive control for membrane permeabilization, not for pharmacokinetic characterization. |
| PGx | Wolff_2003 | not_relevant | 0 | 0 | The study focuses on fluorescent probe performance in ion channel assays, not the pharmacogenomic impact on gramicidin's PK or PD parameters. |
| popPK | Xin_2020 | irrelevant | 0 | 0 | The paper describes the antimicrobial and ion transport properties of synthetic channel molecules, not the pharmacokinetics of the drug gramicidin. |
| PGx | Xin_2020 | not_relevant | 0 | 0 | The paper describes the synthesis and properties of synthetic hybrid channels, not the pharmacogenomic effects of human genetic variants on the PK/PD of natural gramicidin. |
| popPK | Xu_1999 | irrelevant | 0 | 0 | The paper describes the mechanism of polypeptide conformational rearrangement (folding kinetics) of gramicidin dimers, not pharmacokinetic disposition parameters. |
| PGx | Xu_1999 | not_relevant | 0 | 0 | The paper discusses the biophysics of gramicidin conformational changes and water catalysis, not pharmacogenomics or PK/PD. |
| popPK | Xu_2025 | irrelevant | 0 | 0 | The paper describes synthetic artificial ion channels and uses gramicidin A only as a comparator for ion transport efficiency, not a pharmacokinetic study. |
| PGx | Xu_2025 | not_relevant | 0 | 0 | The paper describes the design of synthetic artificial potassium ion channels and compares their efficiency to natural gramicidin A; it does not report any pharmacogenomic effects on the PK or PD of gramicidin as a drug. |
| popPK | Yayehrad_2021 | irrelevant | 0 | 0 | This is a review of nanotechnology for COVID-19 with no gramicidin PK data or parameters at all. |
| popPK | Ye_1999 | irrelevant | 0 | 0 | Gramicidin is used as a technical tool (perforated patch) for electrophysiology, not as the subject drug for pharmacokinetic analysis. |
| PGx | Ye_1999 | not_relevant | 0 | 0 | The paper reports an electrophysiological effect of ondansetron on neurons using gramicidin as a patch-clamp tool, and does not involve pharmacogenomics or gramicidin as a therapeutic drug. |
| popPK | Ye_2001 | irrelevant | 0 | 0 | This is a mechanistic electrophysiology study where gramicidin is used only as a tool (perforated patch-clamp) and no pharmacokinetic parameters are reported. |
| PGx | Ye_2001 | not_relevant | 0 | 0 | The paper studies the neurophysiological effects of ethanol on glycine receptors; it uses gramicidin as a tool for perforated patch-clamp recording, not as the drug of interest, and reports no pharmacogenomic data. |
| popPK | Ye_2001_2 | irrelevant | 0 | 0 | This is an electrophysiology study using gramicidin as a tool for perforated patch-clamp recording, not a pharmacokinetic study of gramicidin disposition. |
| PGx | Ye_2001_2 | not_relevant | 0 | 0 | The paper uses gramicidin as a tool for perforated patch-clamp electrophysiology, not as the pharmacological agent being studied for pharmacogenomic effects. |
| popPK | Zhang_2009 | irrelevant | 0 | 0 | The paper is an electrophysiology study on GABA receptors in rat carotid body cells where gramicidin is used as a chemical agent for perforated-patch recording, not as a subject drug for pharmacokinetic analysis. |
| PGx | Zhang_2009 | not_relevant | 0 | 0 | The paper uses gramicidin as a method for patch-clamp recording, not as a drug, and does not study pharmacogenomics of its effects. |
| popPK | Zhao_1989 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effects (ATPase inhibition and contractile force) of gramicidin S in rat heart tissue and does not report any pharmacokinetic disposition parameters. |
| PGx | Zhao_1989 | not_relevant | 0 | 0 | The paper investigates the pharmacological mechanism of gramicidin S on cardiac enzymes but does not report any pharmacogenomic (gene variant) effects on PK or PD parameters. |
| popPK | du_2000 | irrelevant | 0 | 0 | The study is an in-vitro methodological paper validating an antimicrobial susceptibility assay using gramicidin S, not a pharmacokinetic study. |
| PGx | du_2000 | not_relevant | 0 | 0 | The paper describes a microbiological assay for antimicrobial activity, not a human pharmacogenomic effect on PK or PD. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bgramicidin%5D&amp;body=Drug%3A%20gramicidin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_gramicidin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
