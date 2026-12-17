<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;1,2-Dihydroxybenzene&quot;}]"></div>

# 1,2-Dihydroxybenzene

- **generic name:** 1,2-Dihydroxybenzene
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB02232](https://go.drugbank.com/drugs/DB02232) · **PubChem:** [CID 289](https://pubchem.ncbi.nlm.nih.gov/compound/289)
- **molar mass:** 110.1106 g/mol (C6H6O2) — DrugBank

## popPK records

_not available_

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-16 13:25 | 6:28 | 0/0/0 | 0/0/0 | 0/0/0 | 158,779/11,210 | einfracz / qwen4.0-35b | 4 | 0/4 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 391 matched, 141 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Martins_2015.pdf` | Martins PL et al., Antioxidant enzymes are induced by phen…, Ecotoxicology and environme… (2015) | pd | 5 | [10.1016/j.ecoenv.2015.03.003](https://doi.org/10.1016/j.ecoenv.2015.03.003) | [25770655](https://www.ncbi.nlm.nih.gov/pubmed/25770655) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-16 13:25 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Al-Akeedi_2024 | irrelevant | 0 | 0 | In vitro/in silico enzyme-inhibition study of anthraquinone derivatives with no pharmacokinetic parameters for 12_dihydroxybenzene. |
| popPK | Arce_2019 | irrelevant | 0 | 0 | This paper studies PF-06412562, a dopamine D1/D5 receptor partial agonist, not 12_dihydroxybenzene (catechol/resorcinol); no PK parameters for the target compound are reported. |
| popPK | Armando_2012 | irrelevant | 0 | 0 | This is a review of COMT genetics in 22q11 deletion syndrome with no pharmacokinetic data or quantitative disposition parameters for 12_dihydroxybenzene (catechol). |
| popPK | Armbruster_2011 | irrelevant | 0 | 0 | This is a genetic study on dopamine clearance genes and startle response in older adults, with no pharmacokinetic parameters or data for 12_dihydroxybenzene. |
| popPK | Aubrun_2018 | irrelevant | 0 | 0 | This is a morphine pharmacogenetic study with no quantitative disposition parameters for 12_dihydroxybenzene. |
| popPK | Azanza_2022 | irrelevant | 0 | 0 | This paper is about cefiderocol, a cephalosporin antibiotic, and has nothing to do with 12_dihydroxybenzene (catechol/resorcinol). |
| popPK | Barkai_1989 | irrelevant | 0 | 0 | In-vitro rat brain slice study of arachidonate turnover in phospholipids; no pharmacokinetic parameters for 12_dihydroxybenzene. |
| popPK | Baumann_2017 | irrelevant | 0 | 0 | This is a review of MDPV neuropharmacology, not a pharmacokinetic study of 12_dihydroxybenzene, and no quantitative disposition parameters for that drug are reported. |
| popPK | Baumgarten_2004 | irrelevant | 0 | 0 | This is a review on serotonin neurotoxins and catechol-like metabolites; no quantitative pharmacokinetic parameters for 12_dihydroxybenzene (catechol/resorcinol) are reported. |
| popPK | Bet_2008 | irrelevant | 0 | 0 | Study of entacapone effects on levodopa pharmacokinetics in Parkinson's patients; 12_dihydroxybenzene is not the subject drug and no disposition parameters for it are reported. |
| popPK | Bonifácio_2015 | irrelevant | 0 | 0 | The study concerns opicapone and levodopa pharmacology in rats, with no quantitative disposition parameters for 12_dihydroxybenzene. |
| popPK | Borri_2002 | irrelevant | 0 | 0 | In-vitro enzyme kinetic study of fluorinated Dopa/DOPS analogs with Dopa decarboxylase, not a pharmacokinetic study of 1,2-dihydroxybenzene, and no disposition parameter values are reported. |
| popPK | Brueggemeier_1989 | irrelevant | 0 | 0 | This is an in vitro study of catechol estrogen formation in MCF-7 cells; no pharmacokinetic disposition parameters (CL, V, Q, ka, half-life) are reported for 12_dihydroxybenzene (catechol). |
| popPK | Buchler_2018 | irrelevant | 0 | 0 | The paper concerns 8-hydroxyquinoline COMT inhibitors, not 1,2-dihydroxybenzene, and provides no numeric disposition parameters for the target drug. |
| popPK | Budygin_1999 | irrelevant | 0 | 0 | This paper studies tolcapone and GBR 12909 effects on striatal dopamine transmission in rats; 12_dihydroxybenzene (catechol) is not the subject drug and no pharmacokinetic parameters are reported. |
| popPK | Cao_2021 | irrelevant | 0 | 0 | The study examines drug-drug interactions between salvianolate and aspirin (salicylic acid, salvianolic acid B); 12_dihydroxybenzene (catechol/resorcinol) is not studied and no PK parameters for it are reported. |
| popPK | Casarelli_2016 | irrelevant | 0 | 0 | This is a review/hypothesis paper on dopamine dysfunction in 22q11 deletion syndrome with no pharmacokinetic study or quantitative disposition parameters for 12_dihydroxybenzene. |
| popPK | Chen_2017 | irrelevant | 0 | 0 | Review of Salvia miltiorrhiza herb-drug interactions with no original quantitative PK parameters for 12_dihydroxybenzene as subject drug. |
| popPK | Chen_2018 | irrelevant | 0 | 0 | The drug studied is 7,8-dihydroxyflavone (a flavonoid), not 12_dihydroxybenzene (catechol/resorcinol); no quantitative PK parameters for the target compound are present. |
| popPK | Cherner_2019 | irrelevant | 0 | 0 | This is a neuropsychiatric genetics study of COMT genotype and methamphetamine-related executive dysfunction, with no pharmacokinetic parameters for 12_dihydroxybenzene. |
| popPK | Chong_2000 | irrelevant | 0 | 0 | Review of entacapone, a different drug, with no quantitative disposition parameters for 12_dihydroxybenzene. |
| popPK | Cockerham_2016 | irrelevant | 0 | 0 | This is a neurophysiology study of dopamine clearance by COMT in mouse olfactory bulb, with no pharmacokinetic parameters for 12_dihydroxybenzene. |
| popPK | Cole_2017 | irrelevant | 0 | 0 | This is a review of genomic factors in neonatal abstinence syndrome with no quantitative pharmacokinetic parameters for 12_dihydroxybenzene. |
| popPK | Cox_2017 | irrelevant | 1 | 0 | Statistical reanalysis of benzene metabolism linearity with no quantitative PK parameters for 1,2-dihydroxybenzene (catechol) as subject drug. |
| popPK | Cummings_1990 | irrelevant | 0 | 0 | The paper studies gamma-L-glutamyl-L-dopa (gludopa) pharmacokinetics in rats; 12_dihydroxybenzene (catechol) is only mentioned as a metabolite without quantitative PK parameters for it as the subject drug. |
| popPK | DAngelo_2001 | irrelevant | 2 | 0 | The study drug is 3,4-dihydroxyphenylethanol (hydroxytyrosol/DOPET), not 12_dihydroxybenzene (catechol/resorcinol/hydroquinone); no quantitative PK parameters are reported even for DOPET. |
| popPK | Dai_2020 | irrelevant | 0 | 0 | The study concerns piceatannol biotransformation and pharmacokinetics, not 1,2-dihydroxybenzene, and provides no numeric disposition parameters for the target drug. |
| popPK | Dingemanse_1995 | irrelevant | 0 | 0 | The study concerns tolcapone and levodopa pharmacokinetics, not 12_dihydroxybenzene, and provides no relevant disposition parameter values for that drug. |
| popPK | Dong_2024 | irrelevant | 0 | 0 | This paper is about catechol-PEG-anchored ferrite nanoparticles for MR angiography; 12_dihydroxybenzene (catechol) is merely a surface functionalization moiety, not a pharmacokinetically studied drug. |
| popPK | Drevin_2024 | irrelevant | 0 | 0 | This is a narrative review of pharmacogenomics of MDMA, not a pharmacokinetic study of 12_dihydroxybenzene (catechol); no quantitative PK parameters are reported. |
| popPK | Eisenhofer_1994 | irrelevant | 0 | 0 | This paper studies noradrenaline and normetanephrine pharmacokinetics in rats; 12_dihydroxybenzene (catechol/resorcinol) is not the subject drug and no PK parameters for it are reported. |
| popPK | Ernst_2019 | irrelevant | 0 | 0 | This is a medicinal chemistry paper on bicyclic hydroxypyridone COMT inhibitors; 12_dihydroxybenzene (catechol/resorcinol) is not the study drug, and no quantitative PK parameters for it are reported. |
| popPK | Ettcheto_2020 | irrelevant | 0 | 0 | This is a review of opicapone (a COMT inhibitor), not 12_dihydroxybenzene (catechol/resorcinol), and contains no quantitative PK parameters. |
| popPK | Fedotova_2012 | irrelevant | 0 | 0 | This is a clinical experience study of Stalevo (levodopa/carbidopa/entacapone) in Parkinson's disease with no pharmacokinetic parameters for 12_dihydroxybenzene (catechol/resorcinol). |
| popPK | Ferreira_2015 | irrelevant | 0 | 0 | This study focuses on opicapone's effect on levodopa pharmacokinetics in Parkinson's disease patients; 12_dihydroxybenzene (catechol) is not the subject drug and no quantitative PK parameters for it are reported. |
| popPK | Gallagher_2015 | irrelevant | 0 | 0 | This is an FDOPA PET imaging study of dopamine turnover in Parkinson's disease, not a pharmacokinetic study of 12_dihydroxybenzene, and no disposition parameters are reported. |
| popPK | Gershanik_2015 | irrelevant | 0 | 0 | Review of levodopa enzyme-inhibitor therapy with no 1,2-dihydroxybenzene (catechol) PK data or any numeric disposition parameters. |
| popPK | Gori_2022 | irrelevant | 0 | 0 | The study concerns D-DOPA pharmacokinetics, not 1,2-dihydroxybenzene, and reports no disposition parameters for the target drug. |
| popPK | Gottwald_1997 | irrelevant | 0 | 0 | Review of antiparkinsonian drugs with no original quantitative PK parameters for 12_dihydroxybenzene. |
| popPK | Gravelsins_2021 | irrelevant | 0 | 0 | This is a cognitive study of oral contraceptives and COMT genotype with no pharmacokinetic parameters for 12_dihydroxybenzene. |
| popPK | Hegedus_1993 | irrelevant | 1 | 1 | The study measures renal clearance of soluble melanins, not 1,2-dihydroxybenzene (catechol), which is only mentioned as a possible melanin precursor. |
| popPK | Huang_2017 | irrelevant | 0 | 0 | This paper studies licochalcone A metabolism, not 12_dihydroxybenzene (catechol/resorcinol), and is an in vitro metabolism study with no quantitative PK parameters. |
| popPK | Jorga_1997 | irrelevant | 0 | 0 | The study concerns tolcapone, levodopa, and 3-O-methyldopa, not 12_dihydroxybenzene, and no numeric disposition parameters for the target drug are provided. |
| popPK | Jorga_1999 | irrelevant | 0 | 0 | This paper studies tolcapone and benserazide pharmacokinetics in Parkinson's disease patients; 12_dihydroxybenzene (catechol) is not the subject drug and no PK parameters for it are reported. |
| popPK | Kaakkola_1995 | irrelevant | 0 | 0 | The study concerns entacapone, levodopa, carbidopa, and their metabolites (3-OMD, DOPAC, HVA) in Parkinson's disease; 12_dihydroxybenzene (catechol/resorcinol) is not studied and no PK parameters for it are reported. |
| popPK | Kalsner_1969 | irrelevant | 0 | 0 | This paper studies noradrenaline disposition in rabbit aortic strips and has nothing to do with 12_dihydroxybenzene (catechol/resorcinol); no PK parameters for the target drug are reported. |
| popPK | Keränen_1993 | irrelevant | 1 | 0 | The study focuses on levodopa pharmacokinetics with entacapone as a COMT inhibitor; 12_dihydroxybenzene (catechol/resorcinol) is not the subject drug and no quantitative PK parameters for it are reported. |
| popPK | Kirschner_1981 | irrelevant | 0 | 0 | Review of obesity and hormone metabolism with no pharmacokinetic parameters for 12_dihydroxybenzene. |
| popPK | Kitajima_2018 | irrelevant | 0 | 0 | The study is about opicapone, a COMT inhibitor, not 12_dihydroxybenzene (catechol); no PK parameters for the target compound are reported. |
| popPK | Kohalmy_2011 | irrelevant | 0 | 0 | Review of phase II enzyme regulation by steroid hormones with no pharmacokinetic study or quantitative disposition parameters for 12_dihydroxybenzene. |
| popPK | Koller_1996 | irrelevant | 0 | 0 | This is a review on management of motor fluctuations in Parkinson's disease with no quantitative PK parameters for 12_dihydroxybenzene (catechol). |
| popPK | Koller_2024 | irrelevant | 0 | 0 | This paper is about Ti(IV) radiolabeling with siderophore-based chelators for cancer imaging; 12_dihydroxybenzene (catechol/resorcinol) is not studied as a drug and no pharmacokinetic parameters are reported. |
| popPK | Koppel_2019 | irrelevant | 0 | 0 | This paper studies tau phosphorylation and dopamine clearance in mouse models; 12_dihydroxybenzene (catechol/resorcinol) is not the subject drug and no pharmacokinetic disposition parameters are reported. |
| popPK | Korn_2021 | irrelevant | 0 | 0 | This is a mouse neurobehavioral study of dopamine clearance mechanisms with no pharmacokinetic parameters for 12_dihydroxybenzene. |
| popPK | Kuroko_2005 | irrelevant | 0 | 0 | This is a rabbit myocardial ischemia study on endogenous catecholamines and COMT inhibition by entacapone, with no pharmacokinetic parameters for 12_dihydroxybenzene. |
| popPK | Kvetnansky_1994 | irrelevant | 0 | 0 | This is a review of sympathoadrenal activity methods in rats and cosmonauts, with no pharmacokinetic study or numeric disposition parameters for 12_dihydroxybenzene. |
| popPK | Landau_2008 | irrelevant | 0 | 0 | Review of genetic polymorphisms and opioid therapy with no quantitative pharmacokinetic parameters for 12_dihydroxybenzene. |
| popPK | LeWitt_2004 | irrelevant | 0 | 0 | This paper is about apomorphine pharmacokinetics, not 12_dihydroxybenzene (catechol/resorcinol); no quantitative PK parameters for the target drug are present. |
| popPK | LeWitt_2023 | irrelevant | 0 | 0 | The study concerns opicapone and levodopa pharmacokinetics; 12_dihydroxybenzene (catechol) is not the subject drug and no PK parameters for it are reported. |
| popPK | Li_2014 | irrelevant | 0 | 0 | This is a PET imaging study of radiotracers (FMT and FDOPA) in Parkinson's disease, not a pharmacokinetic study of 12_dihydroxybenzene (catechol); no disposition parameters are reported. |
| popPK | Lloret_2009 | irrelevant | 0 | 0 | This is a review of morphine pharmacology in obese patients, not a pharmacokinetic study of 12_dihydroxybenzene, and no numeric parameter values are provided. |
| popPK | Longcope_1987 | irrelevant | 0 | 0 | The study concerns estradiol/estrone metabolism, not 12_dihydroxybenzene (catechol/resorcinol); no PK parameters for the target drug are reported. |
| popPK | Loureiro_2022 | irrelevant | 0 | 0 | The study concerns opicapone (a COMT inhibitor), not 12_dihydroxybenzene (catechol/resorcinol); no PK parameters for the target drug are reported. |
| popPK | Lyytinen_2002 | irrelevant | 0 | 0 | This study examines cardiorespiratory responses to exercise with entacapone in Parkinson's disease patients; no pharmacokinetic parameters for 12_dihydroxybenzene (catechol) are reported. |
| popPK | Magnuson_2024 | irrelevant | 0 | 0 | This paper studies bifenthrin exposure in steelhead trout and has nothing to do with 12_dihydroxybenzene (catechol/resorcinol/hydroquinone) or any pharmacokinetic parameters. |
| popPK | Merriam_1983 | irrelevant | 1 | 0 | This is a narrative review of catechol estrogens' endocrine effects with no quantitative pharmacokinetic parameters for 12_dihydroxybenzene (catechol). |
| popPK | Micek_1999 | irrelevant | 0 | 0 | Review of tolcapone, not 12_dihydroxybenzene, with no quantitative disposition parameters for the target drug. |
| popPK | Miyaue_2024 | irrelevant | 0 | 0 | This study examines entacapone timing effects on levodopa and 3-O-methyldopa plasma concentrations in LCIG-treated patients, with no pharmacokinetic parameters for 12_dihydroxybenzene. |
| popPK | Mizutani_1995 | irrelevant | 0 | 0 | The study concerns levodopa and carbidopa pharmacokinetics, not 12_dihydroxybenzene (catechol/resorcinol); no PK parameters for the target drug are reported. |
| popPK | Müller_2000 | irrelevant | 0 | 0 | The paper studies levodopa pharmacokinetics with tolcapone co-administration; 12_dihydroxybenzene (catechol) is not the subject drug and no quantitative PK parameters for it are reported. |
| popPK | Müller_2008 | irrelevant | 0 | 0 | The study focuses on levodopa pharmacokinetics and motor effects in Parkinson's disease; 12_dihydroxybenzene (catechol) is not the subject drug and no quantitative PK parameters for it are reported. |
| popPK | Müller_2018 | irrelevant | 0 | 0 | Review of safinamide for Parkinson's disease with no pharmacokinetic data for 12_dihydroxybenzene. |
| popPK | Müller_2020 | irrelevant | 0 | 0 | This is a narrative review about levodopa/carbidopa cotherapies for Parkinson's disease with no quantitative PK parameters for 12_dihydroxybenzene (catechol). |
| popPK | Nielsen_2015 | irrelevant | 0 | 0 | This is a review on pharmacogenetics of opioid analgesia; 12_dihydroxybenzene (catechol/resorcinol) is not studied and no PK parameters are reported. |
| popPK | Nomoto_2018 | irrelevant | 0 | 0 | The study concerns levodopa pro-drug ONO-2160/carbidopa, not 12_dihydroxybenzene, and no numeric PK parameters are provided. |
| popPK | Nunes_2009 | irrelevant | 0 | 0 | This study concerns nebicapone and levodopa/benserazide pharmacokinetics; 12_dihydroxybenzene (catechol/resorcinol) is not studied and no PK parameters for it are reported. |
| popPK | Olson_1998 | irrelevant | 0 | 0 | This paper is about hormone metabolism by fish gills and does not study pharmacokinetics of 12_dihydroxybenzene (catechol/resorcinol) at all. |
| popPK | Onofrj_2008 | irrelevant | 0 | 0 | This is a review of safinamide for Parkinson's disease with no original quantitative PK parameters for 12_dihydroxybenzene. |
| popPK | Overy_1967 | irrelevant | 0 | 0 | The study concerns renal clearance of norepinephrine in dogs, not 12_dihydroxybenzene, and provides no relevant PK parameter values for the target drug. |
| popPK | Pfeiffer_2006 | irrelevant | 1 | 0 | This is an in-vitro microsomal glucuronidation kinetics study of estradiol and its metabolites, not a population-PK or compartmental PK study of 12_dihydroxybenzene (catechol) as a dosed drug with disposition parameters. |
| popPK | Phillippe_1982 | irrelevant | 0 | 0 | In-vitro dopamine metabolism study in human chorioamnion with no PK parameters for 1,2-dihydroxybenzene. |
| popPK | Plaisance_2024 | irrelevant | 0 | 0 | This is a review of cefiderocol for hospital-acquired pneumonia, not a pharmacokinetic study of 12_dihydroxybenzene, and no quantitative PK parameter values are provided. |
| popPK | Poewe_2015 | irrelevant | 0 | 0 | This is a narrative review of levodopa formulations and delivery methods with no quantitative PK parameters for 12_dihydroxybenzene (catechol). |
| popPK | Prakash_2008 | irrelevant | 0 | 0 | This paper studies lasofoxifene, not 12_dihydroxybenzene (catechol/resorcinol/hydroquinone); no PK parameters for the target drug are reported. |
| popPK | Ragi_2023 | irrelevant | 0 | 0 | This is a clinical metabolomics/LC-MS/MS study measuring uremic toxin concentrations in CKD patients; it does not report pharmacokinetic disposition parameters (CL, V, Q, ka, half-life) for 12_dihydroxybenzene (catechol) as a dosed drug. |
| popPK | Rapanelli_2015 | irrelevant | 0 | 0 | This paper studies dopamine bioavailability and COMT/entacapone effects on operant learning in rats; 12_dihydroxybenzene (catechol) is not studied as a drug with any pharmacokinetic parameters reported. |
| popPK | Relling_1994 | irrelevant | 0 | 0 | This paper studies etoposide pharmacokinetics in children with neuroblastoma; 12_dihydroxybenzene (catechol/resorcinol/hydroquinone) is not the subject drug and no PK parameters for it are reported. |
| popPK | Relling_1998 | irrelevant | 0 | 0 | This paper studies etoposide pharmacokinetics in pediatric ALL patients; 12_dihydroxybenzene (catechol) is not the subject drug and no PK parameters for it are reported. |
| popPK | Rocha_2017 | irrelevant | 0 | 0 | The study concerns opicapone's effect on levodopa pharmacokinetics; 12_dihydroxybenzene (catechol/resorcinol) is not the subject drug and no PK parameters for it are reported. |
| popPK | Rojo_2001 | irrelevant | 0 | 0 | The study focuses on tolcapone and L-DOPA pharmacokinetics in Parkinson's disease patients; 12_dihydroxybenzene (catechol/resorcinol) is not the subject drug and no quantitative PK parameters for it are reported. |
| popPK | Roy_1990 | irrelevant | 0 | 0 | This is an in-vitro enzyme kinetics study of catechol-O-methyltransferase acting on catecholestrogens; 12_dihydroxybenzene (catechol/resorcinol) is not the subject drug and no pharmacokinetic disposition parameters are reported. |
| popPK | Sage_1994 | irrelevant | 0 | 0 | This is a narrative review of levodopa/carbidopa pharmacokinetics with no quantitative PK parameters and no focus on 12_dihydroxybenzene (catechol) as the study drug. |
| popPK | Saiz-Rodríguez_2019 | irrelevant | 0 | 0 | The paper studies fentanyl pharmacokinetics and pharmacogenetics, not 12_dihydroxybenzene (catechol/resorcinol). |
| popPK | Sakata_2024 | irrelevant | 0 | 0 | This paper studies levodopa (L-DOPA) and Mucuna pruriens pharmacokinetics in Parkinson's disease patients and rats; 12_dihydroxybenzene (catechol/resorcinol) is not the subject drug and no PK parameters for it are reported. |
| popPK | Schott_2006 | irrelevant | 0 | 0 | This is a neuroimaging/fMRI study about dopaminergic midbrain activation and episodic memory; it has nothing to do with pharmacokinetics of 12_dihydroxybenzene (catechol) or any disposition parameters. |
| popPK | Senek_2014 | irrelevant | 0 | 0 | This is a review on continuous drug delivery in Parkinson's disease (apomorphine, levodopa, rotigotine); 12_dihydroxybenzene (catechol) is not the subject drug and no quantitative PK parameters are reported. |
| popPK | Set_2014 | irrelevant | 0 | 0 | This paper is about dopaminergic genetics and strategic learning behavior, not pharmacokinetics of 12_dihydroxybenzene (catechol). |
| popPK | Shang_2021 | irrelevant | 0 | 0 | The paper studies FLZ (a squamosamide derivative) for Parkinson's disease, not 12_dihydroxybenzene (catechol/resorcinol); no quantitative PK parameters for 12_dihydroxybenzene are reported. |
| popPK | Singh_2020 | irrelevant | 0 | 0 | This is a literature review on opioid pharmacogenetics with no quantitative PK parameters and no mention of 12_dihydroxybenzene (catechol/resorcinol). |
| popPK | Song_2022 | irrelevant | 0 | 0 | This paper is about an electrochemical biosensor for rutin determination, not a pharmacokinetic study of 12_dihydroxybenzene (catechol/resorcinol). |
| popPK | St_2021 | irrelevant | 0 | 0 | This is a review of opicapone (a COMT inhibitor) for Parkinson's disease, not a pharmacokinetic study of 12_dihydroxybenzene (catechol/resorcinol); no quantitative PK parameters for the target drug are reported. |
| popPK | Subrahmanyam_1990 | irrelevant | 1 | 0 | This is a mechanistic/toxicological study measuring covalent binding of radiolabeled hydroquinone to tissue macromolecules in mice; no quantitative pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Suárez-García_2021 | irrelevant | 0 | 0 | This paper is about metal-phenolic nanoparticles for PET/SPECT/CT imaging and has nothing to do with 12_dihydroxybenzene (1,2-dihydroxybenzene/catechol) as a pharmacokinetic study drug; no PK parameters are reported. |
| popPK | Tian_2015 | irrelevant | 1 | 0 | The study concerns tanshinol (3,4-dihydroxyphenyl lactic acid), not 1,2-dihydroxybenzene (catechol); no PK parameters for the target drug are reported. |
| popPK | Tosh_2022 | irrelevant | 0 | 0 | This paper is about A3 adenosine receptor agonists (dopamine-moiety derivatives), not about 12_dihydroxybenzene (catechol/resorcinol); no PK parameters for the target drug are reported. |
| popPK | Tripathi_2026 | irrelevant | 0 | 0 | The study focuses on etoposide and gut microbial O-demethylation; 12_dihydroxybenzene (catechol) is only mentioned as a metabolite of etoposide, not as the subject drug, and no quantitative PK parameters are reported. |
| popPK | Velenosi_2019 | irrelevant | 0 | 0 | This is a metabolomics biomarker discovery study for kidney function; 12_dihydroxybenzene (catechol) is not the subject drug and no pharmacokinetic parameters are reported. |
| popPK | Wang_2024 | irrelevant | 0 | 0 | This paper is about dopamine polymerization-mediated bacterial surface functionalization for therapeutics; 12_dihydroxybenzene (hydroquinone/catechol) is not studied as a drug and no pharmacokinetic parameters are reported. |
| popPK | Wasmann_2018 | irrelevant | 0 | 0 | This paper is about micafungin pharmacokinetics; 12_dihydroxybenzene (catechol/resorcinol) is not the study drug and no PK parameters for it are reported. |
| popPK | Wu_2020 | irrelevant | 0 | 0 | This paper is about cefiderocol, a siderophore cephalosporin, and has nothing to do with 12_dihydroxybenzene (hydroquinone); no PK parameters for the target compound are present. |
| popPK | Xue_2021 | irrelevant | 0 | 0 | This paper is about rosmarinic acid/doxorubicin liposomal nanomedicine for cancer therapy; 12_dihydroxybenzene (catechol/resorcinol) is not the subject drug and no PK parameters are reported. |
| popPK | Xue_2021_2 | irrelevant | 0 | 0 | The study concerns opicapone (a COMT inhibitor), not 12_dihydroxybenzene (catechol/resorcinol); no PK parameters for the target compound are reported. |
| popPK | Xue_2023 | irrelevant | 0 | 0 | This paper is about a nerve adhesive hydrogel for peripheral nerve repair and has nothing to do with 12_dihydroxybenzene (catechol) or any pharmacokinetic study. |
| popPK | Yang_1997 | irrelevant | 0 | 0 | This paper studies methamphetamine neurotoxicity and serotonin metabolites in rat brain; 12_dihydroxybenzene (catechol/resorcinol) is not the subject drug and no pharmacokinetic parameters are reported. |
| popPK | Yang_2020 | irrelevant | 0 | 0 | This is a behavioral neuroscience study on COMT polymorphisms and effort-based decision making in mice; no pharmacokinetic parameters for 12_dihydroxybenzene (catechol) are reported. |
| popPK | Yoshikawa_1995 | irrelevant | 0 | 0 | The paper studies docarpamine (a dopamine prodrug) and its metabolism; 12_dihydroxybenzene (catechol) is not the subject drug and no quantitative PK parameters are reported for it. |
| popPK | Zhanel_2019 | irrelevant | 0 | 0 | This paper is about cefiderocol, a siderophore cephalosporin antibiotic, and has nothing to do with 12_dihydroxybenzene (hydroquinone). |
| popPK | Zhang_2021 | irrelevant | 0 | 0 | This is a review article about autophagy-targeting small molecules for Parkinson's disease with no pharmacokinetic parameters and no mention of 12_dihydroxybenzene (catechol/resorcinol/hydroquinone). |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | This paper is about electrochemical detection of luteolin using a sensor platform, not a pharmacokinetic study of 12_dihydroxybenzene (catechol/resorcinol); no PK parameters are reported. |
| popPK | Zhu_2021 | irrelevant | 0 | 0 | This paper is about deferoxamine-based nanoscavengers for intracerebral hemorrhage; 12_dihydroxybenzene (catechol/resorcinol) is not studied as a drug with any PK parameters reported. |
| popPK | Zubiaur_2021 | irrelevant | 0 | 0 | This paper studies quetiapine pharmacokinetics, not 12_dihydroxybenzene (catechol/resorcinol); no PK parameters for the target drug are reported. |
| popPK | de_2004 | irrelevant | 0 | 0 | This paper is about MDMA pharmacokinetics, not 12_dihydroxybenzene (catechol/1,2-dihydroxybenzene); no PK parameters for the target drug are reported. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5B12_dihydroxybenzene%5D&amp;body=Drug%3A%2012_dihydroxybenzene%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_12_dihydroxybenzene%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
