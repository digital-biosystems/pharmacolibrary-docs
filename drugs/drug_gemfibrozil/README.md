<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C10A&quot;,&quot;href&quot;:&quot;atc/C10A.md&quot;},{&quot;label&quot;:&quot;gemfibrozil&quot;}]"></div>

# gemfibrozil

- **generic name:** gemfibrozil
- **ATC codes:** `C10AB04`
- **DrugBank:** [DB01241](https://go.drugbank.com/drugs/DB01241) · **PubChem:** [CID 3463](https://pubchem.ncbi.nlm.nih.gov/compound/3463)
- **molar mass:** 250.3334 g/mol (C15H22O3) — DrugBank
- **groups:** approved, investigational

## About

Gemfibrozil is a fibrate used to treat abnormal blood lipid levels, including hypertriglyceridemia and familial hyperlipidemia. It is given orally in tablet or capsule form. It is available as a generic medication and is generally less preferred than statins.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q384295](https://www.wikidata.org/wiki/Q384295), [Wikipedia](https://en.wikipedia.org/wiki/Gemfibrozil?oldid=1359319524) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## popPK records

_not available_

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=gemfibrozil).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| absorption | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| absorption | small intestine | `SLCO2B1` inhibitor | DrugBank actor |
| distribution | blood | `ALB` binder | DrugBank actor |
| metabolism | kidney | `UGT1A9` substrate, `UGT2B7` substrate | DrugBank actor |
| metabolism | liver | `CYP1A2` inhibitor, `CYP2C19` inhibitor, `CYP2C8` inhibitor, `CYP2C9` inhibitor, `CYP3A4` substrate, `SLCO1B1` inhibitor, `SLCO1B3` inhibitor, `SLCO2B1` inhibitor, `UGT1A1` inhibitor/substrate, `UGT1A3` inhibitor/substrate, `UGT1A9` substrate, `UGT2B17` substrate, `UGT2B7` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate, `UGT1A1` inhibitor/substrate, `UGT2B17` substrate, `UGT2B7` substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `SLC22A8` inhibitor | DrugBank actor |
| excretion | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: LPL (activator), PPARA (target), UGT2B4 (substrate).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 22:09 | 0:03 | 0/0/0 | 0/0/0 | 0/0/0 | 2,270/136 | einfracz / qwen3.8-27b | 14 | 3/6 | 11/3 | 0 |

## Coverage

- **PubMed hits:** 311 matched, 109 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Backman_2016 | not_relevant | 0 | 0 | The paper is a review of CYP2C8 pharmacogenetics and drug interactions, but it does not report specific pharmacokinetic or pharmacodynamic parameters of gemfibrozil altered by genetic variants. |
| PGx | Becquemont_2003 | not_relevant | 0 | 0 | The paper discusses general drug-drug interactions and metabolic pathways for antilipemics but does not report any pharmacogenomic effects (gene variants) on gemfibrozil PK/PD. |
| PGx | Bigo_2014 | not_relevant | 0 | 0 | The study investigates the effect of gemfibrozil on bilirubin metabolism in cell lines but does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Boltes_2012 | irrelevant | 0 | 0 | The study is an in vitro toxicology assessment of chemical mixtures on algae, not a pharmacokinetic study of gemfibrozil. |
| popPK | Calvier_2023_PAGE | irrelevant | 1 | 0 | The paper focuses on PBPK modeling of a "Drug X" and uses gemfibrozil only as a CYP2C8 inhibitor probe for DDI characterization, reporting no quantitative disposition parameters (CL, V, ka) for gemfibrozil itself. |
| PGx | Cestari_2019 | not_relevant | 0 | 0 | The paper reports a standard pharmacokinetic study in healthy volunteers without any genetic stratification or analysis of gene variants. |
| PGx | Dinger_2016 | not_relevant | 0 | 0 | The paper investigates CYP inhibition by tryptamines (drugs of abuse) and does not report pharmacogenomic effects on gemfibrozil. |
| popPK | Farré_2001 | irrelevant | 0 | 0 | The study focuses on analytical methods for detecting gemfibrozil in water samples and toxicity testing, not on pharmacokinetic parameters. |
| PGx | Filppula_2011 | not_relevant | 0 | 0 | The paper investigates the metabolism of montelukast, not gemfibrozil, and does not report pharmacogenomic effects on gemfibrozil PK/PD. |
| popPK | Fu_2026 | irrelevant | 0 | 0 | This is a review article discussing metabolite-mediated drug-drug interactions and regulatory guidelines, with no original quantitative pharmacokinetic parameter values for gemfibrozil. |
| PGx | Gibbons_2015 | not_relevant | 0 | 0 | The paper reports drug-drug interactions involving gemfibrozil as an inhibitor of enzalutamide metabolism, not a pharmacogenomic effect on gemfibrozil's own PK/PD parameters. |
| PGx | Gill_2012 | not_relevant | 0 | 0 | The paper characterizes in vitro glucuronidation clearance in human microsomes and the impact of albumin, but does not report pharmacogenomic effects (gene variants) on PK/PD parameters. |
| PGx | Hagberg_2000 | not_relevant | 2 | 0 | The text is a narrative review discussing general associations between APOE genotypes and lipid levels in response to various therapies, including gemfibrozil, but it does not report specific quantitative pharmacokinetic or pharmacodynamic parameter changes for gemfibrozil in this study. |
| PGx | Hanke_2021 | not_relevant | 0 | 0 | The paper focuses on a PBPK model for rosuvastatin and its drug-drug interactions with gemfibrozil, not on pharmacogenomic effects on gemfibrozil's PK/PD. |
| PGx | Ji_2018 | not_relevant | 0 | 0 | The paper investigates the metabolism of clopidogrel by UGT2B7 and mentions gemfibrozil only as a reference inhibitor/substrate, not as the primary drug of interest for pharmacogenomic analysis. |
| PGx | Kahma_2021 | not_relevant | 0 | 0 | The paper describes an in vitro method for CYP inhibition and does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| PGx | Karonen_2011 | not_relevant | 0 | 0 | The study investigates a drug-drug interaction (gemfibrozil affecting zafirlukast PK) rather than a pharmacogenomic effect of a gene variant on gemfibrozil's PK or PD. |
| popPK | Kilford_2025_PAGE | irrelevant | 1 | 0 | Gemfibrozil is used as a probe/modulator in a network-based PBPK study, but no quantitative disposition parameters (CL, V, etc.) for gemfibrozil are reported in the provided abstract or evidence. |
| PGx | Kilford_2025_PAGE | not_relevant | 0 | 0 | The paper describes PBPK models for drug-drug interactions (DDI) involving gemfibrozil, but it does not report pharmacogenomic effects (gene variants/genotypes) on its PK/PD parameters. |
| PGx | Klotz_2003 | not_relevant | 0 | 0 | The paper discusses statins and mentions gemfibrozil only as a drug interaction risk factor for rhabdomyolysis, without reporting any pharmacogenomic effects on gemfibrozil's PK or PD parameters. |
| popPK | Kocarek_1989 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of enzyme induction in rat hepatocytes and does not report pharmacokinetic parameters for gemfibrozil. |
| PGx | Krause_1985 | not_relevant | 0 | 0 | The study investigates the pharmacodynamic effects of gemfibrozil on lipoproteins in rats but does not report any pharmacogenomic effects (gene variants/genotypes) on PK or PD parameters. |
| PGx | Law_2006 | not_relevant | 0 | 0 | The paper discusses drug-drug interactions (statins and gemfibrozil) and adverse event rates, but does not report pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Lemaire_2009 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of the antibiotic CEM-101, and gemfibrozil is only mentioned as a P-glycoprotein inhibitor control in an in-vitro setting. |
| PGx | Lennernäs_2003 | not_relevant | 0 | 0 | The paper discusses the pharmacokinetics of atorvastatin and its interaction with gemfibrozil, but does not report pharmacogenomic effects on gemfibrozil's PK/PD parameters. |
| popPK | Macwan_2015_ACoP | irrelevant | 0 | 0 | The study models the pharmacokinetics of rosuvastatin and its interaction with gemfibrozil; gemfibrozil is the perpetrator inhibitor, not the subject drug for which PK parameters are reported. |
| PGx | Macwan_2015_ACoP | not_relevant | 1 | 0 | The paper discusses potential genetic polymorphisms (OATP1B1) only as a future extension for the model, without reporting any specific pharmacogenomic effect data. |
| PGx | Miller_1998 | not_relevant | 0 | 0 | The paper is a general review of the clinical pharmacokinetics of fibrates and does not report any specific pharmacogenomic effects (gene variants) on gemfibrozil PK or PD parameters. |
| popPK | Mukherjee_2002 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of PPARalpha ligand binding and coactivator recruitment, not a pharmacokinetic study. |
| PGx | Neuvonen_2006 | not_relevant | 0 | 0 | The paper discusses drug-drug interactions involving gemfibrozil but does not report any pharmacogenomic effects (gene variants) on its PK or PD parameters. |
| PGx | Neuvonen_2008 | not_relevant | 0 | 0 | The paper discusses the pharmacokinetics of statins and mentions gemfibrozil only as a drug interaction inhibitor, not as the primary drug of interest for a pharmacogenomic study. |
| PGx | Niemi_2001 | not_relevant | 0 | 0 | The study investigates a drug-drug interaction (gemfibrozil affecting glimepiride) and does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Nordt_2001 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of PAI-1 expression in smooth muscle cells and does not report pharmacokinetic parameters for gemfibrozil. |
| PGx | Ooi_2001 | not_relevant | 2 | 5 | The paper reports that Apo E2/2 subjects had elevated RLP-C despite gemfibrozil therapy, but it does not quantify a pharmacokinetic or pharmacodynamic parameter change attributable to the genotype in a comparative pharmacogenomic study design. |
| PGx | Penzak_2002 | not_relevant | 0 | 0 | The paper discusses drug-drug interactions between protease inhibitors and gemfibrozil, but does not report any pharmacogenomic effects (gene variants) on gemfibrozil PK or PD. |
| popPK | Pino_2016 | irrelevant | 0 | 0 | The study is an ecotoxicology assessment of pharmaceuticals on algae (L. sativa and C. reinhardtii) and does not report pharmacokinetic parameters for gemfibrozil. |
| PGx | Polepally_2020 | not_relevant | 0 | 0 | The paper reports drug-drug interactions of elagolix, not pharmacogenomic effects on gemfibrozil. |
| PGx | Prueksaritanont_2002 | not_relevant | 0 | 0 | The study investigates drug-drug interactions (fibrates inhibiting statin metabolism) in human hepatocytes, not the effect of a gene variant on gemfibrozil's PK or PD. |
| PGx | Prueksaritanont_2002_2 | not_relevant | 0 | 0 | The paper investigates drug-drug interactions between gemfibrozil and statins, not the effect of genetic variants on gemfibrozil pharmacokinetics or pharmacodynamics. |
| PGx | Prueksaritanont_2005 | not_relevant | 0 | 0 | The paper investigates the effects of gemfibrozil on drug-metabolizing enzymes in hepatocytes but does not report any pharmacogenomic effects (gene variants/genotypes) on PK or PD parameters. |
| popPK | Quinn_2008 | irrelevant | 0 | 0 | The study is an ecotoxicology investigation measuring LC50/EC50 in Hydra attenuata, not a pharmacokinetic study reporting disposition parameters for gemfibrozil. |
| popPK | Quinn_2009 | irrelevant | 0 | 0 | The study is an ecotoxicology assessment of pharmaceutical mixtures on Hydra attenuata, not a pharmacokinetic study of gemfibrozil. |
| popPK | Quinn_2011 | irrelevant | 0 | 0 | The study is an ecotoxicology/biomarker assessment in aquatic organisms, not a pharmacokinetic study, and reports no disposition parameters (CL, V, ka, etc.) for gemfibrozil. |
| PGx | Robinson_2007 | not_relevant | 0 | 0 | The paper discusses simvastatin and mentions gemfibrozil only as a drug interaction requiring dose adjustment, without reporting any pharmacogenomic effects on gemfibrozil's PK or PD parameters. |
| popPK | Rosal_2010 | irrelevant | 0 | 0 | The paper is an ecotoxicity study reporting EC50 values for aquatic organisms, not a pharmacokinetic study with disposition parameters. |
| popPK | Salesa_2017 | irrelevant | 0 | 0 | The study is an ecotoxicological assessment of gemfibrozil in Daphnia magna, reporting toxicity endpoints (EC50, reproduction) rather than pharmacokinetic disposition parameters. |
| popPK | Santos_2001 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of a chylomicron-like emulsion (tracer) to assess lipid metabolism, not the pharmacokinetic parameters (CL, V, etc.) of the drug gemfibrozil itself. |
| PGx | Scheen_2007 | not_relevant | 0 | 0 | The paper discusses drug-drug interactions between gemfibrozil and thiazolidinediones, not the effect of a gene variant on gemfibrozil's PK/PD. |
| PGx | Scheen_2007_2 | not_relevant | 0 | 0 | The paper discusses drug-drug interactions (gemfibrozil inhibiting repaglinide metabolism) but does not report pharmacogenomic effects (gene variants) on gemfibrozil's PK/PD parameters. |
| popPK | Sergeeva_2022 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiology and molecular modeling paper investigating the mechanism of action of Nα-oleoylhistamine, using gemfibrozil only as a PPAR-alpha agonist control, with no pharmacokinetic parameters reported. |
| PGx | Suttle_2015 | not_relevant | 0 | 0 | The paper evaluates drug-drug interactions (gemfibrozil as an inhibitor) on dabrafenib PK, not the effect of a gene variant on gemfibrozil PK/PD. |
| PGx | Takanohashi_2007 | not_relevant | 0 | 0 | The paper investigates drug-drug interactions (inhibition of nateglinide metabolism by gemfibrozil) in vitro, not pharmacogenomic effects of gene variants on gemfibrozil PK/PD. |
| PGx | Tirkkonen_2008 | not_relevant | 0 | 0 | The paper investigates drug-drug interactions (statins with fibrates/CYP3A4 inhibitors) and does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| PGx | Topletz-Erickson_2022 | not_relevant | 0 | 0 | The study evaluates drug-drug interactions (pharmacokinetic effects of gemfibrozil on tucatinib) in healthy volunteers, not pharmacogenomic effects (gene variants) on gemfibrozil's PK/PD. |
| popPK | Tuerk_2018_PAGE | relevant | 8 | 2 | The paper describes a PBPK model for gemfibrozil in humans, but specific numeric disposition parameters (CL, V, etc.) are not listed in the abstract, only model performance metrics (GMFE). |
| PGx | Tugnait_2020 | not_relevant | 0 | 0 | The study investigates drug-drug interactions (gemfibrozil inhibiting brigatinib metabolism) rather than the pharmacogenomic effect of a gene variant on gemfibrozil's PK/PD parameters. |
| PGx | VandenBrink_2011 | not_relevant | 0 | 0 | The paper evaluates CYP2C8 inhibition and probe substrates, mentioning gemfibrozil only as an inhibitor in a prediction context, but does not report pharmacogenomic effects (gene variants) on gemfibrozil's PK/PD. |
| PGx | Vartanova_1994 | not_relevant | 0 | 0 | The paper reports clinical efficacy of gemfibrozil in hyperlipidemic patients but does not investigate any gene variants or pharmacogenomic effects on PK/PD parameters. |
| PGx | Wang_2002 | not_relevant | 0 | 0 | The paper describes a drug-drug interaction (gemfibrozil inhibiting CYP2C8) in vitro, not a pharmacogenomic effect of a gene variant on gemfibrozil's PK/PD. |
| PGx | Wen_2001 | not_relevant | 0 | 0 | The paper describes the in vitro inhibitory potential of gemfibrozil on CYP enzymes but does not report how a specific gene variant or genotype alters the PK/PD of gemfibrozil. |
| popPK | Williams_2002 | irrelevant | 0 | 0 | The paper is a review of statin drug interactions where gemfibrozil is mentioned only as a co-administered agent causing pharmacodynamic interactions, with no PK parameters reported for gemfibrozil. |
| PGx | Williams_2002 | not_relevant | 0 | 0 | The paper discusses drug-drug interactions involving statins and gemfibrozil, but does not report any pharmacogenomic effects (gene variants) on the PK or PD of gemfibrozil. |
| PGx | Wojtyniak_2021 | not_relevant | 0 | 0 | The paper focuses on simvastatin pharmacokinetics and drug-drug-gene interactions, not the pharmacokinetics or pharmacodynamics of gemfibrozil itself. |
| PGx | Yang_2016 | not_relevant | 0 | 0 | The paper describes a method for P450 phenotyping where gemfibrozil glucuronide is used as an inhibitor, not as the drug of interest for pharmacogenomic analysis. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bgemfibrozil%5D&amp;body=Drug%3A%20gemfibrozil%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_gemfibrozil%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
